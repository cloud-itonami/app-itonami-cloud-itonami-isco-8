import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-8 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objOperatorProfile = defineObject({
  apiName: "OperatorProfile",
  displayName: "Operator Profile",
  pluralDisplayName: "Operator Profiles",
  description: "A registered plant or machine operator within ISCO-08 major group 8, carrying qualification state and assigned work history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    iscoSubgroup: str(),
    qualificationState: str(),
    registrationTimestamp: ts(),
    activeDuty: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkOrder = defineObject({
  apiName: "WorkOrder",
  displayName: "Work Order",
  pluralDisplayName: "Work Orders",
  description: "An append-only record of a specific work task assigned to an operator, including inspection and correction history.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderCode: str(),
    taskDescription: str(),
    hazardLevel: int(),
    createdTimestamp: ts(),
    completed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMachineAsset = defineObject({
  apiName: "MachineAsset",
  displayName: "Machine Asset",
  pluralDisplayName: "Machine Assets",
  description: "A stationary or mobile plant/machine asset tracked within the ISCO-08 scope, with operational status and maintenance records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assetTag: str(),
    machineType: str(),
    operationalStatus: str(),
    lastInspection: ts(),
    runtimeHours: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyAdjudication = defineObject({
  apiName: "SafetyAdjudication",
  displayName: "Safety Adjudication",
  pluralDisplayName: "Safety Adjudications",
  description: "A human-made decision record for dangerous-work authorization; robots and automation assist but never instruct dangerous work.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    adjudicatorId: str(),
    decision: str(),
    rationale: str(),
    adjudicationTimestamp: ts(),
    automationAssistUsed: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objQualificationRecord = defineObject({
  apiName: "QualificationRecord",
  displayName: "Qualification Record",
  pluralDisplayName: "Qualification Records",
  description: "An append-only record tracking an operator's qualification state transitions across the four permitted states.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    previousState: str(),
    currentState: str(),
    transitionTimestamp: ts(),
    evidenceUrl: str(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInspectionLog = defineObject({
  apiName: "InspectionLog",
  displayName: "Inspection Log",
  pluralDisplayName: "Inspection Logs",
  description: "An append-only inspection entry for a machine asset or work order, never deleted, supporting audit and compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectorId: str(),
    findings: str(),
    severity: int(),
    loggedTimestamp: ts(),
    correctiveActionRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorWorkOrders = defineLink({
  apiName: "operatorWorkOrders",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "workOrders",
      displayName: "workOrders",
      pluralDisplayName: "workOrders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkOrder,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkOrderMachineAssets = defineLink({
  apiName: "workOrderMachineAssets",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "machineAssets",
      displayName: "machineAssets",
      pluralDisplayName: "machineAssets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMachineAsset,
    metadata: {
      apiName: "workOrder",
      displayName: "workOrder",
      pluralDisplayName: "workOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkWorkOrderSafetyAdjudications = defineLink({
  apiName: "workOrderSafetyAdjudications",
  one: {
    object: objWorkOrder,
    metadata: {
      apiName: "safetyAdjudications",
      displayName: "safetyAdjudications",
      pluralDisplayName: "safetyAdjudications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyAdjudication,
    metadata: {
      apiName: "workOrder",
      displayName: "workOrder",
      pluralDisplayName: "workOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperatorQualificationRecords = defineLink({
  apiName: "operatorQualificationRecords",
  one: {
    object: objOperatorProfile,
    metadata: {
      apiName: "qualificationRecords",
      displayName: "qualificationRecords",
      pluralDisplayName: "qualificationRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objQualificationRecord,
    metadata: {
      apiName: "operator",
      displayName: "operator",
      pluralDisplayName: "operator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMachineAssetInspectionLogs = defineLink({
  apiName: "machineAssetInspectionLogs",
  one: {
    object: objMachineAsset,
    metadata: {
      apiName: "inspectionLogs",
      displayName: "inspectionLogs",
      pluralDisplayName: "inspectionLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInspectionLog,
    metadata: {
      apiName: "machineAsset",
      displayName: "machineAsset",
      pluralDisplayName: "machineAsset",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterOperatorProfile = defineCreateObjectAction({
  objectType: objOperatorProfile,
  apiName: "register-operator-profile",
  displayName: "Register Operator Profile",
  description: "Creates a new operator profile with initial qualification state set to 'unverified' and activeDuty set to false.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorName: reqStr(),
    iscoSubgroup: reqStr(),
    qualificationState: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransitionQualificationState = defineCreateObjectAction({
  objectType: objQualificationRecord,
  apiName: "transition-qualification-state",
  displayName: "Transition Qualification State",
  description: "Appends a new qualification state transition record; never deletes prior records (append-only). Valid transitions: unverified→applying, applying→valid, applying→not-required, valid",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    previousState: reqStr(),
    currentState: reqStr(),
    transitionTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdjudicateSafetyDecision = defineCreateObjectAction({
  objectType: objSafetyAdjudication,
  apiName: "adjudicate-safety-decision",
  displayName: "Adjudicate Safety Decision",
  description: "Records a human adjudication for a dangerous-work authorization. Automation may assist but the decision field must be set by a human adjudicator.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    adjudicatorId: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogMachineInspection = defineCreateObjectAction({
  objectType: objInspectionLog,
  apiName: "log-machine-inspection",
  displayName: "Log Machine Inspection",
  description: "Appends an inspection log entry for a machine asset. Entries are append-only and never deleted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectorId: reqStr(),
    findings: reqStr(),
    severity: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteWorkOrder = defineCreateObjectAction({
  objectType: objWorkOrder,
  apiName: "complete-work-order",
  displayName: "Complete Work Order",
  description: "Marks a work order as completed. Requires that any associated SafetyAdjudication has a decision of 'approved' if hazardLevel is 3 or above.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderCode: reqStr(),
    taskDescription: reqStr(),
    hazardLevel: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
