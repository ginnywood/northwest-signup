import { useId, useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn, usd } from "@/lib/utils"
import { useVariant } from "@/prototype/variant"
import { FREEBIES } from "./Freebies"
import { computeLines } from "./OrderSummary"
import type { FlowData } from "./types"

// Order summary collapsed behind a "Show order summary: $total" row, as in Apple's checkout.
// Used by the Apple and Combo styles, above the main button. Combo lists each free item on its own line.
export function CollapsibleSummary({ data, className }: { data: FlowData; className?: string }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const summary = computeLines(data)
  const combo = useVariant() === "combo"
  return (
    <div className={cn("border-t pt-5", className)}>
      <button
        className="text-link flex w-full items-center justify-between gap-4 text-left text-base"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
      >
        <span>
          {open ? "Hide order summary" : "Show order summary"}
          {summary && `: ${usd(summary.total)}`}
        </span>
        <ChevronDown className={cn("size-5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div id={id} className="mt-5">
          {summary ? (
            <dl className="grid gap-3 text-sm">
              {summary.lines.map((l) => (
                <div key={l.id}>
                  <div className="flex justify-between gap-4">
                    <dt>{combo && l.id === "freebies" ? FREEBIES.map((f) => <span key={f.label} className="block">{f.label}</span>) : l.label}</dt>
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
        </div>
      )}
    </div>
  )
}
