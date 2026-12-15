export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0112" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-011-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ricepaddyoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0112" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rice-Paddy Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for governing rice-paddy field management, planting/harvest scheduling, water-level logging, and supply procurement under a governor-gated actor with append-only audit ledger." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rice-paddy-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PaddyField": "entityId",
  "OperationSchedule": "entityId",
  "WaterLevelLog": "entityId",
  "SupplyProcurement": "entityId",
  "AuditLedgerEntry": "entityId",
  "YieldRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "schedule-planting-operation": {
    "objectType": "OperationSchedule",
    "primaryKey": "entityId"
  },
  "record-water-level": {
    "objectType": "WaterLevelLog",
    "primaryKey": "entityId"
  },
  "approve-operation": {
    "objectType": "OperationSchedule",
    "primaryKey": "entityId"
  },
  "initiate-procurement": {
    "objectType": "SupplyProcurement",
    "primaryKey": "entityId"
  },
  "log-harvest-yield": {
    "objectType": "YieldRecord",
    "primaryKey": "entityId"
  },
  "hold-operation": {
    "objectType": "OperationSchedule",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
