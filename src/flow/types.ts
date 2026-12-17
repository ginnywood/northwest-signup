import type { EntityType } from "@/data/config"

export type FlowData = {
  entityType: EntityType
  stateCode: string
  filingOption: "standard" | "expedited"
  companyName: string
  designator: string
  einEnabled: boolean
  einOption: "" | "ssn" | "no-ssn"
  firstName: string
  lastName: string
  phone: string
  email: string
  password: string
  confirmPassword: string
  payFirstName: string
  payLastName: string
  cardNumber: string
  cardExpiry: string
  cardCvc: string
  billingAddress: string
  billingAddress2: string
  billingCity: string
  billingState: string
  billingZip: string
  billingCountry: string
  differentContactAddress: boolean
  contactCountry: string
  contactAddress: string
  contactAddress2: string
  contactCity: string
  contactState: string
  contactZip: string
}

export type Errors = Partial<Record<keyof FlowData, string>>

export type StepProps = {
  data: FlowData
  set: <K extends keyof FlowData>(key: K, value: FlowData[K]) => void
  errors: Errors
}

export const initialData: FlowData = {
  entityType: "llc",
  stateCode: "WA",
  filingOption: "standard",
  companyName: "",
  designator: "LLC",
  einEnabled: false,
  einOption: "",
  firstName: "",
  lastName: "",
  phone: "",
  email: "",
  password: "",
  confirmPassword: "",
  payFirstName: "",
  payLastName: "",
  cardNumber: "",
  cardExpiry: "",
  cardCvc: "",
  billingAddress: "",
  billingAddress2: "",
  billingCity: "",
  billingState: "",
  billingZip: "",
  billingCountry: "US",
  differentContactAddress: false,
  contactCountry: "US",
  contactAddress: "",
  contactAddress2: "",
  contactCity: "",
  contactState: "",
  contactZip: "",
}

// Sample company shown in the portal when you click the Northwest logo during the signup.
export const demoData: FlowData = {
  ...initialData,
  companyName: "Conner the Plumber",
  einEnabled: true,
  einOption: "ssn",
  firstName: "Ginny",
  lastName: "Smith",
  payFirstName: "Ginny",
  payLastName: "Smith",
  email: "ginny@example.com",
}
