import { DESIGNATORS, ENTITY_TYPES, type EntityType } from "@/data/config"
import { STATES } from "@/data/states"
import { Combobox } from "@/components/ui/combobox"
import { Input } from "@/components/ui/input"
import { Field } from "../Field"
import type { StepProps } from "../types"
import { useVariant } from "@/prototype/variant"

// Company step: name and type side by side, state below. Filing speed and EIN are on the Payment step;
// the designator is chosen in the portal after the order (it defaults to the most popular one for the type).
export function FormationStep({ data, set, errors }: StepProps) {
  // Combo puts every company field in one full-width column.
  const row = useVariant() === "combo" ? "grid gap-5" : "grid gap-4 sm:grid-cols-2"
  return (
    <div className="grid gap-6">
      <div className={row}>
        <Field id="company" label="Company name" error={errors.companyName}>
          <Input id="company" className="h-10" value={data.companyName} aria-invalid={!!errors.companyName} onChange={(e) => set("companyName", e.target.value)} />
        </Field>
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
      </div>
      <div className={row}>
        <Field id="state" label="State" error={errors.stateCode}>
          <Combobox id="state" value={data.stateCode} onValueChange={(v) => set("stateCode", v)} options={STATES.map((s) => ({ value: s.code, label: s.name }))} placeholder="Select a state" aria-invalid={!!errors.stateCode} />
        </Field>
      </div>
    </div>
  )
}
