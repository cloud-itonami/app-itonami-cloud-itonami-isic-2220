import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEndOfLineDefect {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectSeverity: {
      displayName: 'DefectSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    defectType: {
      displayName: 'DefectType';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isPartRejected: {
      displayName: 'IsPartRejected';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningId: {
      displayName: 'ScreeningId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    screeningStationId: {
      displayName: 'ScreeningStationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Logs a short-shot, flash, or warpage defect detected during end-of-line quality screening.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectSeverity: ActionParam.PrimitiveType<'string'>;

    readonly defectType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPartRejected?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningId: ActionParam.PrimitiveType<'string'>;

    readonly screeningStationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly screeningTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs a short-shot, flash, or warpage defect detected during end-of-line quality screening.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEndOfLineDefect.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEndOfLineDefect.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs a short-shot, flash, or warpage defect detected during end-of-line quality screening.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} defectSeverity
 * @param {ActionParam.PrimitiveType<"string">} defectType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPartRejected]
 * @param {ActionParam.PrimitiveType<"string">} screeningId
 * @param {ActionParam.PrimitiveType<"string">} [screeningStationId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [screeningTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEndOfLineDefect extends ActionDefinition<recordEndOfLineDefect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEndOfLineDefect';
    description: 'Logs a short-shot, flash, or warpage defect detected during end-of-line quality screening.';
    displayName: 'Record End-of-Line Defect';
    modifiedEntities: {
      DefectScreeningRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEndOfLineDefect.ParamsDefinition;
    rid: 'ri.action.record-end-of-line-defect';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-end-of-line-defect';

    signatures: recordEndOfLineDefect.Signatures;
  };
  apiName: 'recordEndOfLineDefect';
  type: 'action';
  unsanitizedApiName: 'record-end-of-line-defect';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEndOfLineDefect: recordEndOfLineDefect = {
  apiName: 'recordEndOfLineDefect',
  type: 'action',
  unsanitizedApiName: 'record-end-of-line-defect',
  osdkMetadata: $osdkMetadata,
};
