# Form examples

`@folio-ontology/react` stores the canonical FOLIO IRI, so it drops into React Hook Form
and TanStack Form without a custom adapter.

1. Render `<FolioPicker />` (or a headless `useFolioSearch` combobox).
2. On select, write `payload.iri` into form state.
3. Validate with `folioIriSchema()` from `@folio-ontology/core/zod`.

See `ReactHookFormExample.tsx` and `TanStackFormExample.tsx` for copy-paste wiring.
