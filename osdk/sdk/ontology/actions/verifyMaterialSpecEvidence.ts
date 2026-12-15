import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyMaterialSpecEvidence {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    evidenceId: {
      displayName: 'EvidenceId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    meltFlowIndex: {
      displayName: 'MeltFlowIndex';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    resinDensityDeviation: {
      displayName: 'ResinDensityDeviation';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    specDocumentRef: {
      displayName: 'SpecDocumentRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Marks a material-spec evidence checklist item as verified or failed based on resin lot testing results.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly meltFlowIndex?: ActionParam.PrimitiveType<'double'> | null;

    readonly resinDensityDeviation?: ActionParam.PrimitiveType<'double'> | null;

    readonly specDocumentRef: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a material-spec evidence checklist item as verified or failed based on resin lot testing results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyMaterialSpecEvidence.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyMaterialSpecEvidence.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a material-spec evidence checklist item as verified or failed based on resin lot testing results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"double">} [meltFlowIndex]
 * @param {ActionParam.PrimitiveType<"double">} [resinDensityDeviation]
 * @param {ActionParam.PrimitiveType<"string">} specDocumentRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verificationTimestamp
 */
export interface verifyMaterialSpecEvidence extends ActionDefinition<verifyMaterialSpecEvidence.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyMaterialSpecEvidence';
    description: 'Marks a material-spec evidence checklist item as verified or failed based on resin lot testing results.';
    displayName: 'Verify Material Spec Evidence';
    modifiedEntities: {
      MaterialSpecEvidence: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyMaterialSpecEvidence.ParamsDefinition;
    rid: 'ri.action.verify-material-spec-evidence';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-material-spec-evidence';

    signatures: verifyMaterialSpecEvidence.Signatures;
  };
  apiName: 'verifyMaterialSpecEvidence';
  type: 'action';
  unsanitizedApiName: 'verify-material-spec-evidence';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyMaterialSpecEvidence: verifyMaterialSpecEvidence = {
  apiName: 'verifyMaterialSpecEvidence',
  type: 'action',
  unsanitizedApiName: 'verify-material-spec-evidence',
  osdkMetadata: $osdkMetadata,
};
