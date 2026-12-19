import type { StepProps } from "../types"
import { EinSection, FilingSection } from "./CompanySections"

// Filing step (Combo style): filing speed and EIN service, before Payment.
export function FilingStep(props: StepProps) {
  return (
    <div className="grid gap-6">
      <FilingSection {...props} />
      <EinSection {...props} />
    </div>
  )
}
