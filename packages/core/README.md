# @folio-ontology/core

Zero-runtime-dependency TypeScript SDK for the [FOLIO](https://openlegalstandard.org) REST API.

```bash
pnpm add @folio-ontology/core
```

```ts
import { FolioClient, getLocalizedLabel } from "@folio-ontology/core";

const folio = new FolioClient();
const lessor = await folio.getClass("R8pNPutX0TN6DlEqkyZuxSw");
console.log(getLocalizedLabel(lessor, "fr-fr")); // Bailleur
```

See the [monorepo README](../../README.md) for installation, quickstart, and attribution.
