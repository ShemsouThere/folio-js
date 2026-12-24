import {
  getConceptSynonyms,
  getLocalizedLabel,
  normalizeFolioId,
  type FolioClass,
  type FolioLocale,
} from "@folio-ontology/core";
import {
  FolioBadge,
  FolioConnections,
  FolioPicker,
  FolioTreePicker,
  useFolioClass,
  useFolioLocale,
} from "@folio-ontology/react";
import { useEffect, useMemo, useState, type ReactNode } from "react";

type Tab = "intake" | "explorer" | "components";
type InspectorTab = "json" | "react";
type Theme = "light" | "dark";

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

const HEADER_LOCALES: FolioLocale[] = [
  "en-us",
  "fr-fr",
  "es-es",
  "de-de",
  "pt-br",
  "ja-jp",
  "zh-cn",
];

const SAMPLE_IRIS = [
  "https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0",
  "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
  "https://folio.openlegalstandard.org/RBjYepK2dGo0eMf20eWQmI3",
];

const INSTALL_COMMAND = "pnpm add @folio-ontology/core @folio-ontology/react";
const SEMANTIC_EXAMPLE = "my landlord kept my security deposit";

const RHF_EXAMPLE = `import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { folioIriSchema } from "@folio-ontology/core/zod";
import { FolioPicker } from "@folio-ontology/react";

const schema = z.object({
  areaOfLaw: folioIriSchema("Choose a FOLIO area of law"),
});

export function IntakeForm() {
  const { setValue, handleSubmit } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { areaOfLaw: "" },
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <FolioPicker
        branch="area_of_law"
        onSelect={({ iri }) =>
          setValue("areaOfLaw", iri, { shouldValidate: true })
        }
      />
      <button type="submit">Save</button>
    </form>
  );
}`;

function readTheme(): Theme {
  if (typeof window === "undefined") return "light";
  const stored = window.localStorage.getItem("folio-js-theme");
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  return (
    <button
      type="button"
      className="copy-btn"
      onClick={() => {
        void copyText(value).then((ok) => {
          if (!ok) return;
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1400);
        });
      }}
    >
      {copied ? "Copied" : label}
    </button>
  );
}

function highlightJson(value: string): string {
  const escaped = value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
  return escaped.replace(
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?/g,
    (match, quoted?: string, colon?: string) => {
      if (quoted) {
        if (quoted.includes("https://folio.openlegalstandard.org/")) {
          return `<span class="token-iri">${quoted}</span>${colon ?? ""}`;
        }
        if (colon) return `<span class="token-key">${quoted}</span>${colon}`;
        return `<span class="token-string">${quoted}</span>`;
      }
      return `<span class="token-literal">${match}</span>`;
    },
  );
}

export function App() {
  const providerLocale = useFolioLocale();
  const [tab, setTab] = useState<Tab>("intake");
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>("json");
  const [locale, setLocale] = useState<FolioLocale>(providerLocale);
  const [theme, setTheme] = useState<Theme>(readTheme);
  const [semantic, setSemantic] = useState(false);
  const [selection, setSelection] = useState<IntakeSelection>(EMPTY_SELECTION);
  const [explorerIri, setExplorerIri] = useState(SAMPLE_IRIS[0]!);
  const [areaSeed, setAreaSeed] = useState("");
  const [areaSeedKey, setAreaSeedKey] = useState(0);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("folio-js-theme", theme);
  }, [theme]);

  useEffect(() => {
    if (!areaSeed) return;
    const input = document.getElementById("area-of-law");
    input?.focus();
  }, [areaSeed, areaSeedKey]);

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

  const jsonPayload = JSON.stringify(output, null, 2);
  const reactSnippet = `import { FolioProvider, FolioPicker } from "@folio-ontology/react";
import "@folio-ontology/react/styles.css";

export function AreaOfLawField() {
  return (
    <FolioProvider locale="${locale}">
      <FolioPicker
        branch="area_of_law"
        locale="${locale}"
        semantic={${semantic}}
        placeholder="${semantic ? SEMANTIC_EXAMPLE : "Search areas of law"}"
        onSelect={({ iri, concept }) => {
          // Persist the canonical IRI. Display concept.label in the UI.
          console.log(iri, concept);
        }}
      />
    </FolioProvider>
  );
}`;

  return (
    <div className="shell">
      <header className="topbar">
        <div className="topbar__brand">
          <span className="mark" aria-hidden="true">
            fj
          </span>
          <strong>folio-js</strong>
          <span className="badge">v0.1</span>
        </div>
        <nav className="topbar__tabs" role="tablist" aria-label="Demo sections">
          {(
            [
              ["intake", "Intake Playground", "Intake"],
              ["explorer", "Taxonomy Explorer", "Taxonomy"],
              ["components", "Components & Badges", "Components"],
            ] as const
          ).map(([id, label, shortLabel]) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={tab === id}
              onClick={() => setTab(id)}
            >
              <span className="tab-label tab-label--full">{label}</span>
              <span className="tab-label tab-label--short">{shortLabel}</span>
            </button>
          ))}
        </nav>
        <div className="topbar__actions">
          <label className="locale-switch">
            <span className="sr-only">Display language</span>
            <select
              value={locale}
              onChange={(event) => setLocale(event.target.value)}
              aria-label="Display language"
            >
              {HEADER_LOCALES.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            className="icon-btn icon-btn--square"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="4" fill="currentColor" />
                <path
                  d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M16.5 13.2A6.4 6.4 0 0 1 10.8 4 7 7 0 1 0 20 14.4a6.3 6.3 0 0 1-3.5-1.2Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </button>
          <a className="text-link" href="https://openlegalstandard.org" target="_blank" rel="noreferrer">
            FOLIO
          </a>
        </div>
      </header>

      <main className="page">
        <section className="hero">
          <div>
            <h1>Standardized legal pickers for JavaScript apps</h1>
            <p>
              Choose a FOLIO concept once, store the canonical IRI, and keep the same
              identifier across languages, products, and tools.
            </p>
          </div>
          <div className="install">
            <code>{INSTALL_COMMAND}</code>
            <CopyButton value={INSTALL_COMMAND} />
          </div>
        </section>

        {tab === "intake" ? (
          <div className="split">
            <section className="card">
              <div className="card__head">
                <div>
                  <h2>Client intake form</h2>
                  <p>Each field is scoped to a FOLIO branch and returns a stable IRI.</p>
                </div>
                <div className="segmented" role="group" aria-label="Search mode">
                  <button
                    type="button"
                    aria-pressed={!semantic}
                    onClick={() => setSemantic(false)}
                  >
                    Prefix search
                  </button>
                  <button
                    type="button"
                    aria-pressed={semantic}
                    onClick={() => setSemantic(true)}
                  >
                    Plain-English
                  </button>
                </div>
              </div>

              <div className="chips">
                <span>Try</span>
                <button
                  type="button"
                  onClick={() => {
                    setSemantic(true);
                    setSelection((current) => ({ ...current, areaOfLaw: null }));
                    setAreaSeed(SEMANTIC_EXAMPLE);
                    setAreaSeedKey((value) => value + 1);
                  }}
                >
                  {SEMANTIC_EXAMPLE}
                </button>
              </div>

              <div className="fields">
                <Field
                  id="area-of-law"
                  label="Area of Law"
                  hint="Practice area for the matter, such as Landlord Tenant Law."
                >
                  <FolioPicker
                    key={`area-${areaSeedKey}`}
                    id="area-of-law"
                    value={selection.areaOfLaw}
                    defaultQuery={areaSeed}
                    branch="area_of_law"
                    locale={locale}
                    semantic={semantic}
                    placeholder={
                      semantic ? SEMANTIC_EXAMPLE : "Search areas of law"
                    }
                    onSelect={({ concept }) =>
                      setSelection((current) => ({ ...current, areaOfLaw: concept }))
                    }
                    onClear={() =>
                      setSelection((current) => ({ ...current, areaOfLaw: null }))
                    }
                  />
                </Field>
                <Field
                  id="actor-role"
                  label="Actor / Player Role"
                  hint="The party’s role in the matter, such as Lessor or Tenant."
                >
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
                </Field>
                <Field
                  id="document-type"
                  label="Document Type"
                  hint="The instrument being discussed, such as a Lease or Complaint."
                >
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
                </Field>
                <Field
                  id="location"
                  label="Location"
                  hint="Country, region, or venue associated with the matter."
                >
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
                </Field>
              </div>
            </section>

            <aside className="inspector">
              <div className="inspector__tabs" role="tablist" aria-label="Inspector">
                <button
                  type="button"
                  role="tab"
                  aria-selected={inspectorTab === "json"}
                  onClick={() => setInspectorTab("json")}
                >
                  Standardized JSON
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={inspectorTab === "react"}
                  onClick={() => setInspectorTab("react")}
                >
                  React Usage
                </button>
                <CopyButton value={inspectorTab === "json" ? jsonPayload : reactSnippet} />
              </div>
              {inspectorTab === "json" ? (
                <pre
                  className="code"
                  dangerouslySetInnerHTML={{ __html: highlightJson(jsonPayload) }}
                />
              ) : (
                <pre className="code">{reactSnippet}</pre>
              )}
              <p className="inspector__note">
                Labels follow the locale switcher. Canonical IRIs stay the same.
              </p>
            </aside>
          </div>
        ) : null}

        {tab === "explorer" ? (
          <div className="split split--explorer">
            <section className="card card--tree">
              <div className="card__head">
                <div>
                  <h2>Taxonomy</h2>
                  <p>Expand a branch, then select a concept to inspect it.</p>
                </div>
              </div>
              <FolioTreePicker locale={locale} onSelect={({ iri }) => setExplorerIri(iri)} />
            </section>
            <ConceptInspector iri={explorerIri} locale={locale} onSelect={setExplorerIri} />
          </div>
        ) : null}

        {tab === "components" ? (
          <div className="showcase">
            <section className="card">
              <h2>FolioBadge</h2>
              <p>Hover or focus a badge to inspect definition, synonyms, and path.</p>
              <div className="badge-row">
                {SAMPLE_IRIS.map((iri) => (
                  <FolioBadge key={iri} iri={iri} locale={locale} />
                ))}
              </div>
            </section>
            <section className="card">
              <h2>FolioPicker</h2>
              <p>Standalone combobox with the default stylesheet.</p>
              <FolioPicker
                branch="area_of_law"
                locale={locale}
                placeholder="Search areas of law"
              />
            </section>
            <section className="card card--code">
              <div className="card__head">
                <div>
                  <h2>React Hook Form + Zod</h2>
                  <p>Store the IRI, then validate it with folioIriSchema().</p>
                </div>
                <CopyButton value={RHF_EXAMPLE} />
              </div>
              <pre className="code">{RHF_EXAMPLE}</pre>
            </section>
          </div>
        ) : null}
      </main>

      <footer className="footer">
        FOLIO ontology data © ALEA Institute, licensed under{" "}
        <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>. SDK code is
        MIT.
      </footer>
    </div>
  );
}

function Field({
  id,
  label,
  hint,
  children,
}: {
  id: string;
  label: string;
  hint: string;
  children: ReactNode;
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <p>{hint}</p>
      {children}
    </div>
  );
}

function ConceptInspector({
  iri,
  locale,
  onSelect,
}: {
  iri: string;
  locale: FolioLocale;
  onSelect: (iri: string) => void;
}) {
  const { concept, loading, error } = useFolioClass(iri);
  const shortId = (() => {
    try {
      return normalizeFolioId(iri);
    } catch {
      return iri;
    }
  })();
  const synonyms = concept ? getConceptSynonyms(concept).slice(0, 8) : [];

  return (
    <section className="card inspector-card">
      <div className="card__head">
        <div>
          <h2>{concept ? getLocalizedLabel(concept, locale) : "Concept inspector"}</h2>
          <p>{loading ? "Loading concept…" : "Localized label, identifiers, and relationships."}</p>
        </div>
        <FolioBadge iri={iri} locale={locale} />
      </div>
      {error ? <p className="error">{error.message}</p> : null}
      <div className="id-row">
        <span className="pill">
          <code>{shortId}</code>
          <CopyButton value={shortId} label="Copy ID" />
        </span>
        <span className="pill">
          <code>{concept?.iri ?? iri}</code>
          <CopyButton value={concept?.iri ?? iri} label="Copy IRI" />
        </span>
      </div>
      {concept?.definition ? <p className="definition">{concept.definition}</p> : null}
      {synonyms.length > 0 ? (
        <div className="synonyms">
          {synonyms.map((synonym) => (
            <span key={synonym}>{synonym}</span>
          ))}
        </div>
      ) : null}
      <FolioConnections iri={iri} onSelect={onSelect} />
    </section>
  );
}
