import { describe, expect, it } from "vitest";
import { folioClassSchema, folioIriSchema } from "../src/zod.js";

describe("zod helpers", () => {
  it("accepts FOLIO IRIs and rejects other strings", () => {
    const schema = folioIriSchema();
    expect(schema.parse("R8CdMpOM0RmyrgCCvbpiLS0")).toBe("R8CdMpOM0RmyrgCCvbpiLS0");
    expect(
      schema.parse("https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0"),
    ).toContain("R8CdMpOM0RmyrgCCvbpiLS0");
    expect(() => schema.parse("Mergers & Acquisitions")).toThrow();
  });

  it("validates a class payload", () => {
    const parsed = folioClassSchema.parse({
      iri: "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
      label: "Lessor",
    });
    expect(parsed.label).toBe("Lessor");
  });
});
