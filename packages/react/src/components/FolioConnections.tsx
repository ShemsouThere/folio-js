import type { FolioEntityGraphAncestors } from "@folio-ontology/core";
import { useFolioConnections } from "../hooks/useFolioConnections.js";

export interface FolioConnectionsProps {
  iri: string;
  className?: string;
  onSelect?: (iri: string) => void;
}

function isAncestorGraph(graph: unknown): graph is FolioEntityGraphAncestors {
  return Boolean(graph && typeof graph === "object" && "ancestors" in graph);
}

export function FolioConnections({ iri, className, onSelect }: FolioConnectionsProps) {
  const { connections, graph, loading, error } = useFolioConnections(iri);

  return (
    <section
      className={["folio-connections", className].filter(Boolean).join(" ")}
      aria-label="Related FOLIO concepts"
    >
      {loading ? <p className="folio-connections__status">Loading relationships…</p> : null}
      {error ? <p className="folio-connections__status">{error.message}</p> : null}
      {isAncestorGraph(graph) && graph.ancestors.length > 0 ? (
        <div className="folio-connections__ancestors">
          <h3>Taxonomy path</h3>
          <ol>
            {graph.ancestors.map((node) => (
              <li key={node.iri}>
                <button type="button" onClick={() => onSelect?.(node.iri)}>
                  {node.label ?? node.iri}
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      <div className="folio-connections__triples">
        <h3>Semantic connections</h3>
        {connections.length === 0 && !loading ? (
          <p>No object-property connections were returned for this concept.</p>
        ) : (
          <ul>
            {connections.map((connection, index) => (
              <li key={`${connection.property.iri}-${connection.object.iri}-${index}`}>
                <button
                  type="button"
                  onClick={() => onSelect?.(connection.subject.iri)}
                >
                  {connection.subject.label ?? connection.subject.iri}
                </button>
                <span className="folio-connections__property">
                  {connection.property.label ?? connection.property.iri}
                </span>
                <button
                  type="button"
                  onClick={() => onSelect?.(connection.object.iri)}
                >
                  {connection.object.label ?? connection.object.iri}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
