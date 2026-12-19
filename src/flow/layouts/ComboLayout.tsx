import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "../Header"
import { CollapsibleSummary } from "../CollapsibleSummary"
import { TermsNote } from "../OrderSummary"
import type { LayoutProps } from "./types"
import type { FlowData } from "../types"
import { getState } from "@/data/states"

// Page title for each step. There are no section subtitles in Combo.
function pageTitle(id: string, data: FlowData) {
  const state = getState(data.stateCode)
  if (id === "company") return "Start a company"
  if (id === "account") return "Create account"
  if (id === "filing") return state ? `File in ${state.name}` : "File"
  return "Check out"
}

// Step names for the Continue button. The Filing step uses the state, such as "Washington filing".
function stepTitle(steps: LayoutProps["steps"], i: number, data: FlowData) {
  const s = steps[i]
  const state = getState(data.stateCode)
  return s.id === "filing" && state ? `${state.name} filing` : s.title
}

// Combo style: one section at a time (no previews of the other steps), no stepper,
// lighter field borders without shadows, and one narrow centered column. The order summary is collapsed
// at the end of the section (Apple treatment). Back (tertiary) is on the left, the primary button on the right.
export function ComboLayout({ steps, step, data, set, errors, isLast, onContinue, onBack, onLogoClick }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white [&_[data-slot=input]]:border-border/50 [&_[data-slot=input]]:shadow-none [&_[role=combobox]]:border-border/50 [&_[role=combobox]]:shadow-none">
      <Header onLogoClick={onLogoClick} compact minimal />
      <main className="mx-auto max-w-[576px] px-6 pt-4 pb-24">
        {(() => {
          const { id, Component } = steps[step]
          const next = step + 1 < steps.length ? stepTitle(steps, step + 1, data) : ""
          return (
            <section key={id} aria-labelledby={`combo-${id}`}>
              <h1 id={`combo-${id}`} className="mb-8 text-[1.65rem] font-bold tracking-tight">{pageTitle(steps[step].id, data)}</h1>
              <Component data={data} set={set} errors={errors} />
              <CollapsibleSummary data={data} className="mt-8" />
              <div className="mt-6 flex items-center justify-between gap-4">
                {step > 0 ? (
                  <Button variant="ghost" size="lg" className="h-11 px-0! font-semibold hover:bg-transparent hover:text-foreground/70" onClick={onBack}>
                    <ChevronLeft className="-ml-1.5 size-4" />
                    Back
                  </Button>
                ) : <span />}
                <Button size="lg" className="h-11 w-fit px-6 font-semibold" onClick={onContinue}>
                  {isLast ? "Place order" : `Continue to ${steps[step + 1].id === "filing" && next !== "Filing" ? next : next.toLowerCase()}`}
                </Button>
              </div>
              {isLast && <div className="mt-3 text-right"><TermsNote /></div>}
            </section>
          )
        })()}
      </main>
    </div>
  )
}
