import * as React from "react"
import { Label } from "@/components/ui/label"
import { cn } from "@/lib/utils"

export function SectionTitle({ children, sub, className }: { children: React.ReactNode; sub?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("mb-4", className)}>
      <h3 className="text-base font-bold tracking-tight">{children}</h3>
      {sub && <p className="mt-1 text-sm">{sub}</p>}
    </div>
  )
}

export function Field({ id, label, error, children, className }: { id?: string; label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("grid content-start gap-2", className)}>
      <Label htmlFor={id} className="font-semibold">{label}</Label>
      {children}
      {error && <p className="text-destructive text-xs">{error}</p>}
    </div>
  )
}
