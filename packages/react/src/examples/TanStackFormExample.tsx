/**
 * TanStack Form + Zod example.
 *
 * Install peers in the consuming app:
 *   pnpm add @tanstack/react-form zod
 */
import { FolioPicker } from "../components/FolioPicker.js";

export function TanStackFormExample() {
  return (
    <form>
      <label htmlFor="document-type">Document Type</label>
      <FolioPicker
        id="document-type"
        branch="document_artifact"
        placeholder="Start typing a document type"
        onSelect={({ iri }) => {
          // In a real form: field.handleChange(iri)
          void iri;
        }}
      />
      <p>
        Keep the FOLIO IRI in form state. Labels can change with locale; the IRI
        stays stable.
      </p>
    </form>
  );
}

/*
Recommended wiring:

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { folioIriSchema } from "@folio-ontology/core/zod";
import { FolioPicker } from "@folio-ontology/react";

const schema = z.object({
  documentType: folioIriSchema("Choose a FOLIO document type"),
});

export function DocumentForm() {
  const form = useForm({
    defaultValues: { documentType: "" },
    validators: { onSubmit: schema },
    onSubmit: async ({ value }) => {
      console.log(value.documentType);
    },
  });

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.Field name="documentType">
        {(field) => (
          <>
            <FolioPicker
              branch="document_artifact"
              onSelect={({ iri }) => field.handleChange(iri)}
            />
            {field.state.meta.errors[0] ? <p>{String(field.state.meta.errors[0])}</p> : null}
          </>
        )}
      </form.Field>
      <button type="submit">Save</button>
    </form>
  );
}
*/
