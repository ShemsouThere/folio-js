import { describe, expect, it, vi } from "vitest";
import { FolioClient } from "../src/client.js";
import { FolioApiError } from "../src/errors.js";
import { MemoryCache } from "../src/cache.js";

const lessor = {
  iri: "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
  label: "Lessor",
  definition: "A landlord.",
  translations: { "fr-fr": "Bailleur" },
};

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function textResponse(body: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: { "Content-Type": "text/plain" },
  });
}

describe("FolioClient", () => {
  it("looks up a class by short ID or full IRI", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toBe(
        "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
      );
      return jsonResponse(lessor);
    });
    const client = new FolioClient({ fetch: fetchMock as unknown as typeof fetch });
    await expect(client.getClass("R8pNPutX0TN6DlEqkyZuxSw")).resolves.toMatchObject({
      label: "Lessor",
    });
    await expect(
      client.getClass("https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw"),
    ).resolves.toMatchObject({ label: "Lessor" });
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns markdown and xml as text", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith("/markdown")) return textResponse("# Lessor");
      if (url.endsWith("/xml")) return textResponse("<owl:Class />");
      return jsonResponse({ "@id": lessor.iri });
    });
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    await expect(client.getClassMarkdown("R8pNPutX0TN6DlEqkyZuxSw")).resolves.toBe("# Lessor");
    await expect(client.getClassXml("R8pNPutX0TN6DlEqkyZuxSw")).resolves.toBe("<owl:Class />");
    await expect(client.getClassJsonLd("R8pNPutX0TN6DlEqkyZuxSw")).resolves.toEqual({
      "@id": lessor.iri,
    });
  });

  it("normalizes scored search tuples", async () => {
    const fetchMock = vi.fn(async () => jsonResponse({ results: [[lessor, 100]] }));
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    const result = await client.searchLabel("lessor");
    expect(result.results[0]).toEqual({ concept: lessor, score: 100 });
  });

  it("scopes query() branch aliases to taxonomy paths", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = new URL(String(input));
      expect(url.pathname).toBe("/search/query");
      expect(url.searchParams.get("branch")).toBe("area_of_law");
      expect(url.searchParams.get("label")).toBe("lease");
      return jsonResponse({ classes: [lessor] });
    });
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    const result = await client.query({ label: "lease", branch: "Area of Law" });
    expect(result.classes).toHaveLength(1);
  });

  it("wraps expanded semantic search", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toContain("/search/llm/expanded");
      return jsonResponse({
        query: "my landlord kept my security deposit",
        expansions: ["Security Deposit"],
        expansion_source: "llm",
        results: [
          {
            owl_class: lessor,
            score: 0.04,
            matched_via: ["Security Deposit"],
          },
        ],
      });
    });
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    const result = await client.searchExpanded("my landlord kept my security deposit");
    expect(result.expansionSource).toBe("llm");
    expect(result.results[0]?.concept.label).toBe("Lessor");
  });

  it("uses branch LLM endpoints when requested", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toContain("/search/llm/area-of-law");
      return jsonResponse({ results: [[lessor, 10]] });
    });
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    const result = await client.searchExpanded("landlord deposit", {
      branch: "area_of_law",
    });
    expect(result.results[0]?.score).toBe(10);
  });

  it("lists branches with counts and IRIs", async () => {
    const fetchMock = vi.fn(async () =>
      jsonResponse({ areas_of_law: 31, actors_players: 6 }),
    );
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    const branches = await client.getBranches();
    const area = branches.find((branch) => branch.id === "area_of_law");
    expect(area?.count).toBe(31);
    expect(area?.iri).toContain("RSYBzf149Mi5KE0YtmpUmr");
  });

  it("loads tree nodes, paths, properties, and connections", async () => {
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.includes("/taxonomy/tree/node/")) {
        return jsonResponse({
          iri: lessor.iri,
          label: "Lessor",
          parents: [{ iri: "parent", label: "Role in Matter" }],
          children: [],
        });
      }
      if (url.includes("/taxonomy/tree/path/")) {
        return jsonResponse({
          path: [{ iri: lessor.iri, label: "Lessor", id: "R8pNPutX0TN6DlEqkyZuxSw" }],
        });
      }
      if (url.includes("/properties/all")) {
        return jsonResponse({ properties: [{ iri: "p1", label: "folio:drafted" }] });
      }
      if (url.includes("/connections")) {
        return jsonResponse([
          {
            subject: { iri: "s", label: "Actor / Player" },
            property: { iri: "p", label: "folio:drafted" },
            object: { iri: "o", label: "Document / Artifact" },
          },
        ]);
      }
      if (url.includes("/explore/api/entity-graph/")) {
        return jsonResponse({
          selected: { iri: lessor.iri, label: "Lessor" },
          ancestors: [],
          nodes: [],
          edges: [],
        });
      }
      return jsonResponse({});
    });
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    await expect(client.getTreeNode(lessor.iri)).resolves.toMatchObject({ label: "Lessor" });
    await expect(client.getTreePath(lessor.iri)).resolves.toMatchObject({
      path: [{ label: "Lessor" }],
    });
    await expect(client.getProperties()).resolves.toHaveLength(1);
    await expect(
      client.getConnections({ subject: "R8CdMpOM0RmyrgCCvbpiLS0" }),
    ).resolves.toHaveLength(1);
    await expect(client.getEntityGraph(lessor.iri)).resolves.toMatchObject({
      selected: { label: "Lessor" },
    });
  });

  it("throws FolioApiError on 404", async () => {
    const fetchMock = vi.fn(async () =>
      jsonResponse({ message: "Entity not found." }, 404),
    );
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    await expect(client.getClass("R8pNPutX0TN6DlEqkyZuxSw")).rejects.toBeInstanceOf(
      FolioApiError,
    );
    await expect(client.getClass("R8pNPutX0TN6DlEqkyZuxSw")).rejects.toMatchObject({
      status: 404,
      isNotFound: true,
    });
  });

  it("forwards AbortSignal", async () => {
    const fetchMock = vi.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      expect(init?.signal).toBeInstanceOf(AbortSignal);
      return jsonResponse(lessor);
    });
    const client = new FolioClient({
      fetch: fetchMock as unknown as typeof fetch,
      cache: false,
    });
    const controller = new AbortController();
    await client.getClass("R8pNPutX0TN6DlEqkyZuxSw", { signal: controller.signal });
  });

  it("uses a custom baseUrl and cache", async () => {
    const cache = new MemoryCache();
    const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
      expect(String(input).startsWith("https://folio.example/")).toBe(true);
      return jsonResponse(lessor);
    });
    const client = new FolioClient({
      baseUrl: "https://folio.example/",
      fetch: fetchMock as unknown as typeof fetch,
      cache,
    });
    await client.getClass("R8pNPutX0TN6DlEqkyZuxSw");
    await client.getClass("R8pNPutX0TN6DlEqkyZuxSw");
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });
});
