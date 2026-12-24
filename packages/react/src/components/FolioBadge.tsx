import {
  getConceptSynonyms,
  getLocalizedLabel,
  type FolioLocale,
  type FolioTreePathSegment,
} from "@folio-ontology/core";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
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
  const [alignEnd, setAlignEnd] = useState(false);
  const cardId = useId();
  const cardRef = useRef<HTMLSpanElement>(null);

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

  useLayoutEffect(() => {
    if (!open || !cardRef.current) {
      setAlignEnd(false);
      return;
    }
    const chip = cardRef.current.parentElement?.querySelector(".folio-badge__chip");
    const chipRect = (chip ?? cardRef.current).getBoundingClientRect();
    const cardWidth = cardRef.current.offsetWidth;
    setAlignEnd(chipRect.left + cardWidth > window.innerWidth - 12);
  }, [open, concept, path, synonyms.length]);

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
        <span
          ref={cardRef}
          id={cardId}
          role="tooltip"
          className="folio-badge__card"
          data-align={alignEnd ? "end" : "start"}
        >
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
          <span className="folio-badge__iri">
            {(concept?.iri ?? iri).split("/").map((part, index, parts) => (
              <span key={`${part}-${index}`}>
                {index > 0 ? "/" : null}
                {part}
                {index < parts.length - 1 ? <wbr /> : null}
              </span>
            ))}
          </span>
        </span>
      ) : null}
    </span>
  );
}
