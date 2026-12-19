import { SlidersHorizontal } from "lucide-react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { useEffect } from "react"
import { useStoredFlag, VARIANTS, type Variant } from "./variant"

// Shared look for the floating buttons in the lower-right corner (Ask Mark and Prototype settings).
export const FAB_CLASS =
  "inline-flex h-12 items-center gap-2.5 rounded-full border border-primary/25 bg-background px-5 font-medium text-primary shadow-md hover:bg-accent"

type Props = { variant: Variant; onChange: (v: Variant) => void; fill: boolean; onFillChange: (on: boolean) => void }

// Floating "Prototype" button: "Fill form", then which checkout style the signup uses.
// Hidden by default so the prototype looks like the real product. Ctrl+Option+P (Ctrl+Alt+P) shows or hides it.
export function PrototypeSettings({ variant, onChange, fill, onFillChange }: Props) {
  const [shown, setShown] = useStoredFlag("nw-prototype-shown")
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.altKey && e.code === "KeyP") {
        e.preventDefault()
        setShown(!shown)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [shown, setShown])
  if (!shown) return null
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className={FAB_CLASS} aria-label="Prototype settings">
          <SlidersHorizontal className="size-5" /> Prototype
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" sideOffset={8} className="w-80">
        <h2 className="font-semibold">Prototype settings</h2>
        <Label htmlFor="fill-form" className="mt-3 flex cursor-pointer items-start gap-3 rounded-lg border p-3 font-normal">
          <Checkbox id="fill-form" checked={fill} onCheckedChange={(v) => onFillChange(v === true)} className="mt-0.5" />
          <span className="grid gap-0.5">
            <span className="font-semibold">Fill form</span>
            <span className="text-xs text-muted-foreground">Fills empty fields on each screen with sample info</span>
          </span>
        </Label>
        <p className="mt-4 text-sm text-muted-foreground">Checkout style</p>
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
