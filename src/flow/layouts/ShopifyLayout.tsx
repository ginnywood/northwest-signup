import { useState } from "react"
import { Building2, ChevronDown, ChevronLeft, FileText, Landmark, ShieldCheck } from "lucide-react"
import logo from "@/assets/northwest-logo.svg"
import { BRAND, SUPPORT_PHONE } from "@/data/config"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { usd } from "@/lib/utils"
import { stepSummary } from "@/prototype/summaries"
import { STEPS } from "../FlowStepper"
import { FreebiesList } from "../Freebies"
import { computeLines, TermsNote } from "../OrderSummary"
import { STEP_COMPONENTS } from "../steps"
import type { LayoutProps } from "./types"

const LINE_ICONS = { package: Building2, agent: ShieldCheck, state: Landmark, ein: FileText }

// Shopify-style order summary: item tiles with a quantity badge, a discount code row, then totals.
function SummaryPane({ data }: { data: LayoutProps["data"] }) {
  const [code, setCode] = useState("")
  const summary = computeLines(data)
  if (!summary) return <p className="text-sm text-muted-foreground">Select a state to see the total</p>
  return (
    <div className="grid gap-6">
      <ul className="grid gap-4" aria-label="Order items">
        {summary.lines.map((l) => {
          const Icon = LINE_ICONS[l.id]
          return (
            <li key={l.id} className="flex items-center gap-4">
              <span className="relative grid size-16 shrink-0 place-items-center rounded-lg border bg-background">
                <Icon className="size-6 text-muted-foreground" />
                <span className="absolute -top-2 -right-2 grid size-5 place-items-center rounded-full bg-muted-foreground text-[11px] font-semibold text-white" aria-label="Quantity 1">1</span>
              </span>
              <span className="min-w-0 flex-1 text-sm">
                <span className="block font-medium">{l.label}</span>
                {l.note && <span className="text-xs text-muted-foreground">{l.note}</span>}
              </span>
              <span className="text-sm">{typeof l.amount === "number" ? usd(l.amount) : l.amount}</span>
            </li>
          )
        })}
      </ul>
      <form className="flex gap-3" onSubmit={(e) => e.preventDefault()}>
        <Input aria-label="Discount code" placeholder="Discount code" className="h-12 bg-background" value={code} onChange={(e) => setCode(e.target.value)} />
        <Button type="submit" variant="secondary" className="h-12 px-5" disabled={!code.trim()}>Apply</Button>
      </form>
      <dl className="grid gap-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt>Subtotal</dt>
          <dd>{usd(summary.total)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 pt-2 text-lg font-semibold">
          <dt>Total</dt>
          <dd>
            <span className="mr-2 text-xs font-normal text-muted-foreground">USD</span>
            {usd(summary.total)}
          </dd>
        </div>
      </dl>
      <div className="border-t pt-6">
        <h2 className="mb-3 text-sm font-semibold">Free with your company</h2>
        <FreebiesList />
      </div>
    </div>
  )
}

// Shopify style: form on the left, grey summary pane on the right. No breadcrumbs.
// Finished steps collapse into a recap box with Change links; later steps show as collapsed rows.
// The main button sits at the end of the form on the right, with a Return link on the left.
export function ShopifyLayout({ step, data, set, errors, isLast, onContinue, onBack, selectStep, onLogoClick }: LayoutProps) {
  const StepComponent = STEP_COMPONENTS[step]
  return (
    <div className="min-h-screen bg-background lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
      <div className="bg-white lg:flex lg:justify-end">
        <div className="w-full max-w-[620px] px-6 py-8 lg:pr-12 lg:pl-8">
          <header className="mb-8 flex items-center justify-between gap-4">
            <a
              href="#"
              aria-label={`${BRAND} account home`}
              onClick={(e) => {
                e.preventDefault()
                onLogoClick()
              }}
            >
              <img src={logo} alt={BRAND} className="h-7 w-auto" />
            </a>
            <p className="text-sm">
              <span className="hidden sm:inline">Questions? Call </span>
              <a href={`tel:+1${SUPPORT_PHONE.replace(/\D/g, "")}`} className="text-link hover:underline">{SUPPORT_PHONE}</a>
            </p>
          </header>

          {step > 0 && (
            <div className="mb-8 divide-y rounded-lg border text-sm" aria-label="Finished steps">
              {STEPS.slice(0, step).map((title, i) => (
                <div key={title} className="flex items-start gap-4 px-4 py-3">
                  <span className="w-20 shrink-0 text-muted-foreground">{title}</span>
                  <span className="min-w-0 flex-1">{stepSummary(i, data).join(" · ")}</span>
                  <button className="text-link shrink-0 text-xs hover:underline" onClick={() => selectStep(i)}>
                    Change<span className="sr-only"> {title.toLowerCase()}</span>
                  </button>
                </div>
              ))}
            </div>
          )}

          <section aria-labelledby="shopify-step">
            <h2 id="shopify-step" className="mb-4 text-xl font-semibold">{STEPS[step]}</h2>
            <StepComponent data={data} set={set} errors={errors} />
            <div className="mt-8 flex flex-col-reverse items-stretch gap-4 sm:flex-row sm:items-center sm:justify-between">
              {step > 0 ? (
                <button className="text-link flex items-center gap-1 text-sm hover:underline" onClick={onBack}>
                  <ChevronLeft className="size-4" /> Return to {STEPS[step - 1].toLowerCase()}
                </button>
              ) : (
                <span />
              )}
              <Button className="h-12 px-6 font-semibold" onClick={onContinue}>
                {isLast ? "Place order" : `Continue to ${STEPS[step + 1].toLowerCase()}`}
              </Button>
            </div>
            {isLast && <TermsNote className="mt-3 sm:text-right" />}
          </section>

          {STEPS.slice(step + 1).map((title, k) => (
            <button
              key={title}
              className="mt-8 flex w-full items-center justify-between border-t pt-5 text-left text-xl font-semibold text-muted-foreground"
              aria-expanded={false}
              onClick={() => selectStep(step + 1 + k)}
            >
              {title}
              <ChevronDown className="size-5" />
            </button>
          ))}
        </div>
      </div>
      <aside className="border-t bg-muted/60 lg:border-t-0 lg:border-l">
        <div className="w-full max-w-[460px] px-6 py-8 lg:sticky lg:top-0 lg:pl-12" aria-label="Order summary">
          <SummaryPane data={data} />
        </div>
      </aside>
    </div>
  )
}
