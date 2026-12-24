import { FOLIO_IRI_BASE } from "./constants.js";

const SHORT_ID_PATTERN = /^[A-Za-z0-9_-]{8,64}$/;

/**
 * Extract the short FOLIO identifier from a short ID or full IRI.
 *
 * Accepts:
 * - `R8CdMpOM0RmyrgCCvbpiLS0`
 * - `https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0`
 * - trailing slash or hash variants
 */
export function normalizeFolioId(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    throw new TypeError("FOLIO identifier must be a non-empty string");
  }

  const withoutHash = trimmed.split("#")[0] ?? trimmed;
  const withoutQuery = withoutHash.split("?")[0] ?? withoutHash;
  const withoutSlash = withoutQuery.replace(/\/+$/, "");

  if (SHORT_ID_PATTERN.test(withoutSlash)) {
    return withoutSlash;
  }

  try {
    const url = new URL(withoutSlash);
    const segments = url.pathname.split("/").filter(Boolean);
    const last = segments.at(-1);
    if (last && SHORT_ID_PATTERN.test(last)) {
      return last;
    }
  } catch {
    // Not a URL; fall through.
  }

  const lastSegment = withoutSlash.split("/").filter(Boolean).at(-1);
  if (lastSegment && SHORT_ID_PATTERN.test(lastSegment)) {
    return lastSegment;
  }

  throw new TypeError(`Unrecognized FOLIO identifier: ${value}`);
}

/** Build a canonical FOLIO IRI from a short ID or existing IRI. */
export function toFolioIri(value: string, baseUrl: string = FOLIO_IRI_BASE): string {
  const id = normalizeFolioId(value);
  return `${baseUrl.replace(/\/+$/, "")}/${id}`;
}

/** True when the value is a FOLIO short ID or a FOLIO IRI. */
export function isFolioIri(value: string): boolean {
  try {
    normalizeFolioId(value);
    return true;
  } catch {
    return false;
  }
}

/** True when the value looks like a full FOLIO IRI rather than a short ID. */
export function isFullFolioIri(value: string): boolean {
  const trimmed = value.trim();
  return /^https?:\/\//i.test(trimmed) && isFolioIri(trimmed);
}
