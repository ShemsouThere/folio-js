/**
 * React Hook Form + Zod example.
 *
 * Install peers in the consuming app:
 *   pnpm add react-hook-form zod @hookform/resolvers
 */
import { FolioPicker } from "../components/FolioPicker.js";

export interface IntakeFormValues {
  areaOfLaw: string;
}

export function ReactHookFormExample() {
  return (
    <form>
      <label htmlFor="area-of-law">Area of Law</label>
      <FolioPicker
        id="area-of-law"
        name="areaOfLaw"
        branch="area_of_law"
        placeholder="Start typing an area of law"
        onSelect={({ iri }) => {
          // In a real form: setValue("areaOfLaw", iri, { shouldValidate: true })
          void iri;
        }}
      />
      <p>
        Store the canonical IRI, then validate it with{" "}
        <code>folioIriSchema()</code> from <code>@folio-ontology/core/zod</code>.
      </p>
    </form>
  );
}

/*
Recommended wiring:

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { folioIriSchema } from "@folio-ontology/core/zod";
import { FolioPicker } from "@folio-ontology/react";

const schema = z.object({
  areaOfLaw: folioIriSchema("Choose a FOLIO area of law"),
});

export function IntakeForm() {
  const { setValue, handleSubmit, formState } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { areaOfLaw: "" },
  });

  return (
    <form onSubmit={handleSubmit(console.log)}>
      <FolioPicker
        branch="area_of_law"
        onSelect={({ iri }) => setValue("areaOfLaw", iri, { shouldValidate: true })}
      />
      {formState.errors.areaOfLaw ? <p>{formState.errors.areaOfLaw.message}</p> : null}
      <button type="submit">Save</button>
    </form>
  );
}
*/
