import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logHarvestYield {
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
    harvestAreaHectares: {
      displayName: 'HarvestAreaHectares';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    notes: {
      displayName: 'Notes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    riceQualityGrade: {
      displayName: 'RiceQualityGrade';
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
    yieldWeightKg: {
      displayName: 'YieldWeightKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Records the yield output from a completed harvest operation on a paddy field.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestAreaHectares?: ActionParam.PrimitiveType<'double'> | null;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly notes?: ActionParam.PrimitiveType<'string'> | null;

    readonly riceQualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly yieldWeightKg: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records the yield output from a completed harvest operation on a paddy field.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logHarvestYield.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logHarvestYield.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records the yield output from a completed harvest operation on a paddy field.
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
 * @param {ActionParam.PrimitiveType<"double">} [harvestAreaHectares]
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"string">} [notes]
 * @param {ActionParam.PrimitiveType<"string">} riceQualityGrade
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} yieldWeightKg
 */
export interface logHarvestYield extends ActionDefinition<logHarvestYield.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logHarvestYield';
    description: 'Records the yield output from a completed harvest operation on a paddy field.';
    displayName: 'Log Harvest Yield';
    modifiedEntities: {
      YieldRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logHarvestYield.ParamsDefinition;
    rid: 'ri.action.log-harvest-yield';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-harvest-yield';

    signatures: logHarvestYield.Signatures;
  };
  apiName: 'logHarvestYield';
  type: 'action';
  unsanitizedApiName: 'log-harvest-yield';
  osdkMetadata: typeof $osdkMetadata;
}

export const logHarvestYield: logHarvestYield = {
  apiName: 'logHarvestYield',
  type: 'action',
  unsanitizedApiName: 'log-harvest-yield',
  osdkMetadata: $osdkMetadata,
};
