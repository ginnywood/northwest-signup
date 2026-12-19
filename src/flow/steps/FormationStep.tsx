import { DESIGNATORS, ENTITY_TYPES, type EntityType } from "@/data/config"
import { STATES } from "@/data/states"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Combobox } from "@/components/ui/combobox"
import { Input } from "@/components/ui/input"
import { Field } from "../Field"
import type { StepProps } from "../types"

// Company step: name and type side by side, state below. Filing speed and EIN are on the Payment step;
// the designator is chosen in the portal after the order (it defaults to the most popular one for the type).
export function FormationStep({ data, set, errors }: StepProps) {
  const name = data.companyName.trim()
  return (
    <div className="grid gap-6">
      <div className="grid gap-4 sm:grid-cols-2">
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
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="state" label="State" error={errors.stateCode}>
          <Combobox id="state" value={data.stateCode} onValueChange={(v) => set("stateCode", v)} options={STATES.map((s) => ({ value: s.code, label: s.name }))} placeholder="Select a state" aria-invalid={!!errors.stateCode} />
        </Field>
      </div>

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
