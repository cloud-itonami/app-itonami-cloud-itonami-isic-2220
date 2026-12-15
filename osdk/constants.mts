export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-2220" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-222-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamiinjectionmolding" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic2220" as const;
export const ONTOLOGY_DISPLAY_NAME = "ITonami Injection Molding Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 2220 plastics-product manufacturing covering molding-run-batch intake, material-spec evidence verification, end-of-line defect screening, robot clamp-force verification, and Ma" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-injection-molding-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MoldingRunBatch": "entityId",
  "MaterialSpecEvidence": "entityId",
  "DefectScreeningRecord": "entityId",
  "ClampForceVerification": "entityId",
  "MaterialCertificate": "entityId",
  "ProductionPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-molding-run-batch": {
    "objectType": "MoldingRunBatch",
    "primaryKey": "entityId"
  },
  "verify-material-spec-evidence": {
    "objectType": "MaterialSpecEvidence",
    "primaryKey": "entityId"
  },
  "record-end-of-line-defect": {
    "objectType": "DefectScreeningRecord",
    "primaryKey": "entityId"
  },
  "execute-clamp-force-verification": {
    "objectType": "ClampForceVerification",
    "primaryKey": "entityId"
  },
  "issue-material-certificate": {
    "objectType": "MaterialCertificate",
    "primaryKey": "entityId"
  },
  "advance-production-phase": {
    "objectType": "ProductionPhase",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
