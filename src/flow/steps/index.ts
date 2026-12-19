import { AccountStep } from "./AccountStep"
import { FormationStep } from "./FormationStep"
import { PaymentStep } from "./PaymentStep"

// Step bodies in order. Every checkout style renders these same three steps.
export const STEP_COMPONENTS = [FormationStep, AccountStep, PaymentStep]
