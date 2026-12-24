import { describe, expect, it } from "vitest";
import {
  isFolioIri,
  isFullFolioIri,
  normalizeFolioId,
  toFolioIri,
} from "../src/iri.js";

describe("IRI helpers", () => {
  it("normalizes short IDs and full IRIs", () => {
    expect(normalizeFolioId("R8CdMpOM0RmyrgCCvbpiLS0")).toBe("R8CdMpOM0RmyrgCCvbpiLS0");
    expect(
      normalizeFolioId("https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0"),
    ).toBe("R8CdMpOM0RmyrgCCvbpiLS0");
    expect(
      normalizeFolioId("https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0/"),
    ).toBe("R8CdMpOM0RmyrgCCvbpiLS0");
  });

  it("builds canonical IRIs", () => {
    expect(toFolioIri("R8pNPutX0TN6DlEqkyZuxSw")).toBe(
      "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
    );
    expect(
      toFolioIri(
        "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
        "https://folio.example",
      ),
    ).toBe("https://folio.example/R8pNPutX0TN6DlEqkyZuxSw");
  });

  it("detects FOLIO identifiers", () => {
    expect(isFolioIri("R8CdMpOM0RmyrgCCvbpiLS0")).toBe(true);
    expect(isFullFolioIri("https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0")).toBe(
      true,
    );
    expect(isFolioIri("not an iri")).toBe(false);
    expect(() => normalizeFolioId("")).toThrow(TypeError);
  });
});
