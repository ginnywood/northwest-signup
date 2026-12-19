import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { stepSummary } from "@/prototype/summaries"
import { STEPS } from "../FlowStepper"
import { Freebies } from "../Freebies"
import { Header } from "../Header"
import { OrderSummary, TermsNote } from "../OrderSummary"
import { STEP_COMPONENTS } from "../steps"
import type { LayoutProps } from "./types"

// Columbia style: no stepper. Each step is a numbered section that opens one at a time.
// The Continue button sits at the end of the open section. Finished sections show a short recap and Edit.
export function ColumbiaLayout({ step, data, set, errors, valid, isLast, onContinue, selectStep, onLogoClick }: LayoutProps) {
  return (
    <div className="min-h-screen">
      <Header onLogoClick={onLogoClick} compact />
      <main className="mx-auto grid max-w-6xl items-start gap-5 px-6 py-8 pb-24 lg:grid-cols-[1fr_340px]">
        <div className="grid gap-3">
          {STEPS.map((title, i) => {
            const open = i === step
            const done = !open && valid.slice(0, i + 1).every(Boolean)
            const StepComponent = STEP_COMPONENTS[i]
            const number = (
              <span
                className={cn(
                  "grid size-7 shrink-0 place-items-center rounded-full text-sm font-semibold",
                  open || done ? "bg-primary text-primary-foreground" : "border-2 border-input text-muted-foreground"
                )}
              >
                {done ? <Check className="size-4" strokeWidth={3} /> : i + 1}
              </span>
            )
            return (
              <section key={title} className="rounded-2xl bg-card" aria-labelledby={`section-${i}`}>
                {open ? (
                  <div className="flex items-center gap-3 px-6 pt-6 sm:px-8">
                    {number}
                    <h2 id={`section-${i}`} className="text-xl font-bold tracking-tight">{title}</h2>
                  </div>
                ) : (
                  <button
                    className="flex w-full items-center gap-3 px-6 py-5 text-left sm:px-8"
                    aria-expanded={false}
                    onClick={() => selectStep(i)}
                  >
                    {number}
                    <h2 id={`section-${i}`} className={cn("text-xl font-bold tracking-tight", !done && "text-muted-foreground")}>{title}</h2>
                    {done && <span className="text-link ml-auto text-sm font-medium underline underline-offset-4">Edit</span>}
                  </button>
                )}
                {!open && done && (
                  <div className="-mt-2 grid gap-0.5 px-6 pb-5 pl-16 text-sm text-muted-foreground sm:pr-8 sm:pl-[4.5rem]">
                    {stepSummary(i, data).map((line) => <p key={line}>{line}</p>)}
                  </div>
                )}
                {open && (
                  <div className="px-6 pt-6 pb-8 sm:px-8">
                    <StepComponent data={data} set={set} errors={errors} />
                    <div className="mt-8 grid gap-3 sm:max-w-sm">
                      <Button size="lg" className="h-12 font-semibold" onClick={onContinue}>
                        {isLast ? "Place order" : `Continue to ${STEPS[i + 1].toLowerCase()}`}
                      </Button>
                      {isLast && <TermsNote />}
                    </div>
                  </div>
                )}
              </section>
            )
          })}
        </div>
        <aside className="grid gap-5 lg:sticky lg:top-6">
          <OrderSummary data={data} step={step} isLast={isLast} onContinue={onContinue} onBack={() => {}} actions={false} />
          <Freebies />
        </aside>
      </main>
    </div>
  )
}
