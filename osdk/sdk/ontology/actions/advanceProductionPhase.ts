import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceProductionPhase {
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
    isPhaseActive: {
      displayName: 'IsPhaseActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phaseEndTimestamp: {
      displayName: 'PhaseEndTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    phaseName: {
      displayName: 'PhaseName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseOrder: {
      displayName: 'PhaseOrder';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    phaseStartTimestamp: {
      displayName: 'PhaseStartTimestamp';
      multiplicity: false;
      nullable: false;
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
   * Transitions the molding run batch to the next production phase in the lifecycle.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPhaseActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phaseEndTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly phaseName: ActionParam.PrimitiveType<'string'>;

    readonly phaseOrder: ActionParam.PrimitiveType<'integer'>;

    readonly phaseStartTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions the molding run batch to the next production phase in the lifecycle.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceProductionPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceProductionPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions the molding run batch to the next production phase in the lifecycle.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPhaseActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [phaseEndTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} phaseName
 * @param {ActionParam.PrimitiveType<"integer">} phaseOrder
 * @param {ActionParam.PrimitiveType<"timestamp">} phaseStartTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceProductionPhase extends ActionDefinition<advanceProductionPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceProductionPhase';
    description: 'Transitions the molding run batch to the next production phase in the lifecycle.';
    displayName: 'Advance Production Phase';
    modifiedEntities: {
      ProductionPhase: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceProductionPhase.ParamsDefinition;
    rid: 'ri.action.advance-production-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-production-phase';

    signatures: advanceProductionPhase.Signatures;
  };
  apiName: 'advanceProductionPhase';
  type: 'action';
  unsanitizedApiName: 'advance-production-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceProductionPhase: advanceProductionPhase = {
  apiName: 'advanceProductionPhase',
  type: 'action',
  unsanitizedApiName: 'advance-production-phase',
  osdkMetadata: $osdkMetadata,
};
