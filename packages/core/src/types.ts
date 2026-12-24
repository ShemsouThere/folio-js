import type { FolioLocale } from "./constants.js";

/** Raw OWL class payload returned by folio-api. Extra fields are preserved. */
export interface FolioClass {
  iri: string;
  label?: string | null;
  sub_class_of?: string[];
  parent_class_of?: string[];
  is_defined_by?: string | null;
  see_also?: string[];
  comment?: string | null;
  deprecated?: boolean;
  preferred_label?: string | null;
  alternative_labels?: string[];
  translations?: Record<string, string>;
  hidden_label?: string | null;
  definition?: string | null;
  examples?: string[];
  notes?: string[];
  history_note?: string | null;
  editorial_note?: string | null;
  in_scheme?: string | null;
  identifier?: string | null;
  description?: string | null;
  source?: string | null;
  country?: string | null;
  [key: string]: unknown;
}

export interface FolioObjectProperty {
  iri: string;
  label?: string | null;
  sub_property_of?: string[];
  domain?: string[];
  range?: string[];
  inverse_of?: string | null;
  preferred_label?: string | null;
  alternative_labels?: string[];
  definition?: string | null;
  examples?: string[];
  [key: string]: unknown;
}

export interface FolioClassList {
  classes: FolioClass[];
  properties?: FolioObjectProperty[];
}

export interface FolioSearchHit {
  concept: FolioClass;
  score: number;
}

export interface FolioSearchResult {
  query: string;
  results: FolioSearchHit[];
}

export interface FolioExpandedSearchHit {
  concept: FolioClass;
  score: number;
  matchedVia: string[];
}

export interface FolioExpandedSearchResult {
  query: string;
  expansions: string[];
  expansionSource: "llm" | "cache" | "none" | string;
  results: FolioExpandedSearchHit[];
}

export interface FolioBranch {
  id: string;
  label: string;
  count: number | null;
  iri: string | null;
  taxonomyPath: string | null;
  llmPath: string | null;
  aliases: string[];
}

export interface FolioTreeJsNode {
  id: string;
  text: string;
  children: boolean | FolioTreeJsNode[];
  data?: {
    iri?: string;
    definition?: string | null;
    type?: string;
    [key: string]: unknown;
  };
}

export interface FolioTreeNodeParent {
  iri: string;
  label?: string | null;
  definition?: string | null;
}

export interface FolioTreeNode {
  iri: string;
  label?: string | null;
  definition?: string | null;
  preferred_label?: string | null;
  alternative_labels?: string[];
  translations?: Record<string, string>;
  identifier?: string | null;
  description?: string | null;
  comment?: string | null;
  examples?: string[];
  notes?: string[];
  parents: FolioTreeNodeParent[];
  children: FolioTreeNodeParent[];
  see_also?: string[];
  deprecated?: boolean;
  [key: string]: unknown;
}

export interface FolioTreePathSegment {
  iri: string;
  label: string;
  id: string;
}

export interface FolioTreePath {
  path: FolioTreePathSegment[];
}

export interface FolioTreeSearchMatch {
  iri: string;
  label: string;
  definition?: string | null;
  is_match?: boolean;
}

export interface FolioTreeSearchNode {
  id: string;
  label: string;
  preferred_label?: string | null;
  children: string[];
  is_match: boolean;
  match_field?: string | null;
  child_count?: number;
}

export interface FolioTreeSearchResult {
  matches: FolioTreeSearchMatch[];
  tree: {
    nodes: Record<string, FolioTreeSearchNode>;
    root_nodes: string[];
    hidden_root_count?: number;
  };
}

export interface FolioConnectionConcept {
  iri: string;
  label?: string | null;
}

export interface FolioConnection {
  subject: FolioConnectionConcept;
  property: FolioConnectionConcept;
  object: FolioConnectionConcept;
}

export interface FolioEntityGraphNode {
  iri: string;
  label?: string | null;
  type?: string;
  child_count?: number;
  branch_root_type?: string | null;
}

export interface FolioEntityGraphEdge {
  source: string;
  target: string;
  relationship: string;
}

export interface FolioEntityGraphAncestors {
  selected: FolioEntityGraphNode;
  ancestors: FolioEntityGraphNode[];
  nodes: FolioEntityGraphNode[];
  edges: FolioEntityGraphEdge[];
}

export interface FolioEntityGraphChildren {
  parent_iri: string;
  children: FolioEntityGraphNode[];
}

export type FolioEntityGraph = FolioEntityGraphAncestors | FolioEntityGraphChildren;

export interface FolioHealth {
  status: "healthy" | "unhealthy" | string;
  folio_graph?: {
    num_classes?: number;
    num_properties?: number;
    title?: string;
    description?: string;
    source_type?: string;
    github_repo_owner?: string | null;
    github_repo_name?: string | null;
    github_repo_branch?: string | null;
    [key: string]: unknown;
  };
}

export interface FolioRequestOptions {
  signal?: AbortSignal;
  /** Skip reading or writing the client cache for this call. */
  skipCache?: boolean;
  /** Override the cache TTL for this call, in milliseconds. */
  cacheTtlMs?: number;
  headers?: Record<string, string>;
}

export interface FolioSearchOptions extends FolioRequestOptions {
  limit?: number;
}

export interface FolioQueryFilters {
  label?: string;
  definition?: string;
  alt_label?: string;
  example?: string;
  any_text?: string;
  branch?: string;
  parent_iri?: string;
  has_children?: boolean;
  deprecated?: boolean;
  country?: string;
  match_mode?: "substring" | "prefix" | "exact" | "fuzzy" | string;
  limit?: number;
}

export interface FolioPropertyQueryFilters {
  label?: string;
  definition?: string;
  domain_iri?: string;
  range_iri?: string;
  has_inverse?: boolean;
  match_mode?: string;
  limit?: number;
}

export interface FolioExpandedSearchOptions extends FolioRequestOptions {
  limit?: number;
  includeDefinitions?: boolean;
  maxExpansions?: number;
  /**
   * When set, use the branch-specific `/search/llm/{branch}` endpoint
   * instead of `/search/llm/expanded`.
   */
  branch?: string;
  maxDepth?: number;
}

export interface FolioBranchClassesOptions extends FolioRequestOptions {
  maxDepth?: number;
}

export interface FolioTreeDataOptions extends FolioRequestOptions {
  nodeId?: string;
  maxDepth?: number;
}

export interface FolioConnectionsParams {
  subject: string;
  property?: string;
  object?: string;
}

export interface FolioEntityGraphOptions extends FolioRequestOptions {
  mode?: "ancestors" | "children";
}

export interface FolioClientOptions {
  /** Defaults to `https://folio.openlegalstandard.org`. */
  baseUrl?: string;
  /** Custom fetch implementation. Defaults to global `fetch`. */
  fetch?: typeof fetch;
  cache?: FolioCacheLike | false;
  defaultCacheTtlMs?: number;
  headers?: Record<string, string>;
  locale?: FolioLocale;
}

/** Structural cache type so FolioClientOptions can live next to domain types. */
export interface FolioCacheLike {
  get<T>(key: string): Promise<T | undefined> | T | undefined;
  set<T>(key: string, value: T, ttlMs?: number): Promise<void> | void;
  delete(key: string): Promise<void> | void;
  clear(): Promise<void> | void;
}

export type { FolioLocale };
