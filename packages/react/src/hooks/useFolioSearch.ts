import type { FolioClass, FolioSearchHit } from "@folio-ontology/core";
import { useEffect, useMemo, useRef, useState } from "react";
import { useFolioClient } from "../provider.js";

export interface UseFolioSearchOptions {
  query: string;
  branch?: string;
  semantic?: boolean;
  debounceMs?: number;
  limit?: number;
  enabled?: boolean;
  minLength?: number;
}

export interface UseFolioSearchResult {
  results: FolioSearchHit[];
  expansions: string[];
  loading: boolean;
  error: Error | null;
  query: string;
}

export function useFolioSearch({
  query,
  branch,
  semantic = false,
  debounceMs = 250,
  limit = 12,
  enabled = true,
  minLength = 2,
}: UseFolioSearchOptions): UseFolioSearchResult {
  const client = useFolioClient();
  const [results, setResults] = useState<FolioSearchHit[]>([]);
  const [expansions, setExpansions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const trimmed = query.trim();

  useEffect(() => {
    abortRef.current?.abort();
    if (!enabled || trimmed.length < minLength) {
      setResults([]);
      setExpansions([]);
      setLoading(false);
      setError(null);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setLoading(true);
    setError(null);

    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          if (semantic) {
            const expanded = await client.searchExpanded(trimmed, {
              branch,
              limit,
              signal: controller.signal,
            });
            if (controller.signal.aborted) return;
            setExpansions(expanded.expansions);
            setResults(
              expanded.results.map((hit) => ({
                concept: hit.concept,
                score: hit.score,
              })),
            );
          } else if (branch) {
            const [byLabel, byAltLabel] = await Promise.all([
              client.query(
                {
                  label: trimmed,
                  branch,
                  limit: Math.max(limit * 3, 24),
                  match_mode: "substring",
                },
                { signal: controller.signal },
              ),
              client.query(
                {
                  alt_label: trimmed,
                  branch,
                  limit: Math.max(limit * 3, 24),
                  match_mode: "substring",
                },
                { signal: controller.signal },
              ),
            ]);
            if (controller.signal.aborted) return;
            const merged = [...byLabel.classes];
            const seen = new Set(merged.map((concept) => concept.iri));
            for (const concept of byAltLabel.classes) {
              if (seen.has(concept.iri)) continue;
              seen.add(concept.iri);
              merged.push(concept);
            }
            if (merged.length === 0) {
              const fallback = await client.query(
                {
                  any_text: trimmed,
                  branch,
                  limit: Math.max(limit * 3, 24),
                  match_mode: "substring",
                },
                { signal: controller.signal },
              );
              if (controller.signal.aborted) return;
              merged.push(...fallback.classes);
            }
            setExpansions([]);
            setResults(
              rankFolioHits(
                merged.map((concept, index) => ({
                  concept,
                  score: merged.length - index,
                })),
                trimmed,
              ).slice(0, limit),
            );
          } else {
            const prefix = await client.searchPrefix(trimmed, {
              limit,
              signal: controller.signal,
            });
            if (controller.signal.aborted) return;
            if (prefix.classes.length > 0) {
              setExpansions([]);
              setResults(
                prefix.classes.map((concept, index) => ({
                  concept,
                  score: prefix.classes.length - index,
                })),
              );
            } else {
              const labeled = await client.searchLabel(trimmed, {
                limit,
                signal: controller.signal,
              });
              if (controller.signal.aborted) return;
              setExpansions([]);
              setResults(labeled.results.slice(0, limit));
            }
          }
        } catch (caught) {
          if (controller.signal.aborted) return;
          setResults([]);
          setExpansions([]);
          setError(caught instanceof Error ? caught : new Error(String(caught)));
        } finally {
          if (!controller.signal.aborted) setLoading(false);
        }
      })();
    }, debounceMs);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [branch, client, debounceMs, enabled, limit, minLength, semantic, trimmed]);

  return useMemo(
    () => ({ results, expansions, loading, error, query: trimmed }),
    [error, expansions, loading, results, trimmed],
  );
}

export function rankFolioHits(hits: FolioSearchHit[], query: string): FolioSearchHit[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return hits;
  return [...hits].sort((a, b) => scoreConcept(b.concept, needle) - scoreConcept(a.concept, needle));
}

function scoreConcept(concept: FolioClass, needle: string): number {
  const labels = [
    concept.preferred_label,
    concept.label,
    ...(concept.alternative_labels ?? []),
    ...Object.values(concept.translations ?? {}),
  ]
    .filter((value): value is string => Boolean(value))
    .map((value) => value.toLowerCase());

  let best = 0;
  for (const label of labels) {
    if (label === needle) best = Math.max(best, 100);
    else if (label.startsWith(needle)) best = Math.max(best, 80);
    else if (new RegExp(`(?:^|\\b)${escapeRegExp(needle)}(?:\\b|$)`).test(label)) {
      best = Math.max(best, 60);
    } else if (label.includes(needle)) best = Math.max(best, 20);
  }
  if ((concept.definition ?? "").toLowerCase().includes(needle)) best = Math.max(best, 10);
  return best;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export type { FolioClass };
