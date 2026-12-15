export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-8" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-8-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.isco8plantoperators" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco8" as const;
export const ONTOLOGY_DISPLAY_NAME = "ISCO Major 8 — Plant and Machine Operators" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 major group 8 covering stationary plant and machine operators, assemblers, and mobile plant operators with append-only work history, human-adjudicated safety decisions, and four-s" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/isco8-plant-operators-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OperatorProfile": "entityId",
  "WorkOrder": "entityId",
  "MachineAsset": "entityId",
  "SafetyAdjudication": "entityId",
  "QualificationRecord": "entityId",
  "InspectionLog": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-operator-profile": {
    "objectType": "OperatorProfile",
    "primaryKey": "entityId"
  },
  "transition-qualification-state": {
    "objectType": "QualificationRecord",
    "primaryKey": "entityId"
  },
  "adjudicate-safety-decision": {
    "objectType": "SafetyAdjudication",
    "primaryKey": "entityId"
  },
  "log-machine-inspection": {
    "objectType": "InspectionLog",
    "primaryKey": "entityId"
  },
  "complete-work-order": {
    "objectType": "WorkOrder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
