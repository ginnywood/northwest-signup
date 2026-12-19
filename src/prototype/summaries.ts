import { ENTITY_TYPES } from "@/data/config"
import { getState } from "@/data/states"
import type { FlowData } from "@/flow/types"
import type { StepId } from "@/flow/steps"

// One-line recaps of each finished step, for the collapsed sections in the Columbia and Shopify styles.
export function stepSummary(step: StepId, d: FlowData): string[] {
  if (step === "company") {
    const entity = ENTITY_TYPES.find((e) => e.value === d.entityType)!
    const state = getState(d.stateCode)
    return [d.companyName.trim(), [entity.label, state?.name].filter(Boolean).join(", ")].filter(Boolean)
  }
  if (step === "account") return [`${d.firstName} ${d.lastName}`.trim(), d.email, d.phone].filter(Boolean)
  const state = getState(d.stateCode)
  const filing = state?.options.find((o) => o.id === d.filingOption)
  const filingLine = [filing && `${filing.label} filing`, d.einEnabled && "EIN filing"].filter(Boolean).join(" · ")
  if (step === "filing") return [filingLine]
  const last4 = d.cardNumber.replace(/\D/g, "").slice(-4)
  return [
    filingLine,
    last4 && `Card ending in ${last4}`,
    [d.billingCity, d.billingState].filter(Boolean).join(", "),
  ].filter(Boolean) as string[]
}
