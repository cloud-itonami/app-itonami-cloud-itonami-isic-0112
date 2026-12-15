import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordWaterLevel {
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
    irrigationEvent: {
      displayName: 'IrrigationEvent';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    measuredDepthCm: {
      displayName: 'MeasuredDepthCm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    measurementTime: {
      displayName: 'MeasurementTime';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    source: {
      displayName: 'Source';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetDepthCm: {
      displayName: 'TargetDepthCm';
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
  };

  /**
   * Appends a new water-level measurement entry to the log for a paddy field, triggering irrigation advisories if depth deviates from target.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly irrigationEvent?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly measuredDepthCm: ActionParam.PrimitiveType<'double'>;

    readonly measurementTime: ActionParam.PrimitiveType<'timestamp'>;

    readonly source: ActionParam.PrimitiveType<'string'>;

    readonly targetDepthCm?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends a new water-level measurement entry to the log for a paddy field, triggering irrigation advisories if depth deviates from target.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordWaterLevel.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordWaterLevel.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends a new water-level measurement entry to the log for a paddy field, triggering irrigation advisories if depth deviates from target.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [irrigationEvent]
 * @param {ActionParam.PrimitiveType<"double">} measuredDepthCm
 * @param {ActionParam.PrimitiveType<"timestamp">} measurementTime
 * @param {ActionParam.PrimitiveType<"string">} source
 * @param {ActionParam.PrimitiveType<"double">} [targetDepthCm]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordWaterLevel extends ActionDefinition<recordWaterLevel.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordWaterLevel';
    description: 'Appends a new water-level measurement entry to the log for a paddy field, triggering irrigation advisories if depth deviates from target.';
    displayName: 'Record Water Level';
    modifiedEntities: {
      WaterLevelLog: {
        created: true;
        modified: false;
      };
    };
    parameters: recordWaterLevel.ParamsDefinition;
    rid: 'ri.action.record-water-level';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-water-level';

    signatures: recordWaterLevel.Signatures;
  };
  apiName: 'recordWaterLevel';
  type: 'action';
  unsanitizedApiName: 'record-water-level';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordWaterLevel: recordWaterLevel = {
  apiName: 'recordWaterLevel',
  type: 'action',
  unsanitizedApiName: 'record-water-level',
  osdkMetadata: $osdkMetadata,
};
