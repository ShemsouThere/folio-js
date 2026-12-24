import type {
  FolioConnection,
  FolioEntityGraph,
} from "@folio-ontology/core";
import { useEffect, useState } from "react";
import { useFolioClient } from "../provider.js";

export interface UseFolioConnectionsResult {
  connections: FolioConnection[];
  graph: FolioEntityGraph | null;
  loading: boolean;
  error: Error | null;
}

export function useFolioConnections(
  iri: string | null | undefined,
): UseFolioConnectionsResult {
  const client = useFolioClient();
  const [connections, setConnections] = useState<FolioConnection[]>([]);
  const [graph, setGraph] = useState<FolioEntityGraph | null>(null);
  const [loading, setLoading] = useState(Boolean(iri));
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!iri) {
      setConnections([]);
      setGraph(null);
      setLoading(false);
      setError(null);
      return;
    }
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    void Promise.all([
      client.getConnections({ subject: iri }, { signal: controller.signal }),
      client.getEntityGraph(iri, { mode: "ancestors", signal: controller.signal }),
    ])
      .then(([nextConnections, nextGraph]) => {
        if (controller.signal.aborted) return;
        setConnections(nextConnections);
        setGraph(nextGraph);
      })
      .catch((caught: unknown) => {
        if (controller.signal.aborted) return;
        setConnections([]);
        setGraph(null);
        setError(caught instanceof Error ? caught : new Error(String(caught)));
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [client, iri]);

  return { connections, graph, loading, error };
}
