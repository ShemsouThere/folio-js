import { toFolioIri } from "./iri.js";
import type { FolioBranch } from "./types.js";

export interface FolioBranchDefinition {
  id: string;
  label: string;
  countKey: string | null;
  taxonomyPath: string | null;
  llmPath: string | null;
  rootId: string | null;
  aliases: string[];
}

/**
 * Canonical FOLIO taxonomy branches.
 *
 * `/taxonomy/branches` count keys, `/taxonomy/{path}` routes, tree roots,
 * and `/search/llm/{path}` routes do not share one naming scheme, so the
 * SDK keeps an explicit map and accepts any alias.
 */
export const FOLIO_BRANCH_DEFINITIONS: FolioBranchDefinition[] = [
  {
    id: "actor_player",
    label: "Actor / Player",
    countKey: "actors_players",
    taxonomyPath: "actor_player",
    llmPath: "player-actors",
    rootId: "R8CdMpOM0RmyrgCCvbpiLS0",
    aliases: ["actors_players", "actor_player", "player-actors", "Actor / Player"],
  },
  {
    id: "area_of_law",
    label: "Area of Law",
    countKey: "areas_of_law",
    taxonomyPath: "area_of_law",
    llmPath: "area-of-law",
    rootId: "RSYBzf149Mi5KE0YtmpUmr",
    aliases: ["areas_of_law", "area_of_law", "area-of-law", "Area of Law"],
  },
  {
    id: "asset_type",
    label: "Asset Type",
    countKey: "asset_types",
    taxonomyPath: "asset_type",
    llmPath: "asset-types",
    rootId: "RCIwc6WJi6IT7xePURxsi4T",
    aliases: ["asset_types", "asset_type", "asset-types", "Asset Type"],
  },
  {
    id: "communication_modality",
    label: "Communication Modality",
    countKey: "communication_modalities",
    taxonomyPath: "communication_modality",
    llmPath: "communication-modalities",
    rootId: "R8qItBwG2pRMFhUq1HQEMnb",
    aliases: [
      "communication_modalities",
      "communication_modality",
      "communication-modalities",
      "Communication Modality",
    ],
  },
  {
    id: "currency",
    label: "Currency",
    countKey: "currencies",
    taxonomyPath: "currency",
    llmPath: "currencies",
    rootId: "R767niCLQVC5zIcO5WDQMSl",
    aliases: ["currencies", "currency", "Currency"],
  },
  {
    id: "data_format",
    label: "Data Format",
    countKey: "data_formats",
    taxonomyPath: "data_format",
    llmPath: "data-formats",
    rootId: "R79aItNTJQwHgR002wuX3iC",
    aliases: ["data_formats", "data_format", "data-formats", "Data Format"],
  },
  {
    id: "document_artifact",
    label: "Document / Artifact",
    countKey: "document_artifacts",
    taxonomyPath: "document_artifact",
    llmPath: "document-artifacts",
    rootId: "RDt4vQCYDfY0R9fZ5FNnTbj",
    aliases: [
      "document_artifacts",
      "document_artifact",
      "document-artifacts",
      "Document / Artifact",
    ],
  },
  {
    id: "engagement_terms",
    label: "Engagement Attributes",
    countKey: "engagement_terms",
    taxonomyPath: "engagement_terms",
    llmPath: "engagement-terms",
    rootId: "R9kmGZf5FSmFdouXWQ1Nndm",
    aliases: [
      "engagement_terms",
      "engagement-terms",
      "Engagement Attributes",
      "Engagement Terms",
    ],
  },
  {
    id: "event",
    label: "Event",
    countKey: "events",
    taxonomyPath: "event",
    llmPath: "events",
    rootId: "R73hoH1RXYjBTYiGfolpsAF",
    aliases: ["events", "event", "Event"],
  },
  {
    id: "financial_concepts",
    label: "Financial Concepts and Metrics",
    countKey: null,
    taxonomyPath: null,
    llmPath: null,
    rootId: "RhBgnef56iLBXYfPqWQE41",
    aliases: ["financial_concepts", "Financial Concepts and Metrics"],
  },
  {
    id: "forums_venues",
    label: "Forums and Venues",
    countKey: "forum_venues",
    taxonomyPath: "forums_venues",
    llmPath: null,
    rootId: "RBjHwNNG2ASVmasLFU42otk",
    aliases: ["forum_venues", "forums_venues", "Forums and Venues"],
  },
  {
    id: "governmental_body",
    label: "Governmental Body",
    countKey: "governmental_bodies",
    taxonomyPath: "governmental_body",
    llmPath: "governmental-bodies",
    rootId: "RBQGborh1CfXanGZipDL0Qo",
    aliases: [
      "governmental_bodies",
      "governmental_body",
      "governmental-bodies",
      "Governmental Body",
    ],
  },
  {
    id: "industry",
    label: "Industry and Market",
    countKey: "industries",
    taxonomyPath: "industry",
    llmPath: "industries",
    rootId: "R8f4qGdjxuiQary8OBpq8W9",
    aliases: ["industries", "industry", "Industry and Market"],
  },
  {
    id: "language",
    label: "Language",
    countKey: "languages",
    taxonomyPath: "language",
    llmPath: null,
    rootId: "RDOvAHsvY8TKJ1O1orXPM9o",
    aliases: ["languages", "language", "Language"],
  },
  {
    id: "legal_authorities",
    label: "Legal Authorities",
    countKey: "legal_authorities",
    taxonomyPath: "legal_authorities",
    llmPath: "legal-authorities",
    rootId: "RC1CZydjfH8oiM4W3rCkma3",
    aliases: ["legal_authorities", "legal-authorities", "Legal Authorities"],
  },
  {
    id: "legal_entity",
    label: "Legal Entity",
    countKey: "legal_entities",
    taxonomyPath: "legal_entity",
    llmPath: null,
    rootId: "R7L5eLIzH0CpOUE74uJvSjL",
    aliases: ["legal_entities", "legal_entity", "Legal Entity"],
  },
  {
    id: "legal_use_cases",
    label: "Legal Use Cases",
    countKey: null,
    taxonomyPath: null,
    llmPath: null,
    rootId: "R9B8sRCK209t5Y8LlU4f62a",
    aliases: ["legal_use_cases", "Legal Use Cases"],
  },
  {
    id: "location",
    label: "Location",
    countKey: "locations",
    taxonomyPath: "location",
    llmPath: "locations",
    rootId: "R9aSzp9cEiBCzObnP92jYFX",
    aliases: ["locations", "location", "Location"],
  },
  {
    id: "matter_narrative",
    label: "Matter Narrative",
    countKey: "matter_narratives",
    taxonomyPath: "matter_narrative",
    llmPath: "matter-narratives",
    rootId: "R7ReDY2v13rer1U8AyOj55L",
    aliases: ["matter_narratives", "matter_narrative", "matter-narratives", "Matter Narrative"],
  },
  {
    id: "matter_narrative_format",
    label: "Matter Narrative Format",
    countKey: "matter_narrative_formats",
    taxonomyPath: "matter_narrative_format",
    llmPath: "matter-narrative-formats",
    rootId: null,
    aliases: [
      "matter_narrative_formats",
      "matter_narrative_format",
      "matter-narrative-formats",
      "Matter Narrative Format",
    ],
  },
  {
    id: "objectives",
    label: "Objectives",
    countKey: "objectives",
    taxonomyPath: "objectives",
    llmPath: "objectives",
    rootId: "RlNFgB3TQfMzV26V4V7u4E",
    aliases: ["objectives", "Objectives"],
  },
  {
    id: "service",
    label: "Service",
    countKey: "services",
    taxonomyPath: "service",
    llmPath: null,
    rootId: "RDK1QEdQg1T8B5HQqMK2pZN",
    aliases: ["services", "service", "Service"],
  },
  {
    id: "standards_compatibility",
    label: "Standards Compatibility",
    countKey: "standards_compatibilities",
    taxonomyPath: "standards_compatibility",
    llmPath: "standards-compatibilities",
    rootId: "RB4cFSLB4xvycDlKv73dOg6",
    aliases: [
      "standards_compatibilities",
      "standards_compatibility",
      "standards-compatibilities",
      "Standards Compatibility",
    ],
  },
  {
    id: "status",
    label: "Status",
    countKey: "statuses",
    taxonomyPath: "status",
    llmPath: "statuses",
    rootId: "Rx69EnEj3H3TpcgTfUSoYx",
    aliases: ["statuses", "status", "Status"],
  },
  {
    id: "system_identifiers",
    label: "System Identifiers",
    countKey: "system_identifiers",
    taxonomyPath: "system_identifiers",
    llmPath: "system-identifiers",
    rootId: "R8EoZh39tWmXCkmP2Xzjl6E",
    aliases: ["system_identifiers", "system-identifiers", "System Identifiers"],
  },
];

const ALIAS_INDEX = new Map<string, FolioBranchDefinition>();
for (const branch of FOLIO_BRANCH_DEFINITIONS) {
  ALIAS_INDEX.set(branch.id.toLowerCase(), branch);
  for (const alias of branch.aliases) {
    ALIAS_INDEX.set(alias.toLowerCase(), branch);
  }
}

export function resolveBranch(branch: string): FolioBranchDefinition | undefined {
  return ALIAS_INDEX.get(branch.trim().toLowerCase());
}

export function branchToFolioBranch(
  definition: FolioBranchDefinition,
  counts: Record<string, number> = {},
  iriBase?: string,
): FolioBranch {
  const rawCount = definition.countKey ? counts[definition.countKey] : undefined;
  const count = typeof rawCount === "number" ? rawCount : null;
  return {
    id: definition.id,
    label: definition.label,
    count,
    iri: definition.rootId ? toFolioIri(definition.rootId, iriBase) : null,
    taxonomyPath: definition.taxonomyPath,
    llmPath: definition.llmPath,
    aliases: definition.aliases,
  };
}
