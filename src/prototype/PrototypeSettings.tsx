import { SlidersHorizontal } from "lucide-react"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { VARIANTS, type Variant } from "./variant"

// Shared look for the floating buttons in the lower-right corner (Ask Mark and Prototype settings).
export const FAB_CLASS =
  "inline-flex h-12 items-center gap-2.5 rounded-full border border-primary/25 bg-background px-5 font-medium text-primary shadow-md hover:bg-accent"

// Floating "Prototype" button: chooses which checkout style the signup uses.
export function PrototypeSettings({ variant, onChange }: { variant: Variant; onChange: (v: Variant) => void }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className={FAB_CLASS} aria-label="Prototype settings">
          <SlidersHorizontal className="size-5" /> Prototype
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" sideOffset={8} className="w-80">
        <h2 className="font-semibold">Prototype settings</h2>
        <p className="mt-1 text-sm text-muted-foreground">Checkout style</p>
        <RadioGroup value={variant} onValueChange={(v) => onChange(v as Variant)} className="mt-3 gap-2" aria-label="Checkout style">
          {VARIANTS.map((v) => (
            <Label
              key={v.value}
              htmlFor={`variant-${v.value}`}
              className="flex cursor-pointer items-start gap-3 rounded-lg border p-3 font-normal has-[[data-state=checked]]:border-foreground/40 has-[[data-state=checked]]:bg-accent"
            >
              <RadioGroupItem id={`variant-${v.value}`} value={v.value} className="mt-0.5" />
              <span className="grid gap-0.5">
                <span className="font-semibold">{v.label}</span>
                <span className="text-xs text-muted-foreground">{v.description}</span>
              </span>
            </Label>
          ))}
        </RadioGroup>
      </PopoverContent>
    </Popover>
  )
}
