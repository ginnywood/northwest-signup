import * as React from "react"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"
import { useVariant } from "@/prototype/variant"

export function SectionTitle({ children, sub, className }: { children: React.ReactNode; sub?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-4", className)}>
      <h3 className="text-base font-bold tracking-tight">{children}</h3>
      {sub && <p className="mt-1 text-sm">{sub}</p>}
    </div>
  )
}

// Floating-label sizing per style: the label sits inside the top of the box, the value below it.
// Placeholders are hidden, because the label inside the box already says what goes there.
const NO_PLACEHOLDER = "[&_[data-slot=input]::placeholder]:text-transparent"
const FLOATING = {
  apple:
    "[&_[data-slot=button]]:h-auto [&_[data-slot=button]]:rounded-r-xl [&_[data-slot=input]]:h-14 [&_[data-slot=input]:not([class*=rounded-r-none]):not([class*=rounded-l-none])]:rounded-xl [&_[data-slot=input]]:pt-5 [&_[data-slot=input]]:text-base [&_[role=combobox]]:h-14 [&_[role=combobox]]:rounded-xl [&_[role=combobox]]:pt-5 [&_[role=combobox]]:text-base",
  shopify:
    "[&_[data-slot=button]]:h-auto [&_[data-slot=input]]:bg-background [&_[role=combobox]]:bg-background [&_[data-slot=input]]:h-12 [&_[data-slot=input]]:pt-4 [&_[role=combobox]]:h-12 [&_[role=combobox]]:pt-4",
}

export function Field({ id, label, error, children, className }: { id?: string; label: string; error?: string; children: React.ReactNode; className?: string }) {
  const variant = useVariant()
  if (variant === "apple" || variant === "shopify") {
    return (
      <div className={cn("relative grid content-start gap-1.5", FLOATING[variant], NO_PLACEHOLDER, className)}>
        <Label
          htmlFor={id}
          className={cn("pointer-events-none absolute left-3 z-10 text-xs font-normal text-muted-foreground", variant === "apple" ? "top-2" : "top-1.5")}
        >
          {label}
        </Label>
        {children}
        {error && <p className="text-destructive text-xs">{error}</p>}
      </div>
    )
  }
  return (
    <div className={cn("grid content-start gap-2", className)}>
      <Label htmlFor={id} className={variant === "combo" ? "font-normal text-muted-foreground" : "font-semibold"}>{label}</Label>
      {children}
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  )
}

// A titled group of fields. In the Shopify style it is a bordered box with a shaded inner panel,
// like Shopify's payment and billing boxes. Other styles show a plain section title.
export function NestBox({ title, aside, children }: { title?: string; aside?: React.ReactNode; children: React.ReactNode }) {
  const variant = useVariant()
  if (variant === "shopify") {
    return (
      <section className="overflow-hidden rounded-lg border">
        <div className="flex items-center justify-between gap-3 border-b bg-background px-4 py-3">
          <h3 className="text-sm font-semibold">{title}</h3>
          {aside}
        </div>
        <div className="grid gap-3 bg-muted/50 p-4">{children}</div>
      </section>
    )
  }
  return (
    <section>
      {title && <SectionTitle>{title}</SectionTitle>}
      <div className="grid gap-5">{children}</div>
    </section>
  )
}
