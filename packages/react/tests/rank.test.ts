import { describe, expect, it } from "vitest";
import { rankFolioHits } from "../src/hooks/useFolioSearch.js";

describe("rankFolioHits", () => {
  it("puts exact and prefix label matches ahead of substring accidents", () => {
    const ranked = rankFolioHits(
      [
        {
          concept: {
            iri: "https://folio.openlegalstandard.org/release",
            label: "General Release",
          },
          score: 1,
        },
        {
          concept: {
            iri: "https://folio.openlegalstandard.org/lease",
            label: "Lease",
          },
          score: 1,
        },
        {
          concept: {
            iri: "https://folio.openlegalstandard.org/abstract",
            label: "Lease Abstract",
          },
          score: 1,
        },
      ],
      "lease",
    );
    expect(ranked.map((hit) => hit.concept.label)).toEqual([
      "Lease",
      "Lease Abstract",
      "General Release",
    ]);
  });
});
