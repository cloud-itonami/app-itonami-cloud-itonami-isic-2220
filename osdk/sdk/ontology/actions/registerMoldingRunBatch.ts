import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMoldingRunBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actualOutputCount: {
      displayName: 'ActualOutputCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    batchCode: {
      displayName: 'BatchCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    plasticResinGrade: {
      displayName: 'PlasticResinGrade';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    productClass: {
      displayName: 'ProductClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetOutputCount: {
      displayName: 'TargetOutputCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
  };

  /**
   * Creates a new molding run batch record at intake with product class, resin grade, and target output.
   */
  export interface Params {
    readonly actualOutputCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly batchCode: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly plasticResinGrade?: ActionParam.PrimitiveType<'string'> | null;

    readonly productClass: ActionParam.PrimitiveType<'string'>;

    readonly targetOutputCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new molding run batch record at intake with product class, resin grade, and target output.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMoldingRunBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMoldingRunBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new molding run batch record at intake with product class, resin grade, and target output.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} [actualOutputCount]
 * @param {ActionParam.PrimitiveType<"string">} batchCode
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} intakeTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [plasticResinGrade]
 * @param {ActionParam.PrimitiveType<"string">} productClass
 * @param {ActionParam.PrimitiveType<"integer">} [targetOutputCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerMoldingRunBatch extends ActionDefinition<registerMoldingRunBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMoldingRunBatch';
    description: 'Creates a new molding run batch record at intake with product class, resin grade, and target output.';
    displayName: 'Register Molding Run Batch';
    modifiedEntities: {
      MoldingRunBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMoldingRunBatch.ParamsDefinition;
    rid: 'ri.action.register-molding-run-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-molding-run-batch';

    signatures: registerMoldingRunBatch.Signatures;
  };
  apiName: 'registerMoldingRunBatch';
  type: 'action';
  unsanitizedApiName: 'register-molding-run-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMoldingRunBatch: registerMoldingRunBatch = {
  apiName: 'registerMoldingRunBatch',
  type: 'action',
  unsanitizedApiName: 'register-molding-run-batch',
  osdkMetadata: $osdkMetadata,
};
