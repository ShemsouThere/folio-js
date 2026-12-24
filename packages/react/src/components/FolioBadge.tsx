import {
  getConceptSynonyms,
  getLocalizedLabel,
  type FolioLocale,
  type FolioTreePathSegment,
} from "@folio-js/core";
import { useEffect, useId, useState } from "react";
import { useFolioClass } from "../hooks/useFolioClass.js";
import { useFolioClient, useFolioLocale } from "../provider.js";

export interface FolioBadgeProps {
  iri: string;
  locale?: FolioLocale;
  className?: string;
}

export function FolioBadge({ iri, locale, className }: FolioBadgeProps) {
  const client = useFolioClient();
  const resolvedLocale = useFolioLocale(locale);
  const { concept, loading, error } = useFolioClass(iri);
  const [path, setPath] = useState<FolioTreePathSegment[]>([]);
  const [open, setOpen] = useState(false);
  const cardId = useId();

  useEffect(() => {
    const controller = new AbortController();
    void client
      .getTreePath(iri, { signal: controller.signal })
      .then((result) => {
        if (!controller.signal.aborted) setPath(result.path);
      })
      .catch(() => {
        if (!controller.signal.aborted) setPath([]);
      });
    return () => controller.abort();
  }, [client, iri]);

  const label = concept
    ? getLocalizedLabel(concept, resolvedLocale)
    : loading
      ? "Loading…"
      : iri;
  const synonyms = concept ? getConceptSynonyms(concept).slice(0, 6) : [];

  return (
    <span
      className={["folio-badge", className].filter(Boolean).join(" ")}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className="folio-badge__chip"
        aria-describedby={open ? cardId : undefined}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
      >
        {label}
      </button>
      {open ? (
        <span id={cardId} role="tooltip" className="folio-badge__card">
          {error ? <span>{error.message}</span> : null}
          {concept?.definition ? (
            <span className="folio-badge__definition">{concept.definition}</span>
          ) : null}
          {synonyms.length > 0 ? (
            <span className="folio-badge__synonyms">Synonyms: {synonyms.join(", ")}</span>
          ) : null}
          {path.length > 0 ? (
            <span className="folio-badge__path">
              {path.map((segment) => segment.label).join(" / ")}
            </span>
          ) : null}
          <span className="folio-badge__iri">{concept?.iri ?? iri}</span>
        </span>
      ) : null}
    </span>
  );
}
