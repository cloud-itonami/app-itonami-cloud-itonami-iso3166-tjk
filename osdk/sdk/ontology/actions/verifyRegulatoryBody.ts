import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRegulatoryBody {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jurisdictionScope: {
      displayName: 'JurisdictionScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerifiedAt: {
      displayName: 'LastVerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    officialNameEn: {
      displayName: 'OfficialNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    officialNameTj: {
      displayName: 'OfficialNameTj';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    parentGovernmentLevel: {
      displayName: 'ParentGovernmentLevel';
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
  };

  /**
   * Re-verify the existence, mandate, and current status of a Tajik regulatory body against independent sources, updating lastVerifiedAt and isActive.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jurisdictionScope: ActionParam.PrimitiveType<'string'>;

    readonly lastVerifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly officialNameEn: ActionParam.PrimitiveType<'string'>;

    readonly officialNameTj: ActionParam.PrimitiveType<'string'>;

    readonly parentGovernmentLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verify the existence, mandate, and current status of a Tajik regulatory body against independent sources, updating lastVerifiedAt and isActive.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRegulatoryBody.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRegulatoryBody.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verify the existence, mandate, and current status of a Tajik regulatory body against independent sources, updating lastVerifiedAt and isActive.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerifiedAt]
 * @param {ActionParam.PrimitiveType<"string">} officialNameEn
 * @param {ActionParam.PrimitiveType<"string">} officialNameTj
 * @param {ActionParam.PrimitiveType<"string">} [parentGovernmentLevel]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyRegulatoryBody extends ActionDefinition<verifyRegulatoryBody.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRegulatoryBody';
    description: 'Re-verify the existence, mandate, and current status of a Tajik regulatory body against independent sources, updating lastVerifiedAt and isActive.';
    displayName: 'Verify Regulatory Body';
    modifiedEntities: {
      RegulatoryBody: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRegulatoryBody.ParamsDefinition;
    rid: 'ri.action.verify-regulatory-body';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-regulatory-body';

    signatures: verifyRegulatoryBody.Signatures;
  };
  apiName: 'verifyRegulatoryBody';
  type: 'action';
  unsanitizedApiName: 'verify-regulatory-body';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRegulatoryBody: verifyRegulatoryBody = {
  apiName: 'verifyRegulatoryBody',
  type: 'action',
  unsanitizedApiName: 'verify-regulatory-body',
  osdkMetadata: $osdkMetadata,
};
