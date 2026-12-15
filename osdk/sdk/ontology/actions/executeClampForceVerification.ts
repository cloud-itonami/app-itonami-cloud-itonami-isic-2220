import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeClampForceVerification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    clampForceMeasured: {
      displayName: 'ClampForceMeasured';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    clampForceSetpoint: {
      displayName: 'ClampForceSetpoint';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    isForceWithinTolerance: {
      displayName: 'IsForceWithinTolerance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    robotArmId: {
      displayName: 'RobotArmId';
      multiplicity: false;
      nullable: true;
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
    verificationMissionId: {
      displayName: 'VerificationMissionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    verificationTimestamp: {
      displayName: 'VerificationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Triggers a robot clamp-force verification mission and records measured vs. setpoint force.
   */
  export interface Params {
    readonly clampForceMeasured: ActionParam.PrimitiveType<'double'>;

    readonly clampForceSetpoint: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isForceWithinTolerance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly robotArmId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationMissionId: ActionParam.PrimitiveType<'string'>;

    readonly verificationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a robot clamp-force verification mission and records measured vs. setpoint force.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeClampForceVerification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeClampForceVerification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a robot clamp-force verification mission and records measured vs. setpoint force.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} clampForceMeasured
 * @param {ActionParam.PrimitiveType<"double">} clampForceSetpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isForceWithinTolerance]
 * @param {ActionParam.PrimitiveType<"string">} [robotArmId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationMissionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [verificationTimestamp]
 */
export interface executeClampForceVerification extends ActionDefinition<executeClampForceVerification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeClampForceVerification';
    description: 'Triggers a robot clamp-force verification mission and records measured vs. setpoint force.';
    displayName: 'Execute Clamp-Force Verification';
    modifiedEntities: {
      ClampForceVerification: {
        created: true;
        modified: false;
      };
    };
    parameters: executeClampForceVerification.ParamsDefinition;
    rid: 'ri.action.execute-clamp-force-verification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-clamp-force-verification';

    signatures: executeClampForceVerification.Signatures;
  };
  apiName: 'executeClampForceVerification';
  type: 'action';
  unsanitizedApiName: 'execute-clamp-force-verification';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeClampForceVerification: executeClampForceVerification = {
  apiName: 'executeClampForceVerification',
  type: 'action',
  unsanitizedApiName: 'execute-clamp-force-verification',
  osdkMetadata: $osdkMetadata,
};
