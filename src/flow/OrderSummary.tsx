import { BRAND, EIN_OPTIONS, ENTITY_TYPES, PACKAGE_PRICE, RA_RENEWAL } from "@/data/config"
import { getState } from "@/data/states"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn, usd } from "@/lib/utils"
import { FREEBIES } from "./Freebies"
import type { FlowData } from "./types"

export function TermsNote({ className, short }: { className?: string; short?: boolean }) {
  return (
    <p className={cn("text-xs text-muted-foreground", className)}>
      {short ? "By placing your order, you agree to the " : 'When you click "Place order", you agree to the '}
      <a href="/terms" className="text-link underline">Terms of Service</a>
    </p>
  )
}

export function computeLines(data: FlowData) {
  const state = getState(data.stateCode)
  if (!state) return null
  const entity = ENTITY_TYPES.find((e) => e.value === data.entityType)!
  const filing = state.options.find((o) => o.id === data.filingOption)!
  const lines: { id: "package" | "agent" | "state" | "ein" | "freebies"; label: string; amount: number | string; note?: string }[] = [
    { id: "package", label: `${BRAND} ${entity.short} package`, amount: PACKAGE_PRICE },
    { id: "agent", label: "Registered agent service", amount: "1 year free", note: `Renews at $${RA_RENEWAL}/year` },
    { id: "state", label: `${state.name} state fee`, amount: filing.fee },
  ]
  const ein = EIN_OPTIONS.find((o) => o.value === data.einOption)
  if (data.einEnabled && ein) lines.push({ id: "ein", label: "EIN filing service", amount: ein.price })
  // Everything that comes free with the company, as one line.
  lines.push({ id: "freebies", label: FREEBIES.map((f, i) => (i ? f.label.toLowerCase() : f.label)).join(", "), amount: "Free" })
  const total = lines.reduce((sum, l) => sum + (typeof l.amount === "number" ? l.amount : 0), 0)
  return { lines, total }
}

// actions: false hides Continue / Place order and Back (the Columbia style puts them in each section).
type Props = { data: FlowData; step: number; isLast: boolean; onContinue: () => void; onBack: () => void; actions?: boolean }

export function OrderSummary({ data, step, isLast, onContinue, onBack, actions = true }: Props) {
  const summary = computeLines(data)
  return (
    <Card className="gap-4 rounded-2xl border-0 shadow-none">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Your order</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {summary ? (
          <dl className="grid gap-3 text-sm">
            {summary.lines.map((l) => (
              <div key={l.label}>
                <div className="flex justify-between gap-4">
                  <dt>{l.label}</dt>
                  <dd>{typeof l.amount === "number" ? usd(l.amount) : l.amount}</dd>
                </div>
                {l.note && <p className="mt-1 text-xs text-muted-foreground">{l.note}</p>}
              </div>
            ))}
          </dl>
        ) : (
          <p className="text-center text-sm">Select a state to see the total</p>
        )}

        <div className="flex items-center justify-between rounded-lg bg-accent px-4 py-3 text-lg font-bold">
          <span>Total</span>
          <span>{summary ? usd(summary.total) : "—"}</span>
        </div>

        {actions && (
          <>
            <Button size="lg" className="h-11 w-full font-semibold" onClick={onContinue}>
              {isLast ? "Place order" : "Continue"}
            </Button>
            {isLast && <TermsNote className="text-center" />}
            {step > 0 && (
              <Button variant="ghost" className="font-semibold" onClick={onBack}>Back</Button>
            )}
          </>
        )}
      </CardContent>
    </Card>
  )
}
