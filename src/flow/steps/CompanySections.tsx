import { EIN_OPTIONS } from "@/data/config"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { getState } from "@/data/states"
import { usd } from "@/lib/utils"
import type { StepProps } from "../types"

// Filing speed for the chosen state, as one bordered list: radio, name and timing on the left, price on the right.
export function FilingSection({ data, set }: StepProps) {
  const state = getState(data.stateCode)
  if (!state) return null
  return (
    <section>
      <h3 id="filing-label" className="mb-3 text-base font-bold tracking-tight">{state.name} filing</h3>
      <RadioGroup
        value={data.filingOption}
        aria-labelledby="filing-label"
        onValueChange={(v) => set("filingOption", v as "standard" | "expedited")}
        className="gap-0 overflow-hidden rounded-xl border bg-card"
      >
        {state.options.map((o) => (
          <Label
            key={o.id}
            htmlFor={`filing-${o.id}`}
            className="flex cursor-pointer items-start gap-4 border-b px-5 py-4 font-normal last:border-b-0 has-[[data-state=checked]]:bg-accent has-[[data-state=checked]]:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-foreground)_45%,transparent)]"
          >
            <RadioGroupItem id={`filing-${o.id}`} value={o.id} className="mt-0.5 size-5" />
            <span className="grid flex-1 gap-1">
              <span className="text-base font-semibold">{o.label}</span>
              <span className="text-sm text-muted-foreground">{o.processing}</span>
            </span>
            <span className="text-base font-semibold">{usd(o.fee)}</span>
          </Label>
        ))}
      </RadioGroup>
    </section>
  )
}

export function EinSection({ data, set, errors }: StepProps) {
  return (
      <section>
        <Label htmlFor="ein" className="flex cursor-pointer items-center gap-3 font-semibold">
          <Checkbox
            id="ein"
            checked={data.einEnabled}
            onCheckedChange={(v) => {
              const on = v === true
              set("einEnabled", on)
              set("einOption", on ? "ssn" : "")
            }}
          />
          EIN filing service
          <Badge className="bg-success text-foreground">Recommended</Badge>
        </Label>
        <p className="mt-2 text-sm">
          We get an EIN (Employer Identification Number) for you. Required for federal taxes, employers, and opening a business bank account.
        </p>
        {data.einEnabled && (
        <RadioGroup
          className="mt-4"
          value={data.einOption}
          onValueChange={(v) => set("einOption", v as "ssn" | "no-ssn")}
        >
          {EIN_OPTIONS.map((o) => (
            <Label key={o.value} htmlFor={`ein-${o.value}`} className="flex cursor-pointer items-center gap-3 font-normal">
              <RadioGroupItem id={`ein-${o.value}`} value={o.value} />
              <span className="flex-1">{o.label}</span>
              <span>{usd(o.price).replace(".00", "")}</span>
            </Label>
          ))}
        </RadioGroup>
        )}
        {errors.einOption && <p className="text-destructive mt-2 text-xs">{errors.einOption}</p>}
      </section>
  )
}
