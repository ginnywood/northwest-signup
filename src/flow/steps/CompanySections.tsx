import { EIN_OPTIONS } from "@/data/config"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { getState } from "@/data/states"
import { usd } from "@/lib/utils"
import type { StepProps } from "../types"
import { cn } from "@/lib/utils"
import { useVariant } from "@/prototype/variant"

// One radio option box (Combo filing screen): light border that stays the same when selected; radio,
// name with an optional hint, price on the right.
function OptionRow({ id, value, title, description, price }: { id: string; value: string; title: string; description?: string; price: string }) {
  return (
    <Label htmlFor={id} className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/50 px-4 py-3 font-normal">
      <RadioGroupItem id={id} value={value} className="mt-0.5" />
      <span className="flex-1">
        <span className="block text-sm">{title}</span>
        {description && <span className="mt-1 block text-xs text-muted-foreground">{description}</span>}
      </span>
      <span className="text-sm tabular-nums">{price}</span>
    </Label>
  )
}

// Filing speed for the chosen state, as one bordered list: radio, name and timing on the left, price on the right.
// Combo: no subtitle, much lighter borders, and no border or background change on selection.
export function FilingSection({ data, set }: StepProps) {
  const combo = useVariant() === "combo"
  const state = getState(data.stateCode)
  if (!state) return null
  if (combo) {
    // Combo: plain radio buttons with no borders, in the same row style as the SSN options:
    // name over a short description on the left, price on the right.
    return (
      <RadioGroup
        value={data.filingOption}
        aria-label={`${state.name} filing`}
        onValueChange={(v) => set("filingOption", v as "standard" | "expedited")}
        className="gap-2"
      >
        {state.options.map((o) => (
          <OptionRow key={o.id} id={`filing-${o.id}`} value={o.id} title={o.label} description={o.processing} price={usd(o.fee)} />
        ))}
      </RadioGroup>
    )
  }
  return (
    <section>
      {!combo && <h3 id="filing-label" className="mb-3 text-base font-bold tracking-tight">{state.name} filing</h3>}
      <RadioGroup
        value={data.filingOption}
        {...(combo ? { "aria-label": `${state.name} filing` } : { "aria-labelledby": "filing-label" })}
        onValueChange={(v) => set("filingOption", v as "standard" | "expedited")}
        className={cn("gap-0 overflow-hidden rounded-xl border bg-card", combo && "border-border/50")}
      >
        {state.options.map((o) => (
          <Label
            key={o.id}
            htmlFor={`filing-${o.id}`}
            className={cn(
              "flex cursor-pointer items-start gap-4 border-b px-5 py-4 font-normal last:border-b-0",
              combo
                ? "border-border/50"
                : "has-[[data-state=checked]]:bg-accent has-[[data-state=checked]]:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--color-foreground)_45%,transparent)]"
            )}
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

// Combo: labeled "EIN number", no Recommended badge, a short hint aligned with the label, and on by default.
export function EinSection({ data, set, errors }: StepProps) {
  const combo = useVariant() === "combo"
  return (
      <section>
        <Label htmlFor="ein" className={cn("flex cursor-pointer items-center gap-3", combo ? "font-normal" : "font-semibold")}>
          <Checkbox
            id="ein"
            checked={data.einEnabled}
            onCheckedChange={(v) => {
              const on = v === true
              set("einEnabled", on)
              set("einOption", on ? "ssn" : "")
            }}
          />
          {combo ? "EIN number" : "EIN filing service"}
          {!combo && <Badge className="bg-success text-foreground">Recommended</Badge>}
        </Label>
        {combo ? (
          <p className="mt-1 pl-7 text-xs text-muted-foreground">Required for federal taxes, employers, and opening a business bank account.</p>
        ) : (
          <p className="mt-2 text-sm">
            We get an EIN (Employer Identification Number) for you. Required for federal taxes, employers, and opening a business bank account.
          </p>
        )}
        {data.einEnabled && (
        <RadioGroup
          className={combo ? "mt-3 gap-2" : "mt-4"}
          value={data.einOption}
          onValueChange={(v) => set("einOption", v as "ssn" | "no-ssn")}
        >
          {combo ? EIN_OPTIONS.map((o) => (
            <OptionRow key={o.value} id={`ein-${o.value}`} value={o.value} title={o.label} price={usd(o.price)} />
          )) : EIN_OPTIONS.map((o) => (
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
