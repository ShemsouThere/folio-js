import type { FolioTreeJsNode, FolioTreePathSegment } from "@folio-ontology/core";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useFolioClient } from "../provider.js";

export interface FolioTreeItem {
  iri: string;
  label: string;
  definition?: string | null;
  hasChildren: boolean;
}

export interface UseFolioTreeOptions {
  rootIri?: string | null;
  selectedIri?: string | null;
}

export interface UseFolioTreeResult {
  roots: FolioTreeItem[];
  childrenByIri: Record<string, FolioTreeItem[]>;
  expanded: Set<string>;
  path: FolioTreePathSegment[];
  loading: boolean;
  error: Error | null;
  expand: (iri: string) => Promise<void>;
  collapse: (iri: string) => void;
  toggle: (iri: string) => Promise<void>;
  reload: () => Promise<void>;
}

function toItem(node: FolioTreeJsNode): FolioTreeItem {
  return {
    iri: node.data?.iri ?? node.id,
    label: node.text,
    definition: node.data?.definition ?? null,
    hasChildren: node.children === true || Array.isArray(node.children),
  };
}

export function useFolioTree({
  rootIri = null,
  selectedIri = null,
}: UseFolioTreeOptions = {}): UseFolioTreeResult {
  const client = useFolioClient();
  const [roots, setRoots] = useState<FolioTreeItem[]>([]);
  const [childrenByIri, setChildrenByIri] = useState<Record<string, FolioTreeItem[]>>({});
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const [path, setPath] = useState<FolioTreePathSegment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const loadChildren = useCallback(
    async (iri: string | null, signal?: AbortSignal) => {
      const nodes = await client.getTreeData({
        nodeId: iri ?? "#",
        maxDepth: 1,
        signal,
      });
      return nodes.map(toItem);
    },
    [client],
  );

  const reload = useCallback(async () => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    try {
      const items = await loadChildren(rootIri, controller.signal);
      setRoots(items);
      setChildrenByIri({});
      setExpanded(new Set());
    } catch (caught) {
      setError(caught instanceof Error ? caught : new Error(String(caught)));
    } finally {
      setLoading(false);
    }
  }, [loadChildren, rootIri]);

  useEffect(() => {
    void reload();
  }, [reload]);

  useEffect(() => {
    if (!selectedIri) {
      setPath([]);
      return;
    }
    const controller = new AbortController();
    void client
      .getTreePath(selectedIri, { signal: controller.signal })
      .then((result) => {
        if (!controller.signal.aborted) setPath(result.path);
      })
      .catch(() => {
        if (!controller.signal.aborted) setPath([]);
      });
    return () => controller.abort();
  }, [client, selectedIri]);

  const expand = useCallback(
    async (iri: string) => {
      setExpanded((current) => new Set(current).add(iri));
      if (childrenByIri[iri]) return;
      try {
        const items = await loadChildren(iri);
        setChildrenByIri((current) => ({ ...current, [iri]: items }));
      } catch (caught) {
        setError(caught instanceof Error ? caught : new Error(String(caught)));
      }
    },
    [childrenByIri, loadChildren],
  );

  const collapse = useCallback((iri: string) => {
    setExpanded((current) => {
      const next = new Set(current);
      next.delete(iri);
      return next;
    });
  }, []);

  const toggle = useCallback(
    async (iri: string) => {
      if (expanded.has(iri)) collapse(iri);
      else await expand(iri);
    },
    [collapse, expand, expanded],
  );

  return useMemo(
    () => ({
      roots,
      childrenByIri,
      expanded,
      path,
      loading,
      error,
      expand,
      collapse,
      toggle,
      reload,
    }),
    [childrenByIri, collapse, error, expand, expanded, loading, path, reload, roots, toggle],
  );
}
