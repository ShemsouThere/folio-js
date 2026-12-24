import {
  createFolioClient,
  type FolioCache,
  type FolioClient,
  type FolioLocale,
} from "@folio-ontology/core";
import {
  createContext,
  useContext,
  useMemo,
  type ReactNode,
} from "react";

export interface FolioContextValue {
  client: FolioClient;
  locale: FolioLocale;
  cache?: FolioCache;
}

const FolioContext = createContext<FolioContextValue | null>(null);

export interface FolioProviderProps {
  children: ReactNode;
  client?: FolioClient;
  baseUrl?: string;
  cache?: FolioCache;
  locale?: FolioLocale;
}

const defaultClient = createFolioClient();

export function FolioProvider({
  children,
  client,
  baseUrl,
  cache,
  locale = "en-us",
}: FolioProviderProps) {
  const value = useMemo<FolioContextValue>(() => {
    const resolved =
      client ??
      createFolioClient({
        baseUrl,
        cache,
        locale,
      });
    return { client: resolved, locale, cache };
  }, [client, baseUrl, cache, locale]);

  return <FolioContext.Provider value={value}>{children}</FolioContext.Provider>;
}

export function useFolioContext(): FolioContextValue {
  const context = useContext(FolioContext);
  if (context) return context;
  return { client: defaultClient, locale: "en-us" };
}

export function useFolioClient(): FolioClient {
  return useFolioContext().client;
}

export function useFolioLocale(override?: FolioLocale): FolioLocale {
  const { locale } = useFolioContext();
  return override ?? locale;
}
