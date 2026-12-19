import { useState } from "react"
import { ChevronDown } from "lucide-react"
import logo from "@/assets/northwest-logo.svg"
import { BRAND, SUPPORT_PHONE } from "@/data/config"
import { Button } from "@/components/ui/button"
import { cn, usd } from "@/lib/utils"
import { STEPS } from "../FlowStepper"
import { FreebiesList } from "../Freebies"
import { computeLines, TermsNote } from "../OrderSummary"
import { STEP_COMPONENTS } from "../steps"
import type { LayoutProps } from "./types"

// Apple style: an all-white page, one left-aligned column, no stepper.
// The order summary is collapsed above the main button, which comes at the end of the content.
export function AppleLayout({ step, data, set, errors, isLast, onContinue, onBack, onLogoClick }: LayoutProps) {
  const [summaryOpen, setSummaryOpen] = useState(false)
  const summary = computeLines(data)
  const StepComponent = STEP_COMPONENTS[step]
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b">
        <div className="mx-auto flex h-12 max-w-[980px] items-center justify-between px-6">
          <a
            href="#"
            aria-label={`${BRAND} account home`}
            onClick={(e) => {
              e.preventDefault()
              onLogoClick()
            }}
          >
            <img src={logo} alt={BRAND} className="h-5 w-auto" />
          </a>
          <p className="text-xs">
            <span className="hidden sm:inline">Questions? Call </span>
            <a href={`tel:+1${SUPPORT_PHONE.replace(/\D/g, "")}`} className="text-link hover:underline">{SUPPORT_PHONE}</a>
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-[980px] px-6">
        <div className="border-b py-4">
          <p className="text-2xl font-semibold tracking-tight">Start a new company</p>
        </div>
        <main className="max-w-xl pt-12 pb-32">
          <h1 className="mb-10 text-4xl font-semibold tracking-tight sm:text-5xl">{STEPS[step]}</h1>
          <StepComponent data={data} set={set} errors={errors} />

          <div className="mt-12 border-t pt-5">
            <button
              className="text-link flex w-full items-center justify-between gap-4 text-left text-base"
              aria-expanded={summaryOpen}
              aria-controls="apple-summary"
              onClick={() => setSummaryOpen((o) => !o)}
            >
              <span>
                {summaryOpen ? "Hide order summary" : "Show order summary"}
                {summary && `: ${usd(summary.total)}`}
              </span>
              <ChevronDown className={cn("size-5 transition-transform", summaryOpen && "rotate-180")} />
            </button>
            {summaryOpen && (
              <div id="apple-summary" className="mt-5 grid gap-6">
                {summary ? (
                  <dl className="grid gap-3 text-sm">
                    {summary.lines.map((l) => (
                      <div key={l.id}>
                        <div className="flex justify-between gap-4">
                          <dt>{l.label}</dt>
                          <dd>{typeof l.amount === "number" ? usd(l.amount) : l.amount}</dd>
                        </div>
                        {l.note && <p className="mt-1 text-xs text-muted-foreground">{l.note}</p>}
                      </div>
                    ))}
                    <div className="flex justify-between gap-4 border-t pt-3 text-base font-semibold">
                      <dt>Total</dt>
                      <dd>{usd(summary.total)}</dd>
                    </div>
                  </dl>
                ) : (
                  <p className="text-sm">Select a state to see the total</p>
                )}
                <div>
                  <h2 className="mb-3 text-sm font-semibold">Free with your company</h2>
                  <FreebiesList />
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 grid gap-3">
            <Button className="h-14 w-full rounded-xl text-base font-semibold" onClick={onContinue}>
              {isLast ? "Place order" : `Continue to ${STEPS[step + 1].toLowerCase()}`}
            </Button>
            {isLast && <TermsNote />}
            {step > 0 && (
              <button className="text-link w-fit text-sm hover:underline" onClick={onBack}>
                Back to {STEPS[step - 1].toLowerCase()}
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
