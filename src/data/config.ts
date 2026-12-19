export const BRAND = "Northwest"
export const SUPPORT_PHONE = "509-768-2249"
export const PACKAGE_PRICE = 39
export const RA_RENEWAL = 125

export const ENTITY_TYPES = [
  { value: "llc", label: "LLC", short: "LLC" },
  { value: "corp", label: "Corporation", short: "corporation" },
  { value: "nonprofit", label: "Nonprofit corporation", short: "nonprofit" },
] as const
export type EntityType = (typeof ENTITY_TYPES)[number]["value"]

export const DESIGNATORS: Record<EntityType, { value: string; mostCommon?: boolean }[]> = {
  llc: [{ value: "LLC", mostCommon: true }, { value: "Limited Liability Company" }, { value: "L.L.C." }],
  corp: [{ value: "Inc.", mostCommon: true }, { value: "Incorporated" }, { value: "Corporation" }, { value: "Corp." }],
  nonprofit: [{ value: "Inc.", mostCommon: true }, { value: "Incorporated" }, { value: "Corporation" }, { value: "Corp." }],
}

export const EIN_OPTIONS = [
  { value: "ssn", label: "I have a U.S. Social Security number (SSN)", short: "I have a Social Security number", price: 50 },
  { value: "no-ssn", label: "I do not have a U.S. Social Security number (SSN)", short: "I do not have a Social Security number", price: 200 },
] as const
