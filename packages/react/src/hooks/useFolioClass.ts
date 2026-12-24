import type { FolioClass } from "@folio-ontology/core";
import { useEffect, useState } from "react";
import { useFolioClient } from "../provider.js";

export interface UseFolioClassResult {
  concept: FolioClass | null;
  loading: boolean;
  error: Error | null;
}

export function useFolioClass(iri: string | null | undefined): UseFolioClassResult {
  const client = useFolioClient();
  const [concept, setConcept] = useState<FolioClass | null>(null);
  const [loading, setLoading] = useState(Boolean(iri));
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!iri) {
      setConcept(null);
      setLoading(false);
      setError(null);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    void client
      .getClass(iri, { signal: controller.signal })
      .then((value) => {
        if (!controller.signal.aborted) setConcept(value);
      })
      .catch((caught: unknown) => {
        if (controller.signal.aborted) return;
        setConcept(null);
        setError(caught instanceof Error ? caught : new Error(String(caught)));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [client, iri]);

  return { concept, loading, error };
}
