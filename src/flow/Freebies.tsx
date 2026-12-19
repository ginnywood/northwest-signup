import { Globe, Mail, MapPin, MonitorSmartphone, Phone, ShieldCheck } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const FREEBIES = [
  { icon: Globe, label: "Domain name" },
  { icon: MonitorSmartphone, label: "Open-source website" },
  { icon: Mail, label: "Business email" },
  { icon: Phone, label: "Phone line" },
  { icon: MapPin, label: "Business address" },
  { icon: ShieldCheck, label: "Brand protection" },
]

// The list alone, for styles that put it inside another panel (Apple, Shopify).
export function FreebiesList({ className }: { className?: string }) {
  return (
    <ul className={className ?? "grid gap-3"}>
      {FREEBIES.map(({ icon: Icon, label }) => (
        <li key={label} className="flex items-center gap-3 text-sm">
          <span className="grid size-8 place-items-center rounded-md bg-accent text-muted-foreground"><Icon className="size-4" /></span>
          {label}
        </li>
      ))}
    </ul>
  )
}

export function Freebies() {
  return (
    <Card className="gap-4 rounded-2xl border-0 shadow-none">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Free with your company</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="grid gap-3">
          {FREEBIES.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 text-sm">
              <span className="grid size-8 place-items-center rounded-md bg-accent text-muted-foreground"><Icon className="size-4" /></span>
              {label}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  )
}
