import { renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { useFolioClass } from "../src/hooks/useFolioClass.js";
import { useFolioSearch } from "../src/hooks/useFolioSearch.js";
import { FolioProvider } from "../src/provider.js";
import { createMockClient, lessor } from "./fixtures.js";
import type { ReactNode } from "react";

function wrapper({ children }: { children: ReactNode }) {
  return <FolioProvider client={createMockClient() as never}>{children}</FolioProvider>;
}

describe("hooks", () => {
  it("useFolioClass loads a concept", async () => {
    const { result } = renderHook(() => useFolioClass(lessor.iri), { wrapper });
    await waitFor(() => expect(result.current.concept?.label).toBe("Lessor"));
  });

  it("useFolioSearch returns prefix matches", async () => {
    const { result } = renderHook(
      () => useFolioSearch({ query: "lessor", debounceMs: 0 }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.results[0]?.concept.label).toBe("Lessor"));
  });

  it("useFolioSearch scopes keyword search to a branch", async () => {
    const { result } = renderHook(
      () => useFolioSearch({ query: "lease", branch: "document_artifact", debounceMs: 0 }),
      { wrapper },
    );
    await waitFor(() => expect(result.current.results[0]?.concept.label).toBe("Lessor"));
  });
});
