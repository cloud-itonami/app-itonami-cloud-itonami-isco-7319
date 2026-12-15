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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-7319 under ADR-2608130100 and ADR-0093.",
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

export const objWorkshopCrewMember = defineObject({
  apiName: "WorkshopCrewMember",
  displayName: "Workshop Crew Member",
  pluralDisplayName: "Workshop Crew Members",
  description: "An individual worker assigned to a handicraft workshop crew, tracked under the governor-gated actor model.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    roleClassification: str(),
    certificationLevel: int(),
    activeSince: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCraftTaskRecord = defineObject({
  apiName: "CraftTaskRecord",
  displayName: "Craft Task Record",
  pluralDisplayName: "Craft Task Records",
  description: "A discrete handicraft production task scheduled within the workshop, linked to crew assignments and material requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    taskDescription: str(),
    estimatedHours: dbl(),
    priorityTier: int(),
    scheduledStart: ts(),
    isCompleted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaterialSupplyItem = defineObject({
  apiName: "MaterialSupplyItem",
  displayName: "Material Supply Item",
  pluralDisplayName: "Material Supply Items",
  description: "A raw or semi-finished material tracked through the handicraft workshop supply chain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialName: str(),
    quantityOnHand: dbl(),
    unitCost: dbl(),
    lastRestocked: ts(),
    isLowStock: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkshopHazardLog = defineObject({
  apiName: "WorkshopHazardLog",
  displayName: "Workshop Hazard Log",
  pluralDisplayName: "Workshop Hazard Logs",
  description: "A safety hazard event or observation recorded in the handicraft workshop, kept deliberately generic per ISCO-08 7319 scope.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hazardDescription: str(),
    severityLevel: int(),
    reportedAt: ts(),
    isResolved: bool(),
    resolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditEntry = defineObject({
  apiName: "GovernorAuditEntry",
  displayName: "Governor Audit Entry",
  pluralDisplayName: "Governor Audit Entrys",
  description: "An immutable audit ledger entry produced by the craft-coord-governor for governance traceability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionType: str(),
    actorIdentity: str(),
    occurredAt: ts(),
    isApproved: bool(),
    governorVersion: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyCoordinationOrder = defineObject({
  apiName: "SupplyCoordinationOrder",
  displayName: "Supply Coordination Order",
  pluralDisplayName: "Supply Coordination Orders",
  description: "A logistics coordination order managing material procurement and delivery scheduling for the workshop.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    orderReference: str(),
    requestedQuantity: dbl(),
    expectedDelivery: ts(),
    isFulfilled: bool(),
    totalCost: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCrewAssignedToTask = defineLink({
  apiName: "crewAssignedToTask",
  one: {
    object: objWorkshopCrewMember,
    metadata: {
      apiName: "assignedTasks",
      displayName: "assignedTasks",
      pluralDisplayName: "assignedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraftTaskRecord,
    metadata: {
      apiName: "assignedCrewMembers",
      displayName: "assignedCrewMembers",
      pluralDisplayName: "assignedCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskRequiresMaterial = defineLink({
  apiName: "taskRequiresMaterial",
  one: {
    object: objCraftTaskRecord,
    metadata: {
      apiName: "requiredMaterials",
      displayName: "requiredMaterials",
      pluralDisplayName: "requiredMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSupplyItem,
    metadata: {
      apiName: "requiredByTasks",
      displayName: "requiredByTasks",
      pluralDisplayName: "requiredByTasks",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHazardReportedByCrew = defineLink({
  apiName: "hazardReportedByCrew",
  one: {
    object: objWorkshopCrewMember,
    metadata: {
      apiName: "reportedHazards",
      displayName: "reportedHazards",
      pluralDisplayName: "reportedHazards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkshopHazardLog,
    metadata: {
      apiName: "reportingCrewMembers",
      displayName: "reportingCrewMembers",
      pluralDisplayName: "reportingCrewMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOrderFulfillsMaterial = defineLink({
  apiName: "orderFulfillsMaterial",
  one: {
    object: objSupplyCoordinationOrder,
    metadata: {
      apiName: "fulfilledMaterials",
      displayName: "fulfilledMaterials",
      pluralDisplayName: "fulfilledMaterials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaterialSupplyItem,
    metadata: {
      apiName: "fulfillingOrders",
      displayName: "fulfillingOrders",
      pluralDisplayName: "fulfillingOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorAuditsTask = defineLink({
  apiName: "governorAuditsTask",
  one: {
    object: objGovernorAuditEntry,
    metadata: {
      apiName: "auditedTasks",
      displayName: "auditedTasks",
      pluralDisplayName: "auditedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCraftTaskRecord,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionAssignCrewToTask = defineCreateObjectAction({
  objectType: objCraftTaskRecord,
  apiName: "assign-crew-to-task",
  displayName: "Assign Crew to Task",
  description: "Assigns a workshop crew member to a craft task record, updating scheduling and triggering governor approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogWorkshopHazard = defineCreateObjectAction({
  objectType: objWorkshopHazardLog,
  apiName: "log-workshop-hazard",
  displayName: "Log Workshop Hazard",
  description: "Records a new safety hazard observation in the workshop hazard log with severity and timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardDescription: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyCoordinationOrder,
  apiName: "create-supply-order",
  displayName: "Create Supply Order",
  description: "Initiates a new supply coordination order for material procurement and delivery scheduling.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    orderReference: reqStr(),
    requestedQuantity: reqDbl(),
    expectedDelivery: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveHazardEntry = defineCreateObjectAction({
  objectType: objWorkshopHazardLog,
  apiName: "resolve-hazard-entry",
  displayName: "Resolve Hazard Entry",
  description: "Marks a workshop hazard log entry as resolved and records the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hazardDescription: reqStr(),
    severityLevel: reqInt(),
    reportedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteCraftTask = defineCreateObjectAction({
  objectType: objCraftTaskRecord,
  apiName: "complete-craft-task",
  displayName: "Complete Craft Task",
  description: "Marks a craft task record as completed and triggers downstream material consumption tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    taskDescription: reqStr(),
    estimatedHours: reqDbl(),
    priorityTier: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
