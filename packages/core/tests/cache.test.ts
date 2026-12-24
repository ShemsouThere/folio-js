import { describe, expect, it, vi } from "vitest";
import { LocalStorageCache, MemoryCache, NoopCache } from "../src/cache.js";

describe("MemoryCache", () => {
  it("stores and expires values", () => {
    vi.useFakeTimers();
    const cache = new MemoryCache({ defaultTtlMs: 1000 });
    cache.set("a", { ok: true });
    expect(cache.get("a")).toEqual({ ok: true });
    vi.advanceTimersByTime(1001);
    expect(cache.get("a")).toBeUndefined();
    vi.useRealTimers();
  });

  it("evicts the oldest entry when full", () => {
    const cache = new MemoryCache({ maxEntries: 2, defaultTtlMs: 0 });
    cache.set("a", 1, 0);
    cache.set("b", 2, 0);
    cache.set("c", 3, 0);
    expect(cache.get("a")).toBeUndefined();
    expect(cache.get("b")).toBe(2);
    expect(cache.get("c")).toBe(3);
  });
});

describe("LocalStorageCache", () => {
  it("round-trips JSON through a storage shim", () => {
    const store = new Map<string, string>();
    const storage = {
      get length() {
        return store.size;
      },
      key(index: number) {
        return [...store.keys()][index] ?? null;
      },
      getItem(key: string) {
        return store.get(key) ?? null;
      },
      setItem(key: string, value: string) {
        store.set(key, value);
      },
      removeItem(key: string) {
        store.delete(key);
      },
    };
    const cache = new LocalStorageCache({ storage, prefix: "t:" });
    cache.set("class:1", { iri: "1" }, 0);
    expect(cache.get("class:1")).toEqual({ iri: "1" });
    cache.delete("class:1");
    expect(cache.get("class:1")).toBeUndefined();
  });
});

describe("NoopCache", () => {
  it("never stores values", () => {
    const cache = new NoopCache();
    cache.set("a", 1);
    expect(cache.get("a")).toBeUndefined();
  });
});
