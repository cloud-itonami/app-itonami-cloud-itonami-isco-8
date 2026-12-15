import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace adjudicateSafetyDecision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    adjudicationTimestamp: {
      displayName: 'AdjudicationTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    adjudicatorId: {
      displayName: 'AdjudicatorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    automationAssistUsed: {
      displayName: 'AutomationAssistUsed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    decision: {
      displayName: 'Decision';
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
    rationale: {
      displayName: 'Rationale';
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
  };

  /**
   * Records a human adjudication for a dangerous-work authorization. Automation may assist but the decision field must be set by a human adjudicator.
   */
  export interface Params {
    readonly adjudicationTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly adjudicatorId: ActionParam.PrimitiveType<'string'>;

    readonly automationAssistUsed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly decision: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly rationale: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a human adjudication for a dangerous-work authorization. Automation may assist but the decision field must be set by a human adjudicator.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: adjudicateSafetyDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<adjudicateSafetyDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a human adjudication for a dangerous-work authorization. Automation may assist but the decision field must be set by a human adjudicator.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [adjudicationTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} adjudicatorId
 * @param {ActionParam.PrimitiveType<"boolean">} [automationAssistUsed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} decision
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} rationale
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface adjudicateSafetyDecision extends ActionDefinition<adjudicateSafetyDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'adjudicateSafetyDecision';
    description: 'Records a human adjudication for a dangerous-work authorization. Automation may assist but the decision field must be set by a human adjudicator.';
    displayName: 'Adjudicate Safety Decision';
    modifiedEntities: {
      SafetyAdjudication: {
        created: true;
        modified: false;
      };
    };
    parameters: adjudicateSafetyDecision.ParamsDefinition;
    rid: 'ri.action.adjudicate-safety-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'adjudicate-safety-decision';

    signatures: adjudicateSafetyDecision.Signatures;
  };
  apiName: 'adjudicateSafetyDecision';
  type: 'action';
  unsanitizedApiName: 'adjudicate-safety-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const adjudicateSafetyDecision: adjudicateSafetyDecision = {
  apiName: 'adjudicateSafetyDecision',
  type: 'action',
  unsanitizedApiName: 'adjudicate-safety-decision',
  osdkMetadata: $osdkMetadata,
};
