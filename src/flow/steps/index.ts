import type { ReactElement } from "react"
import { hasFilingStep, type Variant } from "@/prototype/variant"
import type { StepProps } from "../types"
import { AccountStep } from "./AccountStep"
import { FilingStep } from "./FilingStep"
import { FormationStep } from "./FormationStep"
import { PaymentStep } from "./PaymentStep"

export type StepId = "company" | "account" | "filing" | "payment"
export type StepDef = { id: StepId; title: string; Component: (p: StepProps) => ReactElement | null }

const STEP_DEFS: Record<StepId, StepDef> = {
  company: { id: "company", title: "Company", Component: FormationStep },
  account: { id: "account", title: "Account", Component: AccountStep },
  filing: { id: "filing", title: "Filing", Component: FilingStep },
  payment: { id: "payment", title: "Payment", Component: PaymentStep },
}

// Steps in order for each checkout style. Combo has its own Filing step (filing speed and EIN) before Payment;
// the other styles show those at the top of Payment.
export function stepsFor(variant: Variant): StepDef[] {
  const ids: StepId[] = hasFilingStep(variant) ? ["company", "account", "filing", "payment"] : ["company", "account", "payment"]
  return ids.map((id) => STEP_DEFS[id])
}
