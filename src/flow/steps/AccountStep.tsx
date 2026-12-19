import { useState } from "react"
import { Check, Circle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Combobox } from "@/components/ui/combobox"
import { Field } from "../Field"
import { PASSWORD_RULES, PASSWORD_RULES_ERROR, generatePassword } from "../password"
import type { StepProps } from "../types"
import { usesFloatingLabels, useVariant } from "@/prototype/variant"
import { cn } from "@/lib/utils"

const PHONE_COUNTRIES = [
  { value: "us", label: "🇺🇸 +1", keywords: ["United States", "USA"] },
  { value: "ca", label: "🇨🇦 +1", keywords: ["Canada"] },
  { value: "gb", label: "🇬🇧 +44", keywords: ["United Kingdom", "UK"] },
]

// Inside-the-field selector (Apple, Shopify, Combo): the closed field shows only the flag;
// the menu lists country names and codes, and typing a country name jumps to it.
const PHONE_COUNTRIES_INSIDE = [
  { value: "us", label: "🇺🇸 United States +1", short: "🇺🇸", keywords: ["United States", "USA"] },
  { value: "ca", label: "🇨🇦 Canada +1", short: "🇨🇦", keywords: ["Canada"] },
  { value: "gb", label: "🇬🇧 United Kingdom +44", short: "🇬🇧", keywords: ["United Kingdom", "UK"] },
]

// US format as you type: (509) 768-2249
export function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10)
  if (d.length < 4) return d
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

export function AccountStep({ data, set, errors }: StepProps) {
  // The password shows by default. A rule turns red only after you leave its field with a value that breaks it
  // (or after Continue). Until then the list is light grey, and each rule gets a check as you meet it.
  const [showPassword, setShowPassword] = useState(true)
  const [left, setLeft] = useState({ password: false, confirmPassword: false })
  const ruleState = (r: (typeof PASSWORD_RULES)[number]) => {
    if (r.met(data.password, data.confirmPassword)) return "met"
    const value = r.field === "password" ? data.password : data.confirmPassword
    const flagged = left[r.field] || errors[r.field] === PASSWORD_RULES_ERROR
    return value && flagged ? "broken" : "todo"
  }
  const broken = (field: "password" | "confirmPassword") =>
    PASSWORD_RULES.some((r) => r.field === field && ruleState(r) === "broken")
  const requiredError = (field: "password" | "confirmPassword") =>
    errors[field] && errors[field] !== PASSWORD_RULES_ERROR ? errors[field] : undefined
  const [phoneCountry, setPhoneCountry] = useState("us")
  const variant = useVariant()
  // Combo: the phone country selector and the Generate/Show button sit inside their fields on the right,
  // there is no privacy line, and the password rules show only once you start typing a password.
  const combo = variant === "combo"
  const floating = usesFloatingLabels(variant) || combo
  return (
    <section>
      {!combo && <p className="-mt-4 mb-6 text-sm">We keep your data private.</p>}
      <div className="grid gap-5">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="first" label="First name" error={errors.firstName}>
            <Input id="first" className="h-10" autoComplete="given-name" value={data.firstName} aria-invalid={!!errors.firstName} onChange={(e) => set("firstName", e.target.value)} />
          </Field>
          <Field id="last" label="Last name" error={errors.lastName}>
            <Input id="last" className="h-10" autoComplete="family-name" value={data.lastName} aria-invalid={!!errors.lastName} onChange={(e) => set("lastName", e.target.value)} />
          </Field>
        </div>
        <Field id="phone" label="Phone number" error={errors.phone}>
          {floating ? (
            // Apple, Shopify and Combo: the number first, with the country selector inside the field on the right.
            <div className="relative">
              <Input id="phone" type="tel" className="h-10 pr-20" autoComplete="tel-national" value={data.phone} aria-invalid={!!errors.phone} placeholder="(555) 555-5555" onChange={(e) => set("phone", formatPhone(e.target.value))} />
              <div className="absolute inset-y-1 right-1 flex items-center [&_[role=combobox]]:h-full! [&_[role=combobox]]:border-0! [&_[role=combobox]]:py-0! [&_[role=combobox]]:text-base [&_[role=combobox]]:leading-none [&_[role=combobox]]:shadow-none">
                <Combobox aria-label="Country code" tabIndex={-1} value={phoneCountry} onValueChange={setPhoneCountry} options={PHONE_COUNTRIES_INSIDE} className="w-auto" contentClassName="w-60" />
              </div>
            </div>
          ) : (
          <div className="flex">
            <Combobox
              aria-label="Country code"
              tabIndex={-1}
              value={phoneCountry}
              onValueChange={setPhoneCountry}
              options={PHONE_COUNTRIES}
              className="w-auto rounded-r-none border-r-0"
              contentClassName="w-56"
            />
            <Input id="phone" type="tel" className="h-10 rounded-l-none" autoComplete="tel-national" value={data.phone} aria-invalid={!!errors.phone} placeholder="(555) 555-5555" onChange={(e) => set("phone", formatPhone(e.target.value))} />
          </div>
          )}
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <Input id="email" type="email" className="h-10" autoComplete="email" value={data.email} aria-invalid={!!errors.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field id="password" label="Password" error={requiredError("password")}>
          <div className={combo ? "relative" : "flex"}>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              className={combo ? "h-10 pr-24" : "h-10 rounded-r-none"}
              autoComplete="new-password"
              aria-describedby="password-rules"
              value={data.password}
              aria-invalid={!!requiredError("password") || broken("password")}
              onChange={(e) => set("password", e.target.value)}
              onBlur={() => setLeft((l) => ({ ...l, password: true }))}
            />
            <Button
              type="button"
              variant={combo ? "ghost" : "outline"}
              className={combo ? "absolute inset-y-1 right-1 h-auto! px-3 text-xs" : "h-10 w-28 rounded-l-none border-l-0 text-xs"}
              aria-pressed={data.password ? showPassword : undefined}
              onClick={() => {
                if (data.password) return setShowPassword((s) => !s)
                const p = generatePassword()
                set("password", p)
                set("confirmPassword", p)
                setShowPassword(true)
              }}
            >
              {!data.password ? "Generate" : showPassword ? "Hide" : "Show"}
            </Button>
          </div>
        </Field>
        <Field id="confirm" label="Re-enter password">
          <Input
            id="confirm"
            type={showPassword ? "text" : "password"}
            className="h-10"
            autoComplete="new-password"
            aria-describedby="password-rules"
            value={data.confirmPassword}
            aria-invalid={!!requiredError("confirmPassword") || broken("confirmPassword")}
            onChange={(e) => set("confirmPassword", e.target.value)}
            onBlur={() => setLeft((l) => ({ ...l, confirmPassword: true }))}
          />
          {requiredError("confirmPassword") && <p className="text-destructive text-xs">{requiredError("confirmPassword")}</p>}
          {(!combo || (data.password && !PASSWORD_RULES.every((r) => ruleState(r) === "met"))) && (
          <ul id="password-rules" aria-label="Password rules" className="mt-1 grid gap-1 text-xs text-muted-foreground">
            {PASSWORD_RULES.map((r) => {
              const state = ruleState(r)
              return (
                <li key={r.id} className={cn("flex items-center gap-1.5", state === "broken" && "text-destructive")}>
                  {state === "met" ? (
                    <Check className="size-3.5 text-emerald-600" strokeWidth={3} />
                  ) : state === "broken" ? (
                    <X className="size-3.5" strokeWidth={3} />
                  ) : (
                    <Circle className="size-3.5" />
                  )}
                  {r.label}
                  <span className="sr-only">{state === "met" ? "(done)" : state === "broken" ? "(not met)" : ""}</span>
                </li>
              )
            })}
          </ul>
          )}
        </Field>
      </div>
    </section>
  )
}
