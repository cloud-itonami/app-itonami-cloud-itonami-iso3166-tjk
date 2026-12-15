export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-tjk" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.tjkmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Tjk" as const;
export const ONTOLOGY_DISPLAY_NAME = "Tajikistan Market-Entry & Procurement Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISO 3166 TJK public-sector market-entry, procurement compliance, and institutional registry tracking across Tajikistan's administrative and regulatory landscape." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tjk-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RegulatoryBody": "entityId",
  "ProcurementPhase": "entityId",
  "MarketEntryEngagement": "entityId",
  "GovernorCheck": "entityId",
  "CultureFact": "entityId",
  "RegistryEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "verify-regulatory-body": {
    "objectType": "RegulatoryBody",
    "primaryKey": "entityId"
  },
  "run-governor-check": {
    "objectType": "GovernorCheck",
    "primaryKey": "entityId"
  },
  "advance-engagement-phase": {
    "objectType": "MarketEntryEngagement",
    "primaryKey": "entityId"
  },
  "confirm-culture-fact": {
    "objectType": "CultureFact",
    "primaryKey": "entityId"
  },
  "register-registry-entry": {
    "objectType": "RegistryEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
