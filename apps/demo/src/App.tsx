import { FOLIO_LOCALES, getLocalizedLabel, type FolioClass, type FolioLocale } from "@folio-js/core";
import {
  FolioBadge,
  FolioConnections,
  FolioPicker,
  FolioTreePicker,
  useFolioLocale,
} from "@folio-js/react";
import { useMemo, useState } from "react";

type Tab = "intake" | "explorer";

interface IntakeSelection {
  areaOfLaw: FolioClass | null;
  actorRole: FolioClass | null;
  documentType: FolioClass | null;
  location: FolioClass | null;
}

const EMPTY_SELECTION: IntakeSelection = {
  areaOfLaw: null,
  actorRole: null,
  documentType: null,
  location: null,
};

const SAMPLE_IRIS = [
  "https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0",
  "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
  "https://folio.openlegalstandard.org/RBjYepK2dGo0eMf20eWQmI3",
];

export function App() {
  const providerLocale = useFolioLocale();
  const [tab, setTab] = useState<Tab>("intake");
  const [locale, setLocale] = useState<FolioLocale>(providerLocale);
  const [semantic, setSemantic] = useState(false);
  const [selection, setSelection] = useState<IntakeSelection>(EMPTY_SELECTION);
  const [explorerIri, setExplorerIri] = useState(SAMPLE_IRIS[0]!);

  const output = useMemo(() => {
    const serialize = (concept: FolioClass | null) =>
      concept
        ? {
            iri: concept.iri,
            label: getLocalizedLabel(concept, locale),
            canonical_label: concept.preferred_label || concept.label,
          }
        : null;
    return {
      locale,
      semantic,
      matter: {
        area_of_law: serialize(selection.areaOfLaw),
        actor_role: serialize(selection.actorRole),
        document_type: serialize(selection.documentType),
        location: serialize(selection.location),
      },
    };
  }, [locale, selection, semantic]);

  return (
    <div className="app">
      <header className="hero">
        <div className="eyebrow">FOLIO · folio-js playground</div>
        <h1>Pick a legal concept once. Keep the same IRI everywhere.</h1>
        <p className="lede">
          This demo talks live to the public FOLIO API. Try a client intake form,
          switch languages, or type a plain-English problem such as “my landlord
          kept my security deposit.” The JSON panel always stores canonical IRIs.
        </p>
      </header>

      <div className="toolbar">
        <label>
          Language
          <select
            value={locale}
            onChange={(event) => setLocale(event.target.value)}
            aria-label="Display language"
          >
            {FOLIO_LOCALES.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label>
          <input
            type="checkbox"
            checked={semantic}
            onChange={(event) => setSemantic(event.target.checked)}
          />
          Plain-English semantic mode
        </label>
      </div>

      <div className="tabs" role="tablist" aria-label="Demo sections">
        <button
          type="button"
          role="tab"
          aria-selected={tab === "intake"}
          onClick={() => setTab("intake")}
        >
          Client intake
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === "explorer"}
          onClick={() => setTab("explorer")}
        >
          Taxonomy explorer
        </button>
      </div>

      {tab === "intake" ? (
        <div className="layout">
          <section className="panel">
            <h2>Sample client intake</h2>
            <p className="hint">
              Each picker is scoped to a FOLIO branch. Semantic mode is useful when
              the visitor describes a problem instead of naming the doctrine.
            </p>
            <div className="form-grid">
              <div className="field">
                <label htmlFor="area-of-law">Area of Law</label>
                <FolioPicker
                  id="area-of-law"
                  value={selection.areaOfLaw}
                  branch="area_of_law"
                  locale={locale}
                  semantic={semantic}
                  placeholder={
                    semantic
                      ? "my landlord kept my security deposit"
                      : "Search areas of law"
                  }
                  onSelect={({ concept }) =>
                    setSelection((current) => ({ ...current, areaOfLaw: concept }))
                  }
                  onClear={() =>
                    setSelection((current) => ({ ...current, areaOfLaw: null }))
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="actor-role">Actor / Player role</label>
                <FolioPicker
                  id="actor-role"
                  value={selection.actorRole}
                  branch="actor_player"
                  locale={locale}
                  semantic={semantic}
                  placeholder="Landlord, tenant, lessor…"
                  onSelect={({ concept }) =>
                    setSelection((current) => ({ ...current, actorRole: concept }))
                  }
                  onClear={() =>
                    setSelection((current) => ({ ...current, actorRole: null }))
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="document-type">Document Type</label>
                <FolioPicker
                  id="document-type"
                  value={selection.documentType}
                  branch="document_artifact"
                  locale={locale}
                  semantic={semantic}
                  placeholder="Lease, complaint, engagement letter…"
                  onSelect={({ concept }) =>
                    setSelection((current) => ({ ...current, documentType: concept }))
                  }
                  onClear={() =>
                    setSelection((current) => ({ ...current, documentType: null }))
                  }
                />
              </div>
              <div className="field">
                <label htmlFor="location">Location</label>
                <FolioPicker
                  id="location"
                  value={selection.location}
                  branch="location"
                  locale={locale}
                  semantic={semantic}
                  placeholder="Country, state, venue…"
                  onSelect={({ concept }) =>
                    setSelection((current) => ({ ...current, location: concept }))
                  }
                  onClear={() =>
                    setSelection((current) => ({ ...current, location: null }))
                  }
                />
              </div>
            </div>
          </section>
          <aside className="json-panel">
            <h2>Standardized JSON Output</h2>
            <p className="hint">
              Labels follow the language switcher. IRIs stay the same in every locale.
            </p>
            <pre>{JSON.stringify(output, null, 2)}</pre>
          </aside>
        </div>
      ) : (
        <section className="explorer-grid">
          <div>
            <h2>Taxonomy tree</h2>
            <p className="hint">Expand a branch, then select a concept to inspect it.</p>
            <FolioTreePicker
              locale={locale}
              onSelect={({ iri }) => setExplorerIri(iri)}
            />
          </div>
          <div>
            <h2>Selected concept</h2>
            <div className="badge-row">
              {[...new Set([...SAMPLE_IRIS, explorerIri])].map((iri) => (
                <FolioBadge key={iri} iri={iri} locale={locale} />
              ))}
            </div>
            <FolioConnections iri={explorerIri} onSelect={setExplorerIri} />
          </div>
        </section>
      )}

      <footer className="footer">
        FOLIO ontology data © ALEA Institute, licensed under{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. SDK
        code is MIT. Public API:{" "}
        <a href="https://folio.openlegalstandard.org">folio.openlegalstandard.org</a>.
      </footer>
    </div>
  );
}
