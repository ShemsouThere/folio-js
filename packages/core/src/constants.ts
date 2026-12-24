/** Default public FOLIO API. Open CORS, no API key required. */
export const DEFAULT_FOLIO_BASE_URL = "https://folio.openlegalstandard.org";

/** Canonical IRI namespace used by FOLIO concepts and properties. */
export const FOLIO_IRI_BASE = "https://folio.openlegalstandard.org";

/** Built-in locales present on many FOLIO concepts. */
export const FOLIO_LOCALES = [
  "en-us",
  "en-gb",
  "fr-fr",
  "es-es",
  "es-mx",
  "de-de",
  "pt-br",
  "ja-jp",
  "zh-cn",
  "he-il",
  "hi-in",
] as const;

export type FolioLocale = (typeof FOLIO_LOCALES)[number] | (string & {});

export const DEFAULT_CACHE_TTL_MS = 5 * 60 * 1000;
export const DEFAULT_CLASS_CACHE_TTL_MS = 30 * 60 * 1000;
