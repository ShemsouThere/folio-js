import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FolioPicker } from "../src/components/FolioPicker.js";
import { FolioProvider } from "../src/provider.js";
import { createMockClient, lessor } from "./fixtures.js";

describe("FolioPicker", () => {
  it("searches, shows definition and synonyms, and returns the canonical IRI", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <FolioProvider client={createMockClient() as never}>
        <FolioPicker branch="actor_player" onSelect={onSelect} />
      </FolioProvider>,
    );

    const input = screen.getByRole("combobox");
    await user.click(input);
    await user.type(input, "lessor");

    const option = await screen.findByRole("option", { name: /Lessor/i });
    expect(option).toHaveTextContent("landlord");
    expect(option).toHaveTextContent("Landlord");

    await user.keyboard("{ArrowDown}{Enter}");
    await waitFor(() => {
      expect(onSelect).toHaveBeenCalledWith(
        expect.objectContaining({
          iri: lessor.iri,
          concept: expect.objectContaining({ label: "Lessor" }),
        }),
      );
    });
  });

  it("localizes the selected label", async () => {
    render(
      <FolioProvider client={createMockClient() as never} locale="fr-fr">
        <FolioPicker value={lessor} />
      </FolioProvider>,
    );
    expect(screen.getByRole("combobox")).toHaveValue("Bailleur");
  });
});
