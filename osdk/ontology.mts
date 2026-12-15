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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-tjk under ADR-2608130100 and ADR-0093.",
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

export const objRegulatoryBody = defineObject({
  apiName: "RegulatoryBody",
  displayName: "Regulatory Body",
  pluralDisplayName: "Regulatory Bodys",
  description: "A Tajik government agency or authority with jurisdiction over market-entry, procurement, or financial oversight functions.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officialNameTj: str(),
    officialNameEn: str(),
    jurisdictionScope: str(),
    parentGovernmentLevel: str(),
    isActive: bool(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objProcurementPhase = defineObject({
  apiName: "ProcurementPhase",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase in the public procurement lifecycle as defined by Tajik procurement law.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabelEn: str(),
    phaseLabelTj: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    governingLawReference: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryEngagement = defineObject({
  apiName: "MarketEntryEngagement",
  displayName: "Market-Entry Engagement",
  pluralDisplayName: "Market-Entry Engagements",
  description: "A specific engagement or process by which an entity seeks to enter the Tajik public-sector market.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    engagementName: str(),
    registrationStatus: str(),
    singleWindowRef: str(),
    startedAt: ts(),
    completedAt: ts(),
    complianceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorCheck = defineObject({
  apiName: "GovernorCheck",
  displayName: "Governor Check",
  pluralDisplayName: "Governor Checks",
  description: "An automated or manual governance validation check against known fabrication traps and institutional facts for the TJK jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkName: str(),
    checkDescription: str(),
    severity: str(),
    lastRunAt: ts(),
    passed: bool(),
    fabricationTrapRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCultureFact = defineObject({
  apiName: "CultureFact",
  displayName: "Culture Fact",
  pluralDisplayName: "Culture Facts",
  description: "A verified cultural or institutional fact about Tajikistan relevant to market-entry compliance and governance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    factKey: str(),
    factValueEn: str(),
    factValueTj: str(),
    sourceConfidence: dbl(),
    isConfirmed: bool(),
    verifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistryEntry = defineObject({
  apiName: "RegistryEntry",
  displayName: "Registry Entry",
  pluralDisplayName: "Registry Entrys",
  description: "An entry in the Unified State Register of Tajikistan tracking business or entity registration records.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    entityNameTj: str(),
    entityNameEn: str(),
    registrationDate: ts(),
    status: str(),
    taxCommitteeRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementsGovernedByBody = defineLink({
  apiName: "engagementsGovernedByBody",
  one: {
    object: objMarketEntryEngagement,
    metadata: {
      apiName: "engagements",
      displayName: "engagements",
      pluralDisplayName: "engagements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryBody,
    metadata: {
      apiName: "governingBody",
      displayName: "governingBody",
      pluralDisplayName: "governingBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementContainsPhase = defineLink({
  apiName: "engagementContainsPhase",
  one: {
    object: objMarketEntryEngagement,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementPhase,
    metadata: {
      apiName: "engagement",
      displayName: "engagement",
      pluralDisplayName: "engagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernorChecksTargetBody = defineLink({
  apiName: "governorChecksTargetBody",
  one: {
    object: objGovernorCheck,
    metadata: {
      apiName: "checks",
      displayName: "checks",
      pluralDisplayName: "checks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryBody,
    metadata: {
      apiName: "targetBody",
      displayName: "targetBody",
      pluralDisplayName: "targetBody",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCultureFactsSupportEngagement = defineLink({
  apiName: "cultureFactsSupportEngagement",
  one: {
    object: objCultureFact,
    metadata: {
      apiName: "supportingFacts",
      displayName: "supportingFacts",
      pluralDisplayName: "supportingFacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryEngagement,
    metadata: {
      apiName: "supportedEngagement",
      displayName: "supportedEngagement",
      pluralDisplayName: "supportedEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryEntryLinkedToEngagement = defineLink({
  apiName: "registryEntryLinkedToEngagement",
  one: {
    object: objRegistryEntry,
    metadata: {
      apiName: "registryEntries",
      displayName: "registryEntries",
      pluralDisplayName: "registryEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryEngagement,
    metadata: {
      apiName: "linkedEngagement",
      displayName: "linkedEngagement",
      pluralDisplayName: "linkedEngagement",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionVerifyRegulatoryBody = defineCreateObjectAction({
  objectType: objRegulatoryBody,
  apiName: "verify-regulatory-body",
  displayName: "Verify Regulatory Body",
  description: "Re-verify the existence, mandate, and current status of a Tajik regulatory body against independent sources, updating lastVerifiedAt and isActive.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officialNameTj: reqStr(),
    officialNameEn: reqStr(),
    jurisdictionScope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunGovernorCheck = defineCreateObjectAction({
  objectType: objGovernorCheck,
  apiName: "run-governor-check",
  displayName: "Run Governor Check",
  description: "Execute a governor validation check against the current state of the ontology, detecting fabrication traps and institutional fact drift.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkName: reqStr(),
    checkDescription: reqStr(),
    severity: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceEngagementPhase = defineCreateObjectAction({
  objectType: objMarketEntryEngagement,
  apiName: "advance-engagement-phase",
  displayName: "Advance Engagement Phase",
  description: "Move a market-entry engagement to the next procurement phase, validating phase sequence and mandatory phase requirements.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    engagementName: reqStr(),
    registrationStatus: reqStr(),
    singleWindowRef: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConfirmCultureFact = defineCreateObjectAction({
  objectType: objCultureFact,
  apiName: "confirm-culture-fact",
  displayName: "Confirm Culture Fact",
  description: "Mark a culture fact as confirmed after corroboration across multiple independent sources, updating isConfirmed and sourceConfidence.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    factKey: reqStr(),
    factValueEn: reqStr(),
    factValueTj: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterRegistryEntry = defineCreateObjectAction({
  objectType: objRegistryEntry,
  apiName: "register-registry-entry",
  displayName: "Register Registry Entry",
  description: "Create or update a registry entry linked to the Unified State Register single-window process operated by the Tax Committee.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    entityNameTj: reqStr(),
    entityNameEn: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
