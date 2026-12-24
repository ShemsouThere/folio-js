# folio-js

**Live playground:** [https://shemsouthere.github.io/folio-js/](https://shemsouthere.github.io/folio-js/)

TypeScript SDK and React UI pickers for [FOLIO](https://openlegalstandard.org) — the Federated Open Legal Information Ontology.

Web developers building legal apps — a client intake portal, a case-management dashboard, a contract tracker — usually invent their own labels for the same idea: `"M&A"`, `"Mergers & Acquisitions"`, `"Corporate - M&A"`. Those strings look harmless in one product. They stop data from moving cleanly between websites, firms, and tools.

FOLIO solves that with universal IRIs. The ontology covers **18,000+ legal concepts**, **24 branches**, and **175 relationships**. Every concept has a stable identifier such as `https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw`. The label can be `Lessor`, `Landlord`, or `Bailleur`; the IRI stays the same.

`folio-js` brings FOLIO to the JavaScript and TypeScript ecosystem, alongside [`folio-python`](https://github.com/alea-institute/folio-python), [`folio-api`](https://github.com/alea-institute/folio-api), and [`folio-mcp`](https://github.com/alea-institute/folio-mcp).

Source: [https://github.com/ShemsouThere/folio-js](https://github.com/ShemsouThere/folio-js) · Issues: [https://github.com/ShemsouThere/folio-js/issues](https://github.com/ShemsouThere/folio-js/issues)

## Two layers

### 1. `@folio-ontology/core` — the data engine

A zero-runtime-dependency TypeScript SDK. No UI. It wraps the public FOLIO REST API with `fetch()`, so it runs in browsers, Node, Bun, Deno, and edge runtimes.

```ts
import { FolioClient, getLocalizedLabel } from "@folio-ontology/core";

const folio = new FolioClient(); // https://folio.openlegalstandard.org

const lessor = await folio.getClass("R8pNPutX0TN6DlEqkyZuxSw");
console.log(lessor.iri);
console.log(getLocalizedLabel(lessor, "fr-fr")); // Bailleur

const hits = await folio.searchExpanded("my landlord kept my security deposit");
console.log(hits.results[0]?.concept.label);
```

Point the client at a self-hosted `folio-api` instance with `baseUrl`:

```ts
const folio = new FolioClient({ baseUrl: "https://folio.example.com" });
```

### 2. `@folio-ontology/react` — drop-in pickers and headless hooks

Accessible, keyboard-navigable components that stay unstyled by default, plus hooks for Tailwind, shadcn/ui, or a custom design system.

```tsx
import { FolioProvider, FolioPicker } from "@folio-ontology/react";
import "@folio-ontology/react/styles.css"; // optional default theme

export function IntakeField() {
  return (
    <FolioProvider locale="en-us">
      <FolioPicker
        branch="area_of_law"
        placeholder="Search areas of law"
        onSelect={({ iri, concept }) => {
          // Persist the canonical IRI. Display concept.label in the UI.
          console.log(iri, concept);
        }}
      />
    </FolioProvider>
  );
}
```

Included UI:

| Component | What it does |
| --- | --- |
| `<FolioPicker />` | Branch-scoped autocomplete combobox. Shows label, definition, and synonyms. Returns the canonical IRI and concept. |
| `<FolioTreePicker />` | Lazy-loading taxonomy browser with clickable breadcrumbs. |
| `<FolioBadge />` | Renders a localized label for any IRI, with a hover/focus card for definition, synonyms, and parent path. |
| `<FolioConnections />` | Related-concepts panel backed by `/connections` and the entity graph. |

Headless hooks: `useFolioSearch`, `useFolioClass`, `useFolioTree`, `useFolioConnections`.

## Standout features

- **Plain-English semantic intake.** `<FolioPicker semantic />` and `searchExpanded()` wrap `/search/llm/expanded` and the branch LLM endpoints, so a visitor can type “my landlord kept my security deposit” and land on FOLIO concepts such as Security Deposit or Landlord Tenant Law.
- **Multilingual labels out of the box.** `getLocalizedLabel(concept, locale)` reads FOLIO’s `translations` map (`en-us`, `fr-fr`, `es-es`, `de-de`, `pt-br`, `ja-jp`, `zh-cn`, and more) and falls back to `preferred_label` / `label`. The IRI never changes.
- **Headless and Tailwind / shadcn-ready.** Use the hooks and unstyled components, or import the optional default CSS.
- **Forms.** Documented React Hook Form and TanStack Form examples, with Zod validation via `@folio-ontology/core/zod`. Zod stays an optional peer dependency.
- **Caching.** `MemoryCache` is the default. Browser apps can pass `LocalStorageCache` or `IndexedDBCache` for repeat-visit speed.

## Installation

```bash
pnpm add @folio-ontology/core
pnpm add @folio-ontology/react react react-dom
# optional
pnpm add zod
```

The public API at [https://folio.openlegalstandard.org](https://folio.openlegalstandard.org) has open CORS and needs no API key.

## Quickstart

```ts
import { FolioClient } from "@folio-ontology/core";

const folio = new FolioClient();

await folio.getBranches();
await folio.searchPrefix("lessor", { limit: 8 });
await folio.getTreePath("https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw");
await folio.getConnections({ subject: "R8CdMpOM0RmyrgCCvbpiLS0" });
```

`FolioClient` methods accept `AbortSignal` and throw `FolioApiError` on non-success responses. Short IDs and full IRIs both work: `normalizeFolioId`, `toFolioIri`, and `isFolioIri` keep identifiers consistent.

Refresh generated OpenAPI types from a live `folio-api` spec:

```bash
pnpm generate:types
```

## Monorepo development

This repository is a pnpm workspace:

```
packages/core    @folio-ontology/core
packages/react   @folio-ontology/react
apps/demo        Vite playground
```

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
pnpm dev          # demo at http://127.0.0.1:5173
```

The demo is a developer playground against the live public API: client intake with semantic search, a taxonomy explorer, component examples, locale switching, and light/dark themes. Import `@folio-ontology/react/styles.css` for the default shadcn-style picker theme.

The playground is published to GitHub Pages at [https://shemsouthere.github.io/folio-js/](https://shemsouthere.github.io/folio-js/). Pushes to `main` rebuild and redeploy it automatically.

## Attribution

FOLIO ontology content — labels, definitions, translations, and related data — is © The Institute for the Advancement of Legal and Ethical AI (ALEA Institute) and the FOLIO community, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

If your product displays FOLIO concepts, keep that attribution. See [NOTICES.md](./NOTICES.md).

`folio-js` source code is MIT licensed. See [LICENSE](./LICENSE).

## Release

Owner steps for GitHub, npm, and community sharing are in [RELEASE.md](./RELEASE.md).

## Contributing

Issues and pull requests are welcome at [https://github.com/ShemsouThere/folio-js/issues](https://github.com/ShemsouThere/folio-js/issues). Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a change.

This project is a community TypeScript / React client intended to sit with the official FOLIO tools. It is designed so ALEA Institute and the FOLIO community can recognize it alongside `folio-python`, `folio-api`, and `folio-mcp`.
