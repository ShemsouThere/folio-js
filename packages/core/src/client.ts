import {
  DEFAULT_CACHE_TTL_MS,
  DEFAULT_CLASS_CACHE_TTL_MS,
  DEFAULT_FOLIO_BASE_URL,
} from "./constants.js";
import { MemoryCache, type FolioCache } from "./cache.js";
import {
  branchToFolioBranch,
  FOLIO_BRANCH_DEFINITIONS,
  resolveBranch,
} from "./branches.js";
import { FolioApiError, messageFromErrorBody } from "./errors.js";
import { normalizeFolioId, toFolioIri } from "./iri.js";
import type {
  FolioBranch,
  FolioBranchClassesOptions,
  FolioClass,
  FolioClassList,
  FolioClientOptions,
  FolioConnectionsParams,
  FolioConnection,
  FolioEntityGraph,
  FolioEntityGraphOptions,
  FolioExpandedSearchOptions,
  FolioExpandedSearchResult,
  FolioHealth,
  FolioObjectProperty,
  FolioPropertyQueryFilters,
  FolioQueryFilters,
  FolioRequestOptions,
  FolioSearchHit,
  FolioSearchOptions,
  FolioSearchResult,
  FolioTreeDataOptions,
  FolioTreeJsNode,
  FolioTreeNode,
  FolioTreePath,
  FolioTreeSearchResult,
} from "./types.js";

type QueryValue = string | number | boolean | null | undefined;

interface InternalRequest extends FolioRequestOptions {
  query?: Record<string, QueryValue>;
  accept?: string;
  parse?: "json" | "text";
  cacheTtlMs?: number;
}

function trimBaseUrl(baseUrl: string): string {
  return baseUrl.replace(/\/+$/, "");
}

function encodePathId(iri: string): string {
  return encodeURIComponent(normalizeFolioId(iri));
}

function buildQuery(params?: Record<string, QueryValue>): string {
  if (!params) return "";
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    search.set(key, String(value));
  }
  const encoded = search.toString();
  return encoded ? `?${encoded}` : "";
}

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}

function classListFrom(payload: unknown): FolioClassList {
  const record = asRecord(payload);
  if (record && Array.isArray(record.classes)) {
    return {
      classes: record.classes as FolioClass[],
      properties: Array.isArray(record.properties)
        ? (record.properties as FolioObjectProperty[])
        : undefined,
    };
  }
  if (Array.isArray(payload)) {
    return { classes: payload as FolioClass[] };
  }
  return { classes: [] };
}

function scoredResultsFrom(payload: unknown): FolioSearchHit[] {
  const record = asRecord(payload);
  const rows = record && Array.isArray(record.results) ? record.results : [];
  const hits: FolioSearchHit[] = [];
  for (const row of rows) {
    if (Array.isArray(row) && row[0] && typeof row[0] === "object") {
      hits.push({
        concept: row[0] as FolioClass,
        score: typeof row[1] === "number" ? row[1] : 0,
      });
      continue;
    }
    const item = asRecord(row);
    if (item?.owl_class && typeof item.owl_class === "object") {
      hits.push({
        concept: item.owl_class as FolioClass,
        score: typeof item.score === "number" ? item.score : 0,
      });
      continue;
    }
    if (item?.iri) {
      hits.push({
        concept: item as unknown as FolioClass,
        score: typeof item.score === "number" ? item.score : 0,
      });
    }
  }
  return hits;
}

function treeNodesFromJsTree(nodes: FolioTreeJsNode[]): FolioClass[] {
  return nodes.map((node) => ({
    iri: node.data?.iri ?? node.id,
    label: node.text,
    definition: node.data?.definition ?? null,
    parent_class_of: node.children === true ? ["__has_children__"] : [],
  }));
}

/**
 * Typed HTTP client for the FOLIO REST API.
 *
 * Uses standard `fetch()`, so it runs in browsers, Node, Bun, Deno, and
 * edge runtimes. Point `baseUrl` at a self-hosted `folio-api` instance
 * when you are not using the public API.
 */
export class FolioClient {
  readonly baseUrl: string;
  readonly locale: string | undefined;
  private readonly fetchImpl: typeof fetch;
  private readonly cache: FolioCache | null;
  private readonly defaultCacheTtlMs: number;
  private readonly defaultHeaders: Record<string, string>;

  constructor(options: FolioClientOptions = {}) {
    this.baseUrl = trimBaseUrl(options.baseUrl ?? DEFAULT_FOLIO_BASE_URL);
    this.locale = options.locale;
    this.fetchImpl = options.fetch ?? globalThis.fetch.bind(globalThis);
    this.cache = options.cache === false ? null : (options.cache ?? new MemoryCache());
    this.defaultCacheTtlMs = options.defaultCacheTtlMs ?? DEFAULT_CACHE_TTL_MS;
    this.defaultHeaders = {
      Accept: "application/json",
      ...options.headers,
    };
  }

  /** IRI helper bound to this client's base URL. */
  toIri(value: string): string {
    return toFolioIri(value, this.baseUrl);
  }

  async health(options: FolioRequestOptions = {}): Promise<FolioHealth> {
    return this.requestJson<FolioHealth>("/info/health", options);
  }

  async getClass(iri: string, options: FolioRequestOptions = {}): Promise<FolioClass> {
    return this.requestJson<FolioClass>(`/${encodePathId(iri)}`, {
      ...options,
      cacheTtlMs: options.cacheTtlMs ?? DEFAULT_CLASS_CACHE_TTL_MS,
    });
  }

  async getClassMarkdown(iri: string, options: FolioRequestOptions = {}): Promise<string> {
    return this.requestText(`/${encodePathId(iri)}/markdown`, {
      ...options,
      accept: "text/markdown, application/json",
    });
  }

  async getClassJsonLd(
    iri: string,
    options: FolioRequestOptions = {},
  ): Promise<Record<string, unknown>> {
    return this.requestJson<Record<string, unknown>>(`/${encodePathId(iri)}/jsonld`, options);
  }

  async getClassXml(iri: string, options: FolioRequestOptions = {}): Promise<string> {
    return this.requestText(`/${encodePathId(iri)}/xml`, {
      ...options,
      accept: "application/xml, text/xml, application/json",
    });
  }

  async searchPrefix(
    query: string,
    options: FolioSearchOptions = {},
  ): Promise<FolioClassList> {
    const payload = await this.requestJson<unknown>("/search/prefix", {
      ...options,
      query: { query, limit: options.limit },
    });
    return classListFrom(payload);
  }

  async searchLabel(
    query: string,
    options: FolioSearchOptions = {},
  ): Promise<FolioSearchResult> {
    const payload = await this.requestJson<unknown>("/search/label", {
      ...options,
      query: { query },
    });
    const results = scoredResultsFrom(payload);
    return {
      query,
      results: options.limit ? results.slice(0, options.limit) : results,
    };
  }

  async searchDefinition(
    query: string,
    options: FolioSearchOptions = {},
  ): Promise<FolioSearchResult> {
    const payload = await this.requestJson<unknown>("/search/definition", {
      ...options,
      query: { query },
    });
    const results = scoredResultsFrom(payload);
    return {
      query,
      results: options.limit ? results.slice(0, options.limit) : results,
    };
  }

  async query(
    filters: FolioQueryFilters,
    options: FolioRequestOptions = {},
  ): Promise<FolioClassList> {
    const branch = filters.branch ? resolveBranch(filters.branch) : undefined;
    const payload = await this.requestJson<unknown>("/search/query", {
      ...options,
      query: {
        label: filters.label,
        definition: filters.definition,
        alt_label: filters.alt_label,
        example: filters.example,
        any_text: filters.any_text,
        branch: branch?.taxonomyPath ?? branch?.id ?? filters.branch,
        parent_iri: filters.parent_iri
          ? normalizeFolioId(filters.parent_iri)
          : undefined,
        has_children: filters.has_children,
        deprecated: filters.deprecated,
        country: filters.country,
        match_mode: filters.match_mode,
        limit: filters.limit,
      },
    });
    return classListFrom(payload);
  }

  async queryProperties(
    filters: FolioPropertyQueryFilters,
    options: FolioRequestOptions = {},
  ): Promise<FolioObjectProperty[]> {
    const payload = await this.requestJson<unknown>("/search/query_properties", {
      ...options,
      query: { ...filters },
    });
    const record = asRecord(payload);
    return Array.isArray(record?.properties)
      ? (record.properties as FolioObjectProperty[])
      : [];
  }

  /**
   * Plain-English / semantic search.
   *
   * Defaults to `/search/llm/expanded`. Pass `branch` to use a
   * branch-specific `/search/llm/{branch}` endpoint when one exists.
   */
  async searchExpanded(
    query: string,
    options: FolioExpandedSearchOptions = {},
  ): Promise<FolioExpandedSearchResult> {
    if (options.branch) {
      const branch = resolveBranch(options.branch);
      if (branch?.llmPath) {
        const payload = await this.requestJson<unknown>(`/search/llm/${branch.llmPath}`, {
          ...options,
          query: { query, max_depth: options.maxDepth },
        });
        const hits = scoredResultsFrom(payload);
        const limited = options.limit ? hits.slice(0, options.limit) : hits;
        return {
          query,
          expansions: [],
          expansionSource: "llm",
          results: limited.map((hit) => ({
            concept: hit.concept,
            score: hit.score,
            matchedVia: [query],
          })),
        };
      }
    }

    const payload = await this.requestJson<Record<string, unknown>>("/search/llm/expanded", {
      ...options,
      query: {
        query,
        limit: options.limit,
        include_definitions: options.includeDefinitions,
        max_expansions: options.maxExpansions,
      },
    });

    const results = Array.isArray(payload.results) ? payload.results : [];
    return {
      query: typeof payload.query === "string" ? payload.query : query,
      expansions: Array.isArray(payload.expansions)
        ? (payload.expansions as string[])
        : [],
      expansionSource:
        typeof payload.expansion_source === "string" ? payload.expansion_source : "none",
      results: results.flatMap((row) => {
        const item = asRecord(row);
        if (!item) return [];
        const owl = (item.owl_class ?? item.concept) as FolioClass | undefined;
        if (!owl?.iri) return [];
        return [
          {
            concept: owl,
            score: typeof item.score === "number" ? item.score : 0,
            matchedVia: Array.isArray(item.matched_via)
              ? (item.matched_via as string[])
              : [],
          },
        ];
      }),
    };
  }

  async searchLlm(
    branch: string,
    query: string,
    options: FolioExpandedSearchOptions = {},
  ): Promise<FolioSearchResult> {
    const expanded = await this.searchExpanded(query, { ...options, branch });
    return {
      query,
      results: expanded.results.map((hit) => ({
        concept: hit.concept,
        score: hit.score,
      })),
    };
  }

  async getBranches(options: FolioRequestOptions = {}): Promise<FolioBranch[]> {
    const counts = await this.requestJson<Record<string, number>>(
      "/taxonomy/branches",
      options,
    );
    return FOLIO_BRANCH_DEFINITIONS.map((definition) =>
      branchToFolioBranch(definition, counts, this.baseUrl),
    );
  }

  async getBranchClasses(
    branch: string,
    options: FolioBranchClassesOptions = {},
  ): Promise<FolioClassList> {
    const resolved = resolveBranch(branch);
    if (resolved?.taxonomyPath) {
      const payload = await this.requestJson<unknown>(
        `/taxonomy/${resolved.taxonomyPath}`,
        {
          ...options,
          query: { max_depth: options.maxDepth ?? 1 },
        },
      );
      return classListFrom(payload);
    }

    const rootId = resolved?.rootId ?? (isLikelyId(branch) ? branch : null);
    if (!rootId) {
      throw new FolioApiError(`Unknown FOLIO branch: ${branch}`, {
        status: 400,
        statusText: "Bad Request",
        url: `${this.baseUrl}/taxonomy/${branch}`,
      });
    }

    const nodes = await this.getTreeData({
      ...options,
      nodeId: this.toIri(rootId),
      maxDepth: options.maxDepth ?? 1,
    });
    return { classes: treeNodesFromJsTree(nodes) };
  }

  async getTreeData(options: FolioTreeDataOptions = {}): Promise<FolioTreeJsNode[]> {
    const payload = await this.requestJson<unknown>("/taxonomy/tree/data", {
      ...options,
      query: {
        node_id: options.nodeId ?? "#",
        max_depth: options.maxDepth ?? 1,
      },
    });
    return Array.isArray(payload) ? (payload as FolioTreeJsNode[]) : [];
  }

  async getTreeNode(iri: string, options: FolioRequestOptions = {}): Promise<FolioTreeNode> {
    const payload = await this.requestJson<FolioTreeNode>(
      `/taxonomy/tree/node/${encodePathId(iri)}`,
      options,
    );
    return {
      ...payload,
      parents: Array.isArray(payload.parents) ? payload.parents : [],
      children: Array.isArray(payload.children) ? payload.children : [],
    };
  }

  async getTreePath(iri: string, options: FolioRequestOptions = {}): Promise<FolioTreePath> {
    const payload = await this.requestJson<FolioTreePath>(
      `/taxonomy/tree/path/${encodePathId(iri)}`,
      options,
    );
    return { path: Array.isArray(payload.path) ? payload.path : [] };
  }

  async searchTree(
    query: string,
    options: FolioRequestOptions = {},
  ): Promise<FolioTreeSearchResult> {
    return this.requestJson<FolioTreeSearchResult>("/taxonomy/tree/search", {
      ...options,
      query: { query },
    });
  }

  async getProperties(options: FolioRequestOptions = {}): Promise<FolioObjectProperty[]> {
    const payload = await this.requestJson<unknown>("/properties/all", options);
    const record = asRecord(payload);
    if (Array.isArray(record?.properties)) {
      return record.properties as FolioObjectProperty[];
    }
    return Array.isArray(payload) ? (payload as FolioObjectProperty[]) : [];
  }

  async getConnections(
    params: FolioConnectionsParams,
    options: FolioRequestOptions = {},
  ): Promise<FolioConnection[]> {
    const payload = await this.requestJson<unknown>("/connections", {
      ...options,
      query: {
        subject: normalizeFolioId(params.subject),
        property: params.property,
        object: params.object ? normalizeFolioId(params.object) : undefined,
      },
    });
    return Array.isArray(payload) ? (payload as FolioConnection[]) : [];
  }

  async getEntityGraph(
    iri: string,
    options: FolioEntityGraphOptions = {},
  ): Promise<FolioEntityGraph> {
    return this.requestJson<FolioEntityGraph>(
      `/explore/api/entity-graph/${encodePathId(iri)}`,
      {
        ...options,
        query: { mode: options.mode ?? "ancestors" },
      },
    );
  }

  async clearCache(): Promise<void> {
    await this.cache?.clear();
  }

  private async requestJson<T>(path: string, options: InternalRequest = {}): Promise<T> {
    return this.request<T>(path, { ...options, parse: "json" });
  }

  private async requestText(path: string, options: InternalRequest = {}): Promise<string> {
    return this.request<string>(path, { ...options, parse: "text" });
  }

  private async request<T>(path: string, options: InternalRequest): Promise<T> {
    const url = `${this.baseUrl}${path}${buildQuery(options.query)}`;
    const cacheKey = `${options.parse ?? "json"}:${url}`;
    const ttl = options.cacheTtlMs ?? this.defaultCacheTtlMs;

    if (this.cache && !options.skipCache) {
      const cached = await this.cache.get<T>(cacheKey);
      if (cached !== undefined) return cached;
    }

    const headers: Record<string, string> = {
      ...this.defaultHeaders,
      ...options.headers,
    };
    if (options.accept) headers.Accept = options.accept;

    const response = await this.fetchImpl(url, {
      method: "GET",
      headers,
      signal: options.signal,
    });

    const raw = await response.text();
    const parsed = parseBody(raw, options.parse ?? "json");

    if (!response.ok) {
      throw new FolioApiError(
        messageFromErrorBody(parsed, `FOLIO API request failed (${response.status})`),
        {
          status: response.status,
          statusText: response.statusText,
          url,
          body: parsed,
          retryAfter: response.headers.get("Retry-After"),
        },
      );
    }

    const value = (options.parse === "text" ? raw : parsed) as T;
    if (this.cache && !options.skipCache) {
      await this.cache.set(cacheKey, value, ttl);
    }
    return value;
  }
}

function parseBody(raw: string, parse: "json" | "text"): unknown {
  if (parse === "text") return raw;
  if (!raw) return null;
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return raw;
  }
}

function isLikelyId(value: string): boolean {
  try {
    normalizeFolioId(value);
    return true;
  } catch {
    return false;
  }
}

export function createFolioClient(options?: FolioClientOptions): FolioClient {
  return new FolioClient(options);
}
