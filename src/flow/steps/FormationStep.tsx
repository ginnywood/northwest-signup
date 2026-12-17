import { DESIGNATORS, ENTITY_TYPES, type EntityType } from "@/data/config"
import { STATES, getState } from "@/data/states"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Combobox } from "@/components/ui/combobox"
import { usd } from "@/lib/utils"
import { Field } from "../Field"
import type { StepProps } from "../types"
import { EinSection, NameSection } from "./CompanySections"


export function FormationStep(props: StepProps) {
  const { data, set, errors } = props
  const state = getState(data.stateCode)
  return (
    <div className="grid gap-6">
      <section>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="entity" label="Company type">
            <Combobox
              id="entity"
              value={data.entityType}
              onValueChange={(v) => {
                set("entityType", v as EntityType)
                set("designator", DESIGNATORS[v as EntityType][0].value)
              }}
              options={ENTITY_TYPES.map((e) => ({ value: e.value, label: e.label }))}
            />
          </Field>
          <Field id="state" label="State" error={errors.stateCode}>
            <Combobox id="state" value={data.stateCode} onValueChange={(v) => set("stateCode", v)} options={STATES.map((s) => ({ value: s.code, label: s.name }))} placeholder="Select a state" aria-invalid={!!errors.stateCode} />
          </Field>
        </div>
      </section>

      <NameSection {...props} />

      {state && (
        <section>
          <Label id="filing-label" className="mb-2 font-semibold">{state.name} filing</Label>
          <RadioGroup
            value={data.filingOption}
            aria-labelledby="filing-label"
            onValueChange={(v) => set("filingOption", v as "standard" | "expedited")}
            className="grid gap-4 sm:grid-cols-2"
          >
            {state.options.map((o) => (
              <Label
                key={o.id}
                htmlFor={`filing-${o.id}`}
                className="flex cursor-pointer flex-col items-start gap-3 rounded-xl border p-4 font-normal has-[[data-state=checked]]:border-foreground/40 has-[[data-state=checked]]:bg-accent"
              >
                <span className="flex items-center gap-3 font-semibold">
                  <RadioGroupItem id={`filing-${o.id}`} value={o.id} />
                  {o.label}
                </span>
                <span className="text-xs">{o.processing}</span>
                <span className="text-lg font-bold">{usd(o.fee)}</span>
              </Label>
            ))}
          </RadioGroup>
        </section>
      )}


      <EinSection {...props} />
    </div>
  )
}
