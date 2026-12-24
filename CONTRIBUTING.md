# Contributing to folio-js

Thanks for helping bring FOLIO to JavaScript and TypeScript.

## Development

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
pnpm dev
```

Refresh API types after `folio-api` changes:

```bash
pnpm generate:types
```

That script downloads `https://folio.openlegalstandard.org/openapi.json` (override with `FOLIO_OPENAPI_URL`) and regenerates `packages/core/src/generated/openapi.ts`.

## Guidelines

- Keep `@folio-ontology/core` free of runtime dependencies.
- Keep `@folio-ontology/react` usable without the default CSS file.
- Prefer canonical FOLIO IRIs in public APIs and examples.
- Add or update tests for client methods, hooks, and components.
- Do not commit API keys. The public FOLIO API does not require one.

## Attribution

FOLIO data is CC BY 4.0. See [NOTICES.md](./NOTICES.md). Code contributions are accepted under the MIT License.

## Pull requests

1. Fork and create a branch.
2. Make the change with tests.
3. Run `pnpm typecheck && pnpm test && pnpm build`.
4. Open a pull request describing the user-facing effect.
