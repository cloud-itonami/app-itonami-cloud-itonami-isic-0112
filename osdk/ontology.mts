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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0112 under ADR-2608130100 and ADR-0093.",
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

export const objPaddyField = defineObject({
  apiName: "PaddyField",
  displayName: "Paddy Field",
  pluralDisplayName: "Paddy Fields",
  description: "A rice-paddy field record tracking variety, area, and current operational phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fieldName: str(),
    areaHectares: dbl(),
    riceVariety: str(),
    currentPhase: str(),
    soilType: str(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperationSchedule = defineObject({
  apiName: "OperationSchedule",
  displayName: "Operation Schedule",
  pluralDisplayName: "Operation Schedules",
  description: "A scheduled paddy-field operation (planting, flooding/drainage water management, harvest) with timing and resource requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    scheduledStart: ts(),
    scheduledEnd: ts(),
    status: str(),
    priority: int(),
    requiresApproval: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWaterLevelLog = defineObject({
  apiName: "WaterLevelLog",
  displayName: "Water Level Log",
  pluralDisplayName: "Water Level Logs",
  description: "An append-only record of water-level measurements and irrigation events for a paddy field.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    measuredDepthCm: dbl(),
    measurementTime: ts(),
    source: str(),
    irrigationEvent: bool(),
    targetDepthCm: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement",
  pluralDisplayName: "Supply Procurements",
  description: "A procurement record for inputs such as seed, fertilizer, or equipment needed for paddy operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    procurementDate: ts(),
    approved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable append-only record of a decision fact (commit, hold, approval-rejected) in the governor decision pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionType: str(),
    decisionTimestamp: ts(),
    actorId: str(),
    reasoning: str(),
    ledgerIndex: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objYieldRecord = defineObject({
  apiName: "YieldRecord",
  displayName: "Yield Record",
  pluralDisplayName: "Yield Records",
  description: "A record of rice yield output from a paddy field for a given harvest cycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    yieldWeightKg: dbl(),
    harvestDate: ts(),
    riceQualityGrade: str(),
    harvestAreaHectares: dbl(),
    notes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFieldHasOperation = defineLink({
  apiName: "fieldHasOperation",
  one: {
    object: objPaddyField,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperationSchedule,
    metadata: {
      apiName: "field",
      displayName: "field",
      pluralDisplayName: "field",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldHasWaterLog = defineLink({
  apiName: "fieldHasWaterLog",
  one: {
    object: objPaddyField,
    metadata: {
      apiName: "waterLogs",
      displayName: "waterLogs",
      pluralDisplayName: "waterLogs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWaterLevelLog,
    metadata: {
      apiName: "field",
      displayName: "field",
      pluralDisplayName: "field",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationRequiresProcurement = defineLink({
  apiName: "operationRequiresProcurement",
  one: {
    object: objOperationSchedule,
    metadata: {
      apiName: "procurements",
      displayName: "procurements",
      pluralDisplayName: "procurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFieldProducedYield = defineLink({
  apiName: "fieldProducedYield",
  one: {
    object: objPaddyField,
    metadata: {
      apiName: "yieldRecords",
      displayName: "yieldRecords",
      pluralDisplayName: "yieldRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objYieldRecord,
    metadata: {
      apiName: "field",
      displayName: "field",
      pluralDisplayName: "field",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperationLedgerEntry = defineLink({
  apiName: "operationLedgerEntry",
  one: {
    object: objOperationSchedule,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "operation",
      displayName: "operation",
      pluralDisplayName: "operation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionSchedulePlantingOperation = defineCreateObjectAction({
  objectType: objOperationSchedule,
  apiName: "schedule-planting-operation",
  displayName: "Schedule Planting Operation",
  description: "Creates a new planting operation schedule for a paddy field, routing through the governor pipeline for approval if required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordWaterLevel = defineCreateObjectAction({
  objectType: objWaterLevelLog,
  apiName: "record-water-level",
  displayName: "Record Water Level",
  description: "Appends a new water-level measurement entry to the log for a paddy field, triggering irrigation advisories if depth deviates from target.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    measuredDepthCm: reqDbl(),
    measurementTime: reqTs(),
    source: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveOperation = defineCreateObjectAction({
  objectType: objOperationSchedule,
  apiName: "approve-operation",
  displayName: "Approve Operation",
  description: "Approves a held operation that was escalated by the governor, transitioning its status from held to in-progress.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateProcurement = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "initiate-procurement",
  displayName: "Initiate Procurement",
  description: "Creates a new supply procurement record linked to an operation, pending governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogHarvestYield = defineCreateObjectAction({
  objectType: objYieldRecord,
  apiName: "log-harvest-yield",
  displayName: "Log Harvest Yield",
  description: "Records the yield output from a completed harvest operation on a paddy field.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    yieldWeightKg: reqDbl(),
    harvestDate: reqTs(),
    riceQualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHoldOperation = defineCreateObjectAction({
  objectType: objOperationSchedule,
  apiName: "hold-operation",
  displayName: "Hold Operation",
  description: "Places an operation on hold pending further review, appending a hold decision to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    scheduledStart: reqTs(),
    scheduledEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
