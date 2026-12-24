import { describe, expect, it } from "vitest";
import { getConceptSynonyms, getLocalizedLabel } from "../src/i18n.js";

const lessor = {
  label: "Lessor",
  preferred_label: null,
  alternative_labels: ["Landlord", "Lessor", "Bailleur"],
  translations: {
    "fr-fr": "Bailleur",
    "es-es": "Arrendador",
    "de-de": "Vermieter",
  },
};

describe("getLocalizedLabel", () => {
  it("uses the translations map for an exact locale", () => {
    expect(getLocalizedLabel(lessor, "fr-fr")).toBe("Bailleur");
    expect(getLocalizedLabel(lessor, "FR_FR")).toBe("Bailleur");
  });

  it("falls back to language-only matches", () => {
    expect(getLocalizedLabel(lessor, "fr")).toBe("Bailleur");
  });

  it("falls back to preferred_label then label", () => {
    expect(getLocalizedLabel({ label: "Lessor", preferred_label: "Landlord" }, "ja-jp")).toBe(
      "Landlord",
    );
    expect(getLocalizedLabel({ label: "Lessor" }, "ja-jp")).toBe("Lessor");
    expect(getLocalizedLabel({}, "en-us")).toBe("");
  });
});

describe("getConceptSynonyms", () => {
  it("deduplicates alternative labels and translations", () => {
    expect(getConceptSynonyms(lessor)).toEqual([
      "Landlord",
      "Bailleur",
      "Arrendador",
      "Vermieter",
    ]);
  });
});
