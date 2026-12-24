import type { FolioLocale } from "./constants.js";

export interface LocalizableConcept {
  label?: string | null;
  preferred_label?: string | null;
  translations?: Record<string, string> | null;
}

function normalizeLocale(locale: string): string {
  return locale.trim().toLowerCase().replace(/_/g, "-");
}

/**
 * Resolve a display label for a FOLIO concept.
 *
 * Lookup order:
 * 1. Exact locale in `translations` (`fr-fr`)
 * 2. Language-only match (`fr` → first `fr-*` translation)
 * 3. `preferred_label`
 * 4. `label`
 * 5. Empty string
 */
export function getLocalizedLabel(
  concept: LocalizableConcept,
  locale?: FolioLocale | null,
): string {
  const translations = concept.translations ?? {};
  if (locale) {
    const wanted = normalizeLocale(locale);
    const exact = Object.entries(translations).find(
      ([key]) => normalizeLocale(key) === wanted,
    );
    if (exact?.[1]) return exact[1];

    const language = wanted.split("-")[0];
    if (language) {
      const languageMatch = Object.entries(translations).find(([key]) => {
        const normalized = normalizeLocale(key);
        return normalized === language || normalized.startsWith(`${language}-`);
      });
      if (languageMatch?.[1]) return languageMatch[1];
    }
  }

  return concept.preferred_label || concept.label || "";
}

/** Collect unique synonym strings from alternative labels and translations. */
export function getConceptSynonyms(concept: {
  label?: string | null;
  preferred_label?: string | null;
  alternative_labels?: string[] | null;
  translations?: Record<string, string> | null;
}): string[] {
  const seen = new Set<string>();
  const primary = (concept.preferred_label || concept.label || "").trim().toLowerCase();
  const values = [
    ...(concept.alternative_labels ?? []),
    ...Object.values(concept.translations ?? {}),
  ];
  const synonyms: string[] = [];
  for (const value of values) {
    const trimmed = value.trim();
    if (!trimmed) continue;
    const key = trimmed.toLowerCase();
    if (key === primary || seen.has(key)) continue;
    seen.add(key);
    synonyms.push(trimmed);
  }
  return synonyms;
}
