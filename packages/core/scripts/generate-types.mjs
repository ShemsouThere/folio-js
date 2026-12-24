#!/usr/bin/env node
/**
 * Refresh OpenAPI types from a live folio-api instance.
 *
 * Usage:
 *   pnpm --filter @folio-ontology/core generate:types
 *   FOLIO_OPENAPI_URL=https://my-folio.example/openapi.json pnpm generate:types
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import openapiTS, { astToString } from "openapi-typescript";

const here = dirname(fileURLToPath(import.meta.url));
const pkgRoot = resolve(here, "..");
const specUrl =
  process.env.FOLIO_OPENAPI_URL ?? "https://folio.openlegalstandard.org/openapi.json";
const specPath = resolve(pkgRoot, "openapi.json");
const outPath = resolve(pkgRoot, "src/generated/openapi.ts");

const response = await fetch(specUrl);
if (!response.ok) {
  throw new Error(`Failed to fetch OpenAPI spec from ${specUrl}: ${response.status}`);
}
const specText = await response.text();
await writeFile(specPath, specText.endsWith("\n") ? specText : `${specText}\n`);

const ast = await openapiTS(JSON.parse(specText), {
  alphabetize: true,
  exportType: true,
});
const banner = `/**
 * Generated from ${specUrl}
 * Do not edit by hand. Run \`pnpm generate:types\` to refresh.
 */
`;
await mkdir(dirname(outPath), { recursive: true });
await writeFile(outPath, `${banner}${astToString(ast)}`);
console.log(`Wrote ${specPath}`);
console.log(`Wrote ${outPath}`);
