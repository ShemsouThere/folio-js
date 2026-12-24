import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FolioBadge } from "../src/components/FolioBadge.js";
import { FolioConnections } from "../src/components/FolioConnections.js";
import { FolioTreePicker } from "../src/components/FolioTreePicker.js";
import { FolioProvider } from "../src/provider.js";
import { createMockClient, lessor } from "./fixtures.js";

describe("FolioTreePicker", () => {
  it("lazy-loads children and reports a selection", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <FolioProvider client={createMockClient() as never}>
        <FolioTreePicker onSelect={onSelect} />
      </FolioProvider>,
    );

    expect(await screen.findByText("Actor / Player")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Expand Actor / Player" }));
    expect(await screen.findByText("Lessor")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Lessor" }));
    await waitFor(() => {
      expect(onSelect).toHaveBeenCalledWith(
        expect.objectContaining({ iri: lessor.iri }),
      );
    });
  });
});

describe("FolioBadge", () => {
  it("shows the localized label and a definition card on focus", async () => {
    const user = userEvent.setup();
    render(
      <FolioProvider client={createMockClient() as never} locale="fr-fr">
        <FolioBadge iri={lessor.iri} />
      </FolioProvider>,
    );
    const chip = await screen.findByRole("button", { name: "Bailleur" });
    await user.tab();
    expect(chip).toHaveFocus();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("landlord");
    expect(screen.getByRole("tooltip")).toHaveTextContent("Actor / Player / Lessor");
  });
});

describe("FolioConnections", () => {
  it("renders ancestor path and semantic triples", async () => {
    render(
      <FolioProvider client={createMockClient() as never}>
        <FolioConnections iri={lessor.iri} />
      </FolioProvider>,
    );
    expect(await screen.findByRole("heading", { name: "Taxonomy path" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Actor / Player" })).toBeInTheDocument();
    expect(screen.getByText("folio:owns")).toBeInTheDocument();
    expect(screen.getByText("Document / Artifact")).toBeInTheDocument();
  });
});
