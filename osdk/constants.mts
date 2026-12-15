export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7319" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-731-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.handicraftworkshopschedulinglogistics" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7319" as const;
export const ONTOLOGY_DISPLAY_NAME = "Handicraft Workshop Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a governor-gated handicraft workshop scheduling and supply-coordination practice covering crew, task, material, and hazard records under ISCO-08 7319." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/handicraft-workshop-scheduling-logistics-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "WorkshopCrewMember": "entityId",
  "CraftTaskRecord": "entityId",
  "MaterialSupplyItem": "entityId",
  "WorkshopHazardLog": "entityId",
  "GovernorAuditEntry": "entityId",
  "SupplyCoordinationOrder": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "assign-crew-to-task": {
    "objectType": "CraftTaskRecord",
    "primaryKey": "entityId"
  },
  "log-workshop-hazard": {
    "objectType": "WorkshopHazardLog",
    "primaryKey": "entityId"
  },
  "create-supply-order": {
    "objectType": "SupplyCoordinationOrder",
    "primaryKey": "entityId"
  },
  "resolve-hazard-entry": {
    "objectType": "WorkshopHazardLog",
    "primaryKey": "entityId"
  },
  "complete-craft-task": {
    "objectType": "CraftTaskRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
