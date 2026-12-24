/**
 * Optional Zod helpers. Import from `@folio-ontology/core/zod`.
 * `zod` is an optional peer dependency and is not required by the core SDK.
 */
import { z } from "zod";
import { isFolioIri } from "./iri.js";

export function folioIriSchema(message = "Expected a FOLIO short ID or IRI") {
  return z.string().refine((value) => isFolioIri(value), { message });
}

export function folioLocaleSchema() {
  return z
    .string()
    .regex(/^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i, "Expected a BCP 47 locale such as en-us");
}

export const folioClassSchema = z
  .object({
    iri: folioIriSchema(),
    label: z.string().nullable().optional(),
    preferred_label: z.string().nullable().optional(),
    definition: z.string().nullable().optional(),
    alternative_labels: z.array(z.string()).optional(),
    translations: z.record(z.string()).optional(),
    deprecated: z.boolean().optional(),
  })
  .passthrough();

export type FolioIri = z.infer<ReturnType<typeof folioIriSchema>>;
