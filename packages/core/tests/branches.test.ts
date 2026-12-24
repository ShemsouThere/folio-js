import { describe, expect, it } from "vitest";
import { resolveBranch } from "../src/branches.js";

describe("resolveBranch", () => {
  it("accepts count keys, taxonomy paths, labels, and LLM slugs", () => {
    expect(resolveBranch("areas_of_law")?.taxonomyPath).toBe("area_of_law");
    expect(resolveBranch("Area of Law")?.id).toBe("area_of_law");
    expect(resolveBranch("player-actors")?.llmPath).toBe("player-actors");
    expect(resolveBranch("document_artifact")?.rootId).toBe("RDt4vQCYDfY0R9fZ5FNnTbj");
  });
});
