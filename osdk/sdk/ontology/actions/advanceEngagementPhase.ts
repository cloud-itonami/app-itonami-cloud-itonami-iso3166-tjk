import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace advanceEngagementPhase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    complianceScore: {
      displayName: 'ComplianceScore';
      multiplicity: false;
      nullable: true;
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
    engagementName: {
      displayName: 'EngagementName';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    registrationStatus: {
      displayName: 'RegistrationStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    singleWindowRef: {
      displayName: 'SingleWindowRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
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
   * Move a market-entry engagement to the next procurement phase, validating phase sequence and mandatory phase requirements.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly complianceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly engagementName: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationStatus: ActionParam.PrimitiveType<'string'>;

    readonly singleWindowRef: ActionParam.PrimitiveType<'string'>;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Move a market-entry engagement to the next procurement phase, validating phase sequence and mandatory phase requirements.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: advanceEngagementPhase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<advanceEngagementPhase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Move a market-entry engagement to the next procurement phase, validating phase sequence and mandatory phase requirements.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"double">} [complianceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} engagementName
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} registrationStatus
 * @param {ActionParam.PrimitiveType<"string">} singleWindowRef
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface advanceEngagementPhase extends ActionDefinition<advanceEngagementPhase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'advanceEngagementPhase';
    description: 'Move a market-entry engagement to the next procurement phase, validating phase sequence and mandatory phase requirements.';
    displayName: 'Advance Engagement Phase';
    modifiedEntities: {
      MarketEntryEngagement: {
        created: true;
        modified: false;
      };
    };
    parameters: advanceEngagementPhase.ParamsDefinition;
    rid: 'ri.action.advance-engagement-phase';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'advance-engagement-phase';

    signatures: advanceEngagementPhase.Signatures;
  };
  apiName: 'advanceEngagementPhase';
  type: 'action';
  unsanitizedApiName: 'advance-engagement-phase';
  osdkMetadata: typeof $osdkMetadata;
}

export const advanceEngagementPhase: advanceEngagementPhase = {
  apiName: 'advanceEngagementPhase',
  type: 'action',
  unsanitizedApiName: 'advance-engagement-phase',
  osdkMetadata: $osdkMetadata,
};
