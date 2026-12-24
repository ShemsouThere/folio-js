import {
  getConceptSynonyms,
  getLocalizedLabel,
  toFolioIri,
  type FolioClass,
  type FolioLocale,
} from "@folio-ontology/core";
import {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useFolioSearch } from "../hooks/useFolioSearch.js";
import { useFolioLocale } from "../provider.js";

export interface FolioPickerSelectPayload {
  iri: string;
  concept: FolioClass;
}

export interface FolioPickerProps {
  value?: FolioClass | null;
  defaultQuery?: string;
  branch?: string;
  locale?: FolioLocale;
  semantic?: boolean;
  placeholder?: string;
  disabled?: boolean;
  limit?: number;
  debounceMs?: number;
  id?: string;
  name?: string;
  className?: string;
  emptyMessage?: string;
  onSelect?: (payload: FolioPickerSelectPayload) => void;
  onClear?: () => void;
}

export function FolioPicker({
  value = null,
  defaultQuery = "",
  branch,
  locale,
  semantic = false,
  placeholder = "Search FOLIO concepts",
  disabled = false,
  limit = 12,
  debounceMs = 250,
  id,
  name,
  className,
  emptyMessage = "No matching FOLIO concepts",
  onSelect,
  onClear,
}: FolioPickerProps) {
  const resolvedLocale = useFolioLocale(locale);
  const listId = useId();
  const inputId = id ?? `${listId}-input`;
  const [query, setQuery] = useState(
    value ? getLocalizedLabel(value, resolvedLocale) : defaultQuery,
  );
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [dropUp, setDropUp] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const controlRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const search = useFolioSearch({
    query,
    branch,
    semantic,
    limit,
    debounceMs,
    enabled: open && !disabled,
  });

  useEffect(() => {
    if (value) setQuery(getLocalizedLabel(value, resolvedLocale));
  }, [resolvedLocale, value]);

  useEffect(() => {
    setActiveIndex(0);
  }, [search.results]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    const control = controlRef.current;
    const list = listRef.current;
    if (!control || !list) return;
    const rect = control.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const nextDropUp = spaceBelow < 220 && spaceAbove > spaceBelow;
    setDropUp(nextDropUp);
    if (typeof list.scrollIntoView === "function") {
      list.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }, [open, search.results.length, search.loading]);

  const active = search.results[activeIndex];

  function choose(concept: FolioClass) {
    const iri = toFolioIri(concept.iri);
    setQuery(getLocalizedLabel(concept, resolvedLocale));
    setOpen(false);
    onSelect?.({ iri, concept: { ...concept, iri } });
  }

  function revertQuery() {
    setQuery(value ? getLocalizedLabel(value, resolvedLocale) : "");
  }

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        search.results.length === 0 ? 0 : (index + 1) % search.results.length,
      );
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      setActiveIndex((index) =>
        search.results.length === 0
          ? 0
          : (index - 1 + search.results.length) % search.results.length,
      );
    } else if (event.key === "Enter" && open && active) {
      event.preventDefault();
      choose(active.concept);
    } else if (event.key === "Escape") {
      setOpen(false);
      revertQuery();
    } else if (event.key === "Home" && open) {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End" && open) {
      event.preventDefault();
      setActiveIndex(Math.max(0, search.results.length - 1));
    }
  }

  const status = useMemo(() => {
    if (search.loading) return "Searching FOLIO…";
    if (search.error) return search.error.message;
    if (open && query.trim().length >= 2 && search.results.length === 0) {
      return emptyMessage;
    }
    return "";
  }, [emptyMessage, open, query, search.error, search.loading, search.results.length]);

  return (
    <div
      ref={rootRef}
      className={["folio-picker", className].filter(Boolean).join(" ")}
      data-open={open ? "true" : "false"}
    >
      <div ref={controlRef} className="folio-picker__control">
        <input
          id={inputId}
          name={name}
          className="folio-picker__input"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={listId}
          aria-busy={search.loading}
          aria-activedescendant={
            open && active ? `${listId}-option-${activeIndex}` : undefined
          }
          autoComplete="off"
          disabled={disabled}
          placeholder={placeholder}
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setOpen(true);
            if (!event.target.value) onClear?.();
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={onKeyDown}
        />
        {search.loading ? (
          <span className="folio-picker__spinner" aria-hidden="true" />
        ) : value ? (
          <button
            type="button"
            className="folio-picker__clear"
            aria-label="Clear selected concept"
            onClick={() => {
              setQuery("");
              onClear?.();
            }}
          >
            ×
          </button>
        ) : null}
        {open ? (
          <ul
            ref={listRef}
            id={listId}
            className="folio-picker__list"
            role="listbox"
            data-placement={dropUp ? "top" : "bottom"}
          >
            {search.results.map((hit, index) => {
              const label = getLocalizedLabel(hit.concept, resolvedLocale);
              const synonyms = getConceptSynonyms(hit.concept).slice(0, 4);
              return (
                <li
                  key={hit.concept.iri}
                  id={`${listId}-option-${index}`}
                  role="option"
                  aria-selected={index === activeIndex}
                  className="folio-picker__option"
                  data-active={index === activeIndex ? "true" : "false"}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    choose(hit.concept);
                  }}
                >
                  <span className="folio-picker__label">{label}</span>
                  {hit.concept.definition ? (
                    <span className="folio-picker__definition">{hit.concept.definition}</span>
                  ) : null}
                  {synonyms.length > 0 ? (
                    <span className="folio-picker__synonyms">{synonyms.join(" · ")}</span>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
      {semantic && search.expansions.length > 0 ? (
        <p className="folio-picker__expansions">
          Also searched: {search.expansions.join(", ")}
        </p>
      ) : null}
      <div className="folio-picker__status" role="status" aria-live="polite">
        {status}
      </div>
    </div>
  );
}
