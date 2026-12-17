import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Combobox } from "@/components/ui/combobox"
import { Field } from "../Field"
import type { StepProps } from "../types"

function generatePassword() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%"
  return Array.from(crypto.getRandomValues(new Uint32Array(16)), (n) => chars[n % chars.length]).join("")
}

const PHONE_COUNTRIES = [
  { value: "us", label: "🇺🇸 +1", keywords: ["United States", "USA"] },
  { value: "ca", label: "🇨🇦 +1", keywords: ["Canada"] },
  { value: "gb", label: "🇬🇧 +44", keywords: ["United Kingdom", "UK"] },
]

// US format as you type: (509) 768-2249
export function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").replace(/^1(?=\d{10})/, "").slice(0, 10)
  if (d.length < 4) return d
  if (d.length < 7) return `(${d.slice(0, 3)}) ${d.slice(3)}`
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`
}

export function AccountStep({ data, set, errors }: StepProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [phoneCountry, setPhoneCountry] = useState("us")
  return (
    <section>
      <p className="-mt-4 mb-6 text-sm">We keep your data private</p>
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
          <div className="flex">
            <Combobox
              aria-label="Country code"
              value={phoneCountry}
              onValueChange={setPhoneCountry}
              options={PHONE_COUNTRIES}
              className="w-auto rounded-r-none border-r-0"
              contentClassName="w-56"
            />
            <Input id="phone" type="tel" className="h-10 rounded-l-none" autoComplete="tel-national" value={data.phone} aria-invalid={!!errors.phone} placeholder="(555) 555-5555" onChange={(e) => set("phone", formatPhone(e.target.value))} />
          </div>
        </Field>
        <Field id="email" label="Email address" error={errors.email}>
          <Input id="email" type="email" className="h-10" autoComplete="email" value={data.email} aria-invalid={!!errors.email} onChange={(e) => set("email", e.target.value)} />
        </Field>
        <Field id="password" label="Password" error={errors.password}>
          <div className="flex">
            <Input id="password" type={showPassword ? "text" : "password"} className="h-10 rounded-r-none" autoComplete="new-password" value={data.password} aria-invalid={!!errors.password} onChange={(e) => set("password", e.target.value)} />
            <Button
              type="button"
              variant="outline"
              className="h-10 w-28 rounded-l-none border-l-0 text-xs"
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
        <Field id="confirm" label="Re-enter password" error={errors.confirmPassword}>
          <Input id="confirm" type="password" className="h-10" autoComplete="new-password" value={data.confirmPassword} aria-invalid={!!errors.confirmPassword} onChange={(e) => set("confirmPassword", e.target.value)} />
        </Field>
      </div>
    </section>
  )
}
