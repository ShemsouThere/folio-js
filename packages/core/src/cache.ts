import { DEFAULT_CACHE_TTL_MS } from "./constants.js";

export interface FolioCacheEntry<T = unknown> {
  value: T;
  expiresAt: number | null;
}

/**
 * Pluggable cache used by {@link FolioClient}.
 * Methods may be sync or async so memory, localStorage, and IndexedDB
 * implementations share one interface.
 */
export interface FolioCache {
  get<T>(key: string): Promise<T | undefined> | T | undefined;
  set<T>(key: string, value: T, ttlMs?: number): Promise<void> | void;
  delete(key: string): Promise<void> | void;
  clear(): Promise<void> | void;
}

function isExpired(entry: FolioCacheEntry, now = Date.now()): boolean {
  return entry.expiresAt !== null && entry.expiresAt <= now;
}

/** In-memory LRU-ish cache. Default for {@link FolioClient}. */
export class MemoryCache implements FolioCache {
  private readonly store = new Map<string, FolioCacheEntry>();
  private readonly maxEntries: number;
  readonly defaultTtlMs: number;

  constructor(options: { maxEntries?: number; defaultTtlMs?: number } = {}) {
    this.maxEntries = options.maxEntries ?? 500;
    this.defaultTtlMs = options.defaultTtlMs ?? DEFAULT_CACHE_TTL_MS;
  }

  get<T>(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (isExpired(entry)) {
      this.store.delete(key);
      return undefined;
    }
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value as T;
  }

  set<T>(key: string, value: T, ttlMs = this.defaultTtlMs): void {
    if (this.store.has(key)) this.store.delete(key);
    this.store.set(key, {
      value,
      expiresAt: ttlMs > 0 ? Date.now() + ttlMs : null,
    });
    while (this.store.size > this.maxEntries) {
      const oldest = this.store.keys().next().value;
      if (oldest === undefined) break;
      this.store.delete(oldest);
    }
  }

  delete(key: string): void {
    this.store.delete(key);
  }

  clear(): void {
    this.store.clear();
  }

  get size(): number {
    return this.store.size;
  }
}

export interface WebStorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
  key(index: number): string | null;
  readonly length: number;
}

/**
 * Browser `localStorage` cache for repeat visits.
 * Falls back to an in-memory map when storage is unavailable.
 */
export class LocalStorageCache implements FolioCache {
  private readonly prefix: string;
  private readonly storage: WebStorageLike | null;
  private readonly memory = new MemoryCache();
  readonly defaultTtlMs: number;

  constructor(
    options: {
      prefix?: string;
      storage?: WebStorageLike | null;
      defaultTtlMs?: number;
    } = {},
  ) {
    this.prefix = options.prefix ?? "folio-js:";
    this.defaultTtlMs = options.defaultTtlMs ?? DEFAULT_CACHE_TTL_MS;
    this.storage =
      options.storage ??
      (typeof globalThis !== "undefined" && "localStorage" in globalThis
        ? (globalThis.localStorage as WebStorageLike)
        : null);
  }

  private namespaced(key: string): string {
    return `${this.prefix}${key}`;
  }

  get<T>(key: string): T | undefined {
    if (!this.storage) return this.memory.get<T>(key);
    try {
      const raw = this.storage.getItem(this.namespaced(key));
      if (!raw) return undefined;
      const entry = JSON.parse(raw) as FolioCacheEntry<T>;
      if (isExpired(entry)) {
        this.storage.removeItem(this.namespaced(key));
        return undefined;
      }
      return entry.value;
    } catch {
      return this.memory.get<T>(key);
    }
  }

  set<T>(key: string, value: T, ttlMs = this.defaultTtlMs): void {
    const entry: FolioCacheEntry<T> = {
      value,
      expiresAt: ttlMs > 0 ? Date.now() + ttlMs : null,
    };
    if (!this.storage) {
      this.memory.set(key, value, ttlMs);
      return;
    }
    try {
      this.storage.setItem(this.namespaced(key), JSON.stringify(entry));
    } catch {
      this.memory.set(key, value, ttlMs);
    }
  }

  delete(key: string): void {
    this.memory.delete(key);
    try {
      this.storage?.removeItem(this.namespaced(key));
    } catch {
      // Ignore quota / privacy-mode failures.
    }
  }

  clear(): void {
    this.memory.clear();
    if (!this.storage) return;
    const toRemove: string[] = [];
    for (let i = 0; i < this.storage.length; i += 1) {
      const key = this.storage.key(i);
      if (key?.startsWith(this.prefix)) toRemove.push(key);
    }
    for (const key of toRemove) this.storage.removeItem(key);
  }
}

interface IdbRequestLike<T> {
  result: T;
  error: unknown;
  onsuccess: ((event: unknown) => void) | null;
  onerror: ((event: unknown) => void) | null;
}

interface IdbObjectStoreLike {
  get(key: string): IdbRequestLike<FolioCacheEntry | undefined>;
  put(value: FolioCacheEntry, key: string): IdbRequestLike<unknown>;
  delete(key: string): IdbRequestLike<unknown>;
  clear(): IdbRequestLike<unknown>;
}

interface IdbTransactionLike {
  objectStore(name: string): IdbObjectStoreLike;
}

interface IdbDatabaseLike {
  transaction(store: string, mode: "readonly" | "readwrite"): IdbTransactionLike;
  objectStoreNames: { contains(name: string): boolean };
  createObjectStore(name: string): unknown;
}

interface IdbOpenRequestLike extends IdbRequestLike<IdbDatabaseLike> {
  onupgradeneeded: ((event: unknown) => void) | null;
}

interface IndexedDbFactoryLike {
  open(name: string, version?: number): IdbOpenRequestLike;
}

function requestToPromise<T>(request: IdbRequestLike<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Browser IndexedDB cache for larger offline payloads.
 * Falls back to {@link MemoryCache} when IndexedDB is unavailable.
 */
export class IndexedDBCache implements FolioCache {
  private readonly dbName: string;
  private readonly storeName: string;
  private readonly factory: IndexedDbFactoryLike | null;
  private readonly memory = new MemoryCache();
  private dbPromise: Promise<IdbDatabaseLike> | null = null;
  readonly defaultTtlMs: number;

  constructor(
    options: {
      dbName?: string;
      storeName?: string;
      indexedDB?: IndexedDbFactoryLike | null;
      defaultTtlMs?: number;
    } = {},
  ) {
    this.dbName = options.dbName ?? "folio-js";
    this.storeName = options.storeName ?? "cache";
    this.defaultTtlMs = options.defaultTtlMs ?? DEFAULT_CACHE_TTL_MS;
    this.factory =
      options.indexedDB ??
      (typeof globalThis !== "undefined" && "indexedDB" in globalThis
        ? (globalThis.indexedDB as unknown as IndexedDbFactoryLike)
        : null);
  }

  private open(): Promise<IdbDatabaseLike> {
    if (!this.factory) {
      return Promise.reject(new Error("IndexedDB is not available"));
    }
    if (!this.dbPromise) {
      this.dbPromise = new Promise((resolve, reject) => {
        const request = this.factory!.open(this.dbName, 1);
        request.onupgradeneeded = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName);
          }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
      });
    }
    return this.dbPromise;
  }

  async get<T>(key: string): Promise<T | undefined> {
    if (!this.factory) return this.memory.get<T>(key);
    try {
      const db = await this.open();
      const tx = db.transaction(this.storeName, "readonly");
      const entry = await requestToPromise(tx.objectStore(this.storeName).get(key));
      if (!entry) return undefined;
      if (isExpired(entry)) {
        await this.delete(key);
        return undefined;
      }
      return entry.value as T;
    } catch {
      return this.memory.get<T>(key);
    }
  }

  async set<T>(key: string, value: T, ttlMs = this.defaultTtlMs): Promise<void> {
    const entry: FolioCacheEntry<T> = {
      value,
      expiresAt: ttlMs > 0 ? Date.now() + ttlMs : null,
    };
    if (!this.factory) {
      this.memory.set(key, value, ttlMs);
      return;
    }
    try {
      const db = await this.open();
      const tx = db.transaction(this.storeName, "readwrite");
      await requestToPromise(tx.objectStore(this.storeName).put(entry, key));
    } catch {
      this.memory.set(key, value, ttlMs);
    }
  }

  async delete(key: string): Promise<void> {
    this.memory.delete(key);
    if (!this.factory) return;
    try {
      const db = await this.open();
      const tx = db.transaction(this.storeName, "readwrite");
      await requestToPromise(tx.objectStore(this.storeName).delete(key));
    } catch {
      // Ignore IndexedDB failures after the memory fallback is cleared.
    }
  }

  async clear(): Promise<void> {
    this.memory.clear();
    if (!this.factory) return;
    try {
      const db = await this.open();
      const tx = db.transaction(this.storeName, "readwrite");
      await requestToPromise(tx.objectStore(this.storeName).clear());
    } catch {
      // Ignore.
    }
  }
}

/** A cache that never stores values. Useful in tests or SSR. */
export class NoopCache implements FolioCache {
  get(): undefined {
    return undefined;
  }
  set(): void {}
  delete(): void {}
  clear(): void {}
}
