import type { FolioClass } from "@folio-ontology/core";

export const lessor: FolioClass = {
  iri: "https://folio.openlegalstandard.org/R8pNPutX0TN6DlEqkyZuxSw",
  label: "Lessor",
  definition: "A lessor is a person or entity that leases or lets a property to another; a landlord.",
  alternative_labels: ["Landlord", "Bailleur"],
  translations: { "fr-fr": "Bailleur", "es-es": "Arrendador" },
};

export function createMockClient() {
  return {
    searchPrefix: async () => ({ classes: [lessor] }),
    searchLabel: async () => ({ query: "lessor", results: [{ concept: lessor, score: 100 }] }),
    searchExpanded: async () => ({
      query: "landlord deposit",
      expansions: ["Security Deposit"],
      expansionSource: "llm",
      results: [{ concept: lessor, score: 0.04, matchedVia: ["Security Deposit"] }],
    }),
    query: async (filters: { label?: string; alt_label?: string; any_text?: string }) => {
      const needle = `${filters.label ?? ""} ${filters.alt_label ?? ""} ${filters.any_text ?? ""}`.toLowerCase();
      if (needle.includes("lease") || needle.includes("lessor") || needle.includes("landlord")) {
        return { classes: [lessor] };
      }
      return { classes: [lessor] };
    },
    getClass: async () => lessor,
    getTreeData: async ({ nodeId }: { nodeId?: string } = {}) => {
      if (!nodeId || nodeId === "#") {
        return [
          {
            id: "https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0",
            text: "Actor / Player",
            children: true,
            data: {
              iri: "https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0",
              definition: "A person who has a role in a legal matter.",
            },
          },
        ];
      }
      return [
        {
          id: lessor.iri,
          text: "Lessor",
          children: false,
          data: { iri: lessor.iri, definition: lessor.definition },
        },
      ];
    },
    getTreePath: async () => ({
      path: [
        {
          iri: "https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0",
          label: "Actor / Player",
          id: "R8CdMpOM0RmyrgCCvbpiLS0",
        },
        { iri: lessor.iri, label: "Lessor", id: "R8pNPutX0TN6DlEqkyZuxSw" },
      ],
    }),
    getConnections: async () => [
      {
        subject: { iri: lessor.iri, label: "Lessor" },
        property: { iri: "p", label: "folio:owns" },
        object: {
          iri: "https://folio.openlegalstandard.org/RDt4vQCYDfY0R9fZ5FNnTbj",
          label: "Document / Artifact",
        },
      },
    ],
    getEntityGraph: async () => ({
      selected: { iri: lessor.iri, label: "Lessor" },
      ancestors: [
        {
          iri: "https://folio.openlegalstandard.org/R8CdMpOM0RmyrgCCvbpiLS0",
          label: "Actor / Player",
        },
      ],
      nodes: [],
      edges: [],
    }),
  };
}
