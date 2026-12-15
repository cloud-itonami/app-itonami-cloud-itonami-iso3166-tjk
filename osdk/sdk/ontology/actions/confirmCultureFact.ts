import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace confirmCultureFact {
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
    factKey: {
      displayName: 'FactKey';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factValueEn: {
      displayName: 'FactValueEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factValueTj: {
      displayName: 'FactValueTj';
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
    isConfirmed: {
      displayName: 'IsConfirmed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sourceConfidence: {
      displayName: 'SourceConfidence';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    verifiedAt: {
      displayName: 'VerifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
  };

  /**
   * Mark a culture fact as confirmed after corroboration across multiple independent sources, updating isConfirmed and sourceConfidence.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factKey: ActionParam.PrimitiveType<'string'>;

    readonly factValueEn: ActionParam.PrimitiveType<'string'>;

    readonly factValueTj: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isConfirmed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sourceConfidence?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a culture fact as confirmed after corroboration across multiple independent sources, updating isConfirmed and sourceConfidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: confirmCultureFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<confirmCultureFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a culture fact as confirmed after corroboration across multiple independent sources, updating isConfirmed and sourceConfidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factKey
 * @param {ActionParam.PrimitiveType<"string">} factValueEn
 * @param {ActionParam.PrimitiveType<"string">} factValueTj
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isConfirmed]
 * @param {ActionParam.PrimitiveType<"double">} [sourceConfidence]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [verifiedAt]
 */
export interface confirmCultureFact extends ActionDefinition<confirmCultureFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'confirmCultureFact';
    description: 'Mark a culture fact as confirmed after corroboration across multiple independent sources, updating isConfirmed and sourceConfidence.';
    displayName: 'Confirm Culture Fact';
    modifiedEntities: {
      CultureFact: {
        created: true;
        modified: false;
      };
    };
    parameters: confirmCultureFact.ParamsDefinition;
    rid: 'ri.action.confirm-culture-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'confirm-culture-fact';

    signatures: confirmCultureFact.Signatures;
  };
  apiName: 'confirmCultureFact';
  type: 'action';
  unsanitizedApiName: 'confirm-culture-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const confirmCultureFact: confirmCultureFact = {
  apiName: 'confirmCultureFact',
  type: 'action',
  unsanitizedApiName: 'confirm-culture-fact',
  osdkMetadata: $osdkMetadata,
};
