import type { StepDef } from "../steps"
import type { Errors, FlowData, StepProps } from "../types"

// Everything a checkout style needs. The flow logic (validation, step order, the portal) stays in SignupFlow.
export type LayoutProps = {
  steps: StepDef[]
  step: number
  data: FlowData
  set: StepProps["set"]
  errors: Errors
  valid: boolean[]
  isLast: boolean
  onContinue: () => void
  onBack: () => void
  selectStep: (step: number) => void
  onLogoClick: () => void
}
