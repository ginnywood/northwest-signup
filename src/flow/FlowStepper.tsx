import { Check } from "lucide-react"
import {
  Stepper,
  StepperIndicator,
  StepperItem,
  StepperNav,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from "@/components/reui/stepper"

export const STEPS = ["Company", "Account", "Payment"] as const

type Props = {
  current: number // 0-based
  valid: boolean[] // true when a step has all its required data
  onSelect: (index: number) => void
}

// ReUI Stepper, "labels below" layout.
// Every step is clickable. SignupFlow checks the required fields before it lets you move forward.
// A check shows only when the step and every step before it have all their required data.
export function FlowStepper({ current, valid, onSelect }: Props) {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-8 pb-6">
      <Stepper value={current + 1} onValueChange={(v) => onSelect(v - 1)}>
        <StepperNav>
          {STEPS.map((title, i) => {
            const done = i !== current && valid.slice(0, i + 1).every(Boolean)
            return (
              <StepperItem key={title} step={i + 1} completed={done} className="relative flex-1 items-start">
                <StepperTrigger className="flex grow flex-col items-center gap-2.5 rounded-md p-1">
                  <StepperIndicator className="size-7 border-2 border-transparent text-xs font-semibold data-[state=inactive]:border-input data-[state=inactive]:bg-background data-[state=inactive]:text-muted-foreground group-hover/step:data-[state=inactive]:border-primary/50">
                    {done ? <Check className="size-3.5" strokeWidth={3} /> : i + 1}
                  </StepperIndicator>
                  <StepperTitle className="text-xs font-normal text-muted-foreground group-data-[state=active]/step:font-semibold group-data-[state=active]/step:text-foreground group-data-[state=completed]/step:text-foreground">
                    {title}
                  </StepperTitle>
                </StepperTrigger>
                {i < STEPS.length - 1 && (
                  <StepperSeparator className="absolute inset-x-0 top-[1.125rem] left-[calc(50%+1.125rem)] m-0 bg-input group-data-[orientation=horizontal]/stepper-nav:w-[calc(100%-2.25rem)] group-data-[orientation=horizontal]/stepper-nav:flex-none group-data-[state=completed]/step:bg-primary" />
                )}
              </StepperItem>
            )
          })}
        </StepperNav>
      </Stepper>
    </div>
  )
}
