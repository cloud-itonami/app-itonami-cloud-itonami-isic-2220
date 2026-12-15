import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-2220 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objMoldingRunBatch = defineObject({
  apiName: "MoldingRunBatch",
  displayName: "Molding Run Batch",
  pluralDisplayName: "Molding Run Batchs",
  description: "A single injection-molding production run batch tracked from intake through quality screening to certificate issuance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchCode: str(),
    productClass: str(),
    intakeTimestamp: ts(),
    plasticResinGrade: str(),
    targetOutputCount: int(),
    actualOutputCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSpecEvidence = defineObject({
  apiName: "MaterialSpecEvidence",
  displayName: "Material Specification Evidence",
  pluralDisplayName: "Material Specification Evidences",
  description: "Per-product-class material-spec evidence checklist item verifying resin conformance before production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    evidenceId: str(),
    specDocumentRef: str(),
    verificationTimestamp: ts(),
    isVerified: bool(),
    resinDensityDeviation: dbl(),
    meltFlowIndex: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDefectScreeningRecord = defineObject({
  apiName: "DefectScreeningRecord",
  displayName: "End-of-Line Defect Screening Record",
  pluralDisplayName: "End-of-Line Defect Screening Records",
  description: "Quality screening record capturing short-shot, flash, or warpage defects detected at end-of-line.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningId: str(),
    defectType: str(),
    defectSeverity: str(),
    screeningTimestamp: ts(),
    isPartRejected: bool(),
    screeningStationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClampForceVerification = defineObject({
  apiName: "ClampForceVerification",
  displayName: "Robot Clamp-Force Verification",
  pluralDisplayName: "Robot Clamp-Force Verifications",
  description: "Robot injection-mold clamping-force verification mission record ensuring mold integrity during production.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    verificationMissionId: str(),
    clampForceSetpoint: dbl(),
    clampForceMeasured: dbl(),
    verificationTimestamp: ts(),
    isForceWithinTolerance: bool(),
    robotArmId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialCertificate = defineObject({
  apiName: "MaterialCertificate",
  displayName: "Material Certificate of Compliance",
  pluralDisplayName: "Material Certificate of Compliances",
  description: "Final Material Certificate of Compliance document issued upon successful completion of a molding run batch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificateId: str(),
    issuanceTimestamp: ts(),
    complianceStatus: str(),
    totalDefectCount: int(),
    isFullyCompliant: bool(),
    certificateExpiryDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProductionPhase = defineObject({
  apiName: "ProductionPhase",
  displayName: "Production Phase",
  pluralDisplayName: "Production Phases",
  description: "A named phase in the molding-run lifecycle governed by the moldworks phase state machine.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    phaseStartTimestamp: ts(),
    phaseEndTimestamp: ts(),
    isPhaseActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBatchContainsEvidence = defineLink({
  apiName: "batchContainsEvidence",
  one: {
    object: objMoldingRunBatch,
    metadata: {
      apiName: "evidenceRecords",
      displayName: "evidenceRecords",
      pluralDisplayName: "evidenceRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSpecEvidence,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchHasScreening = defineLink({
  apiName: "batchHasScreening",
  one: {
    object: objMoldingRunBatch,
    metadata: {
      apiName: "screeningRecords",
      displayName: "screeningRecords",
      pluralDisplayName: "screeningRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDefectScreeningRecord,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchRequiresClampForce = defineLink({
  apiName: "batchRequiresClampForce",
  one: {
    object: objMoldingRunBatch,
    metadata: {
      apiName: "clampForceVerifications",
      displayName: "clampForceVerifications",
      pluralDisplayName: "clampForceVerifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClampForceVerification,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchYieldsCertificate = defineLink({
  apiName: "batchYieldsCertificate",
  one: {
    object: objMoldingRunBatch,
    metadata: {
      apiName: "certificate",
      displayName: "certificate",
      pluralDisplayName: "certificate",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialCertificate,
    metadata: {
      apiName: "sourceBatch",
      displayName: "sourceBatch",
      pluralDisplayName: "sourceBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBatchGoesThroughPhase = defineLink({
  apiName: "batchGoesThroughPhase",
  one: {
    object: objMoldingRunBatch,
    metadata: {
      apiName: "phaseRecords",
      displayName: "phaseRecords",
      pluralDisplayName: "phaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionPhase,
    metadata: {
      apiName: "parentBatch",
      displayName: "parentBatch",
      pluralDisplayName: "parentBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterMoldingRunBatch = defineCreateObjectAction({
  objectType: objMoldingRunBatch,
  apiName: "register-molding-run-batch",
  displayName: "Register Molding Run Batch",
  description: "Creates a new molding run batch record at intake with product class, resin grade, and target output.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchCode: reqStr(),
    productClass: reqStr(),
    intakeTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyMaterialSpecEvidence = defineCreateObjectAction({
  objectType: objMaterialSpecEvidence,
  apiName: "verify-material-spec-evidence",
  displayName: "Verify Material Spec Evidence",
  description: "Marks a material-spec evidence checklist item as verified or failed based on resin lot testing results.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    evidenceId: reqStr(),
    specDocumentRef: reqStr(),
    verificationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEndOfLineDefect = defineCreateObjectAction({
  objectType: objDefectScreeningRecord,
  apiName: "record-end-of-line-defect",
  displayName: "Record End-of-Line Defect",
  description: "Logs a short-shot, flash, or warpage defect detected during end-of-line quality screening.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningId: reqStr(),
    defectType: reqStr(),
    defectSeverity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteClampForceVerification = defineCreateObjectAction({
  objectType: objClampForceVerification,
  apiName: "execute-clamp-force-verification",
  displayName: "Execute Clamp-Force Verification",
  description: "Triggers a robot clamp-force verification mission and records measured vs. setpoint force.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    verificationMissionId: reqStr(),
    clampForceSetpoint: reqDbl(),
    clampForceMeasured: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueMaterialCertificate = defineCreateObjectAction({
  objectType: objMaterialCertificate,
  apiName: "issue-material-certificate",
  displayName: "Issue Material Certificate of Compliance",
  description: "Finalizes and issues a Material Certificate of Compliance for a completed molding run batch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificateId: reqStr(),
    issuanceTimestamp: reqTs(),
    complianceStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceProductionPhase = defineCreateObjectAction({
  objectType: objProductionPhase,
  apiName: "advance-production-phase",
  displayName: "Advance Production Phase",
  description: "Transitions the molding run batch to the next production phase in the lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    phaseStartTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
