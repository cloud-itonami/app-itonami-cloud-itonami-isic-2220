import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueMaterialCertificate {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certificateExpiryDate: {
      displayName: 'CertificateExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    certificateId: {
      displayName: 'CertificateId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    complianceStatus: {
      displayName: 'ComplianceStatus';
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
    isFullyCompliant: {
      displayName: 'IsFullyCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuanceTimestamp: {
      displayName: 'IssuanceTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalDefectCount: {
      displayName: 'TotalDefectCount';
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
   * Finalizes and issues a Material Certificate of Compliance for a completed molding run batch.
   */
  export interface Params {
    readonly certificateExpiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly certificateId: ActionParam.PrimitiveType<'string'>;

    readonly complianceStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFullyCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuanceTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalDefectCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes and issues a Material Certificate of Compliance for a completed molding run batch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueMaterialCertificate.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueMaterialCertificate.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes and issues a Material Certificate of Compliance for a completed molding run batch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [certificateExpiryDate]
 * @param {ActionParam.PrimitiveType<"string">} certificateId
 * @param {ActionParam.PrimitiveType<"string">} complianceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFullyCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} issuanceTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [totalDefectCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueMaterialCertificate extends ActionDefinition<issueMaterialCertificate.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueMaterialCertificate';
    description: 'Finalizes and issues a Material Certificate of Compliance for a completed molding run batch.';
    displayName: 'Issue Material Certificate of Compliance';
    modifiedEntities: {
      MaterialCertificate: {
        created: true;
        modified: false;
      };
    };
    parameters: issueMaterialCertificate.ParamsDefinition;
    rid: 'ri.action.issue-material-certificate';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-material-certificate';

    signatures: issueMaterialCertificate.Signatures;
  };
  apiName: 'issueMaterialCertificate';
  type: 'action';
  unsanitizedApiName: 'issue-material-certificate';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueMaterialCertificate: issueMaterialCertificate = {
  apiName: 'issueMaterialCertificate',
  type: 'action',
  unsanitizedApiName: 'issue-material-certificate',
  osdkMetadata: $osdkMetadata,
};
