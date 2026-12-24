export {
  DEFAULT_CACHE_TTL_MS,
  DEFAULT_CLASS_CACHE_TTL_MS,
  DEFAULT_FOLIO_BASE_URL,
  FOLIO_IRI_BASE,
  FOLIO_LOCALES,
} from "./constants.js";
export type { FolioLocale } from "./constants.js";

export {
  FolioApiError,
  isFolioApiError,
  messageFromErrorBody,
} from "./errors.js";

export {
  isFolioIri,
  isFullFolioIri,
  normalizeFolioId,
  toFolioIri,
} from "./iri.js";

export { getConceptSynonyms, getLocalizedLabel } from "./i18n.js";
export type { LocalizableConcept } from "./i18n.js";

export {
  IndexedDBCache,
  LocalStorageCache,
  MemoryCache,
  NoopCache,
} from "./cache.js";
export type { FolioCache, FolioCacheEntry, WebStorageLike } from "./cache.js";

export {
  FOLIO_BRANCH_DEFINITIONS,
  branchToFolioBranch,
  resolveBranch,
} from "./branches.js";
export type { FolioBranchDefinition } from "./branches.js";

export { FolioClient, createFolioClient } from "./client.js";

export type {
  FolioBranch,
  FolioBranchClassesOptions,
  FolioCacheLike,
  FolioClass,
  FolioClassList,
  FolioClientOptions,
  FolioConnection,
  FolioConnectionConcept,
  FolioConnectionsParams,
  FolioEntityGraph,
  FolioEntityGraphAncestors,
  FolioEntityGraphChildren,
  FolioEntityGraphEdge,
  FolioEntityGraphNode,
  FolioEntityGraphOptions,
  FolioExpandedSearchHit,
  FolioExpandedSearchOptions,
  FolioExpandedSearchResult,
  FolioHealth,
  FolioObjectProperty,
  FolioPropertyQueryFilters,
  FolioQueryFilters,
  FolioRequestOptions,
  FolioSearchHit,
  FolioSearchOptions,
  FolioSearchResult,
  FolioTreeDataOptions,
  FolioTreeJsNode,
  FolioTreeNode,
  FolioTreeNodeParent,
  FolioTreePath,
  FolioTreePathSegment,
  FolioTreeSearchMatch,
  FolioTreeSearchNode,
  FolioTreeSearchResult,
} from "./types.js";

export type { components, operations, paths, webhooks } from "./generated/openapi.js";
