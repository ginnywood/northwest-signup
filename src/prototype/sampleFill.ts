import type { FlowData } from "@/flow/types"
import type { StepId } from "@/flow/steps"

// Sample info for "Fill form" in Prototype settings, by step. Only empty fields are filled,
// so anything you typed stays. The values pass validation (the password meets every rule).
const SAMPLE: Partial<Record<StepId, Partial<FlowData>>> = {
  company: { companyName: "Conner the Plumber", stateCode: "WA" },
  account: {
    firstName: "Ginny",
    lastName: "Smith",
    phone: "(509) 555-0100",
    email: "ginny@example.com",
    password: "Northwest2026",
    confirmPassword: "Northwest2026",
  },
  payment: {
    payFirstName: "Ginny",
    payLastName: "Smith",
    cardNumber: "4242 4242 4242 4242",
    cardExpiry: "06 / 29",
    cardCvc: "123",
    billingAddress: "100 Main St",
    billingCity: "Spokane",
    billingState: "WA",
    billingZip: "99201",
  },
}

export function fillStep(step: StepId, data: FlowData): FlowData {
  const next = { ...data }
  for (const [key, value] of Object.entries(SAMPLE[step] ?? {}) as [keyof FlowData, FlowData[keyof FlowData]][]) {
    if (!String(next[key] ?? "").trim()) Object.assign(next, { [key]: value })
  }
  return next
}
