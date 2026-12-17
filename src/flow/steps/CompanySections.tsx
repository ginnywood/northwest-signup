import { DESIGNATORS, EIN_OPTIONS } from "@/data/config"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Combobox } from "@/components/ui/combobox"
import { Checkbox } from "@/components/ui/checkbox"
import { usd } from "@/lib/utils"
import { Field } from "../Field"
import type { StepProps } from "../types"

const MostCommon = () => (
  <span className="text-[10px] font-semibold tracking-wide text-muted-foreground">Most popular</span>
)

export function NameSection({ data, set, errors }: StepProps) {
  const designators = DESIGNATORS[data.entityType]
  const name = data.companyName.trim()
  return (
    <div className="grid gap-6">
      <section>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="company" label="Company name" error={errors.companyName}>
            <Input id="company" className="h-10" value={data.companyName} aria-invalid={!!errors.companyName} onChange={(e) => set("companyName", e.target.value)} />
          </Field>
          <Field id="designator" label="Designator">
            <Combobox
              id="designator"
              value={data.designator}
              onValueChange={(v) => set("designator", v)}
              options={designators.map((d) => ({ value: d.value, label: d.value, suffix: d.mostCommon ? <MostCommon /> : undefined }))}
            />
          </Field>
        </div>
      </section>

      {name && (
        <Alert variant="info">
          <AlertTitle className="text-xs font-normal">The state records will show this name:</AlertTitle>
          <AlertDescription>
            <p className="text-lg font-bold text-foreground">{name} {data.designator}</p>
          </AlertDescription>
        </Alert>
      )}
    </div>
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
