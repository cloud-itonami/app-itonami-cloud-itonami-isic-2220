import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MaterialSpecEvidence } from './MaterialSpecEvidence.js';
import type { DefectScreeningRecord } from './DefectScreeningRecord.js';
import type { ClampForceVerification } from './ClampForceVerification.js';
import type { MaterialCertificate } from './MaterialCertificate.js';
import type { ProductionPhase } from './ProductionPhase.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MoldingRunBatch {
  export type PropertyKeys =
    | 'actualOutputCount'
    | 'batchCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'intakeTimestamp'
    | 'plasticResinGrade'
    | 'productClass'
    | 'targetOutputCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly certificate: MaterialCertificate.ObjectSet;
    readonly clampForceVerifications: ClampForceVerification.ObjectSet;
    readonly evidenceRecords: MaterialSpecEvidence.ObjectSet;
    readonly phaseRecords: ProductionPhase.ObjectSet;
    readonly screeningRecords: DefectScreeningRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ActualOutputCount'
     */
    readonly actualOutputCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchCode'
     */
    readonly batchCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IntakeTimestamp'
     */
    readonly intakeTimestamp: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PlasticResinGrade'
     */
    readonly plasticResinGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProductClass'
     */
    readonly productClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetOutputCount'
     */
    readonly targetOutputCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MoldingRunBatch, MoldingRunBatch.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MoldingRunBatch.Props = keyof MoldingRunBatch.Props,
  > = $Osdk.Instance<MoldingRunBatch, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MoldingRunBatch.Props = keyof MoldingRunBatch.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MoldingRunBatch extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MoldingRunBatch';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MoldingRunBatch.ObjectSet;
    props: MoldingRunBatch.Props;
    linksType: MoldingRunBatch.Links;
    strictProps: MoldingRunBatch.StrictProps;
    requiredProps: 'entityId';
    apiName: 'MoldingRunBatch';
    description: 'A single injection-molding production run batch tracked from intake through quality screening to certificate issuance.';
    displayName: 'Molding Run Batch';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      certificate: $ObjectMetadata.Link<MaterialCertificate, true>;
      clampForceVerifications: $ObjectMetadata.Link<ClampForceVerification, true>;
      evidenceRecords: $ObjectMetadata.Link<MaterialSpecEvidence, true>;
      phaseRecords: $ObjectMetadata.Link<ProductionPhase, true>;
      screeningRecords: $ObjectMetadata.Link<DefectScreeningRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ActualOutputCount'
       */
      actualOutputCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchCode'
       */
      batchCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IntakeTimestamp'
       */
      intakeTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PlasticResinGrade'
       */
      plasticResinGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProductClass'
       */
      productClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetOutputCount'
       */
      targetOutputCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MoldingRunBatch';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const MoldingRunBatch = {
  type: 'object',
  apiName: 'MoldingRunBatch',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MoldingRunBatch',
  },
} satisfies MoldingRunBatch & { internalDoNotUseMetadata: { rid: string } } as MoldingRunBatch;
