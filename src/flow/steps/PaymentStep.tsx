import { useEffect, useState } from "react"
import { Lock } from "lucide-react"
import { STATES } from "@/data/states"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Combobox } from "@/components/ui/combobox"
import { CardLogos, type Brand } from "../CardLogos"
import { Field, NestBox } from "../Field"
import { cn } from "@/lib/utils"
import { hasFilingStep, usesFloatingLabels, useVariant } from "@/prototype/variant"
import type { StepProps } from "../types"
import { EinSection, FilingSection } from "./CompanySections"

// Matches the live payment screen. The prototype does not send or keep card data.
// In production, replace the card fields with your payment provider's hosted fields.

function detectBrand(digits: string): Brand | null {
  if (/^4/.test(digits)) return "visa"
  if (/^(5[1-5]|2[2-7])/.test(digits)) return "mastercard"
  if (/^3[47]/.test(digits)) return "amex"
  if (/^(6011|65|64[4-9])/.test(digits)) return "discover"
  return null
}

// Groups digits as you type: 4-4-4-4, or 4-6-5 for Amex.
function formatCard(value: string) {
  const d = value.replace(/\D/g, "")
  if (detectBrand(d) === "amex") {
    const a = d.slice(0, 15)
    return [a.slice(0, 4), a.slice(4, 10), a.slice(10)].filter(Boolean).join(" ")
  }
  return d.slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ")
}

// MM / YY as you type. A first digit of 2-9 becomes 02-09. Backspace removes the slash cleanly.
function formatExpiry(value: string, prev: string) {
  let d = value.replace(/\D/g, "").slice(0, 4)
  if (value.length < prev.length && prev.endsWith(" / ") && !value.endsWith(" / ")) d = d.slice(0, 1)
  if (d.length === 1 && +d > 1) d = "0" + d
  if (d.length < 2) return d
  if (d.length === 2) return value.length > prev.length ? d + " / " : d
  return `${d.slice(0, 2)} / ${d.slice(2)}`
}
const COUNTRIES = [
  { code: "US", name: "United States" },
  { code: "CA", name: "Canada" },
]

function SecureBadge() {
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-700 py-1 pr-1 pl-3 text-[10px] leading-tight font-semibold tracking-wide text-white uppercase">
      <span className="text-right">
        Secure transaction
        <br />
        <span className="font-normal opacity-90">SSL encryption</span>
      </span>
      <span className="grid size-6 place-items-center rounded-full bg-white/15 ring-2 ring-white/80">
        <Lock className="size-3" />
      </span>
    </span>
  )
}

// Combo: one "Name on card" field. It splits into first and last name at the first space,
// so validation and the Account-name copy keep working.
function NameOnCard({ data, set, errors }: StepProps) {
  const joined = [data.payFirstName, data.payLastName].filter(Boolean).join(" ")
  const [raw, setRaw] = useState(joined)
  useEffect(() => {
    if (raw.trim().replace(/\s+/g, " ") !== joined) setRaw(joined)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [joined])
  const error = errors.payFirstName || errors.payLastName ? "Enter the name on the card" : undefined
  return (
    <Field id="cardName" label="Name on card" error={error}>
      <Input
        id="cardName"
        className="h-10"
        autoComplete="cc-name"
        value={raw}
        aria-invalid={!!error}
        onChange={(e) => {
          const v = e.target.value
          setRaw(v)
          const [, first = "", last = ""] = v.trim().match(/^(\S*)\s*(.*)$/) ?? []
          set("payFirstName", first)
          set("payLastName", last)
        }}
      />
    </Field>
  )
}

export function PaymentStep(props: StepProps) {
  const { data, set, errors } = props
  const variant = useVariant()
  const shopify = variant === "shopify"
  const combo = variant === "combo"
  // Apple, Shopify and Combo (narrow column) put the card number on its own line, with expiration and security code below it.
  const stacked = usesFloatingLabels(variant) || variant === "combo"
  const pair = shopify ? "grid gap-3 sm:grid-cols-2" : "grid gap-4 sm:grid-cols-2"
  return (
    <div className={shopify ? "grid gap-6" : "grid gap-8"}>
      {!hasFilingStep(variant) && (
        <>
          <FilingSection {...props} />
          <EinSection {...props} />
        </>
      )}

      <NestBox title={shopify ? "Credit card" : "Card"} aside={shopify ? <CardLogos /> : undefined}>
          {!combo && (
          <div className={pair}>
            <Field id="payFirst" label="First name" error={errors.payFirstName}>
              <Input id="payFirst" className="h-10" placeholder="Jane" autoComplete="cc-given-name" value={data.payFirstName} aria-invalid={!!errors.payFirstName} onChange={(e) => set("payFirstName", e.target.value)} />
            </Field>
            <Field id="payLast" label="Last name" error={errors.payLastName}>
              <Input id="payLast" className="h-10" placeholder="Doe" autoComplete="cc-family-name" value={data.payLastName} aria-invalid={!!errors.payLastName} onChange={(e) => set("payLastName", e.target.value)} />
            </Field>
          </div>
          )}

          <div className={combo ? "grid gap-x-4 gap-y-5 sm:grid-cols-2" : stacked ? pair : "grid gap-4 sm:grid-cols-[1fr_7.5rem_6.5rem]"}>
          <Field id="cardNumber" label="Card number" error={errors.cardNumber} className={cn(stacked && "sm:col-span-2")}>
            <div className="relative">
              <Input
                id="cardNumber"
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 5678 9012 3456"
                className={cn("h-10 pr-4", !shopify && "sm:pr-36")}
                value={data.cardNumber}
                aria-invalid={!!errors.cardNumber}
                onChange={(e) => set("cardNumber", formatCard(e.target.value))}
              />
              {!shopify && <CardLogos className="pointer-events-none absolute inset-y-0 right-2 hidden sm:flex" />}
            </div>
          </Field>
            <Field id="cardExpiry" label="Expiration date" error={errors.cardExpiry}>
              <Input id="cardExpiry" inputMode="numeric" autoComplete="cc-exp" placeholder="MM / YY" className="h-10" value={data.cardExpiry} aria-invalid={!!errors.cardExpiry} onChange={(e) => set("cardExpiry", formatExpiry(e.target.value, data.cardExpiry))} />
            </Field>
            <Field id="cardCvc" label="Security code" error={errors.cardCvc}>
              <Input id="cardCvc" inputMode="numeric" autoComplete="cc-csc" placeholder="123" maxLength={4} className="h-10" value={data.cardCvc} aria-invalid={!!errors.cardCvc} onChange={(e) => set("cardCvc", e.target.value.replace(/\D/g, ""))} />
            </Field>
          </div>
          {combo && <NameOnCard {...props} />}
      </NestBox>

      {combo ? (
        // Combo: country first, then address, apartment, and city, state and ZIP on one row.
        <NestBox title="Billing address">
          <Field id="country" label="Country/Region">
            <Combobox id="country" value={data.billingCountry} onValueChange={(v) => set("billingCountry", v)} options={COUNTRIES.map((c) => ({ value: c.code, label: c.name }))} />
          </Field>
          <Field id="addr" label="Address" error={errors.billingAddress}>
            <Input id="addr" className="h-10" autoComplete="address-line1" value={data.billingAddress} aria-invalid={!!errors.billingAddress} onChange={(e) => set("billingAddress", e.target.value)} />
          </Field>
          <Input aria-label="Apartment, suite, etc. (optional)" className="-mt-2 h-10" placeholder="Apartment, suite, etc. (optional)" autoComplete="address-line2" value={data.billingAddress2} onChange={(e) => set("billingAddress2", e.target.value)} />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field id="city" label="City" error={errors.billingCity}>
              <Input id="city" className="h-10" autoComplete="address-level2" value={data.billingCity} aria-invalid={!!errors.billingCity} onChange={(e) => set("billingCity", e.target.value)} />
            </Field>
            <Field id="bstate" label="State" error={errors.billingState}>
              <Combobox id="bstate" value={data.billingState} onValueChange={(v) => set("billingState", v)} options={STATES.map((s) => ({ value: s.code, label: s.name }))} placeholder="Select" aria-invalid={!!errors.billingState} />
            </Field>
            <Field id="zip" label="ZIP code" error={errors.billingZip}>
              <Input id="zip" className="h-10" autoComplete="postal-code" value={data.billingZip} aria-invalid={!!errors.billingZip} onChange={(e) => set("billingZip", e.target.value)} />
            </Field>
          </div>
        </NestBox>
      ) : (
      <NestBox title="Billing address">
          <Field id="addr" label="Street address" error={errors.billingAddress}>
            <Input id="addr" className="h-10" placeholder="123 Main St" autoComplete="address-line1" value={data.billingAddress} aria-invalid={!!errors.billingAddress} onChange={(e) => set("billingAddress", e.target.value)} />
          </Field>
          <Input aria-label="Address line 2" className={cn("h-10", !shopify && "-mt-2", stacked && "h-12", variant === "apple" && "h-14 rounded-xl text-base")} placeholder="Apartment, suite or unit" autoComplete="address-line2" value={data.billingAddress2} onChange={(e) => set("billingAddress2", e.target.value)} />
          <div className={pair}>
            <Field id="city" label="City" error={errors.billingCity}>
              <Input id="city" className="h-10" autoComplete="address-level2" value={data.billingCity} aria-invalid={!!errors.billingCity} onChange={(e) => set("billingCity", e.target.value)} />
            </Field>
            <Field id="bstate" label="State" error={errors.billingState}>
              <Combobox id="bstate" value={data.billingState} onValueChange={(v) => set("billingState", v)} options={STATES.map((s) => ({ value: s.code, label: s.name }))} placeholder="Select a state" aria-invalid={!!errors.billingState} />
            </Field>
            <Field id="zip" label="ZIP or postal code" error={errors.billingZip}>
              <Input id="zip" className="h-10" autoComplete="postal-code" value={data.billingZip} aria-invalid={!!errors.billingZip} onChange={(e) => set("billingZip", e.target.value)} />
            </Field>
            <Field id="country" label="Country">
              <Combobox id="country" value={data.billingCountry} onValueChange={(v) => set("billingCountry", v)} options={COUNTRIES.map((c) => ({ value: c.code, label: c.name }))} />
            </Field>
          </div>
      </NestBox>
      )}

      <section>
        <Label htmlFor="differentContact" className="flex cursor-pointer items-center gap-3 font-normal">
          <Checkbox id="differentContact" checked={data.differentContactAddress} onCheckedChange={(v) => set("differentContactAddress", v === true)} />
          Use a different address for my account contact information
        </Label>
      </section>

      {data.differentContactAddress && (
        <NestBox title="Account contact address">
            <Field id="cCountry" label="Country">
              <Combobox id="cCountry" value={data.contactCountry} onValueChange={(v) => set("contactCountry", v)} options={COUNTRIES.map((c) => ({ value: c.code, label: c.name }))} />
            </Field>
            <Field id="cAddr" label="Mailing address" error={errors.contactAddress}>
              <Input id="cAddr" className="h-10" placeholder="123 Main St" autoComplete="shipping address-line1" value={data.contactAddress} aria-invalid={!!errors.contactAddress} onChange={(e) => set("contactAddress", e.target.value)} />
            </Field>
            <Input aria-label="Mailing address line 2" className={cn("h-10", !shopify && "-mt-2", stacked && "h-12", variant === "apple" && "h-14 rounded-xl text-base")} placeholder="Apartment, suite or unit" autoComplete="shipping address-line2" value={data.contactAddress2} onChange={(e) => set("contactAddress2", e.target.value)} />
            <div className={shopify ? "grid gap-3 sm:grid-cols-3" : "grid gap-4 sm:grid-cols-3"}>
              <Field id="cCity" label="City" error={errors.contactCity}>
                <Input id="cCity" className="h-10" autoComplete="shipping address-level2" value={data.contactCity} aria-invalid={!!errors.contactCity} onChange={(e) => set("contactCity", e.target.value)} />
              </Field>
              <Field id="cState" label="State" error={errors.contactState}>
                <Combobox id="cState" value={data.contactState} onValueChange={(v) => set("contactState", v)} options={STATES.map((st) => ({ value: st.code, label: st.name }))} placeholder="Select a state" aria-invalid={!!errors.contactState} />
              </Field>
              <Field id="cZip" label="ZIP or postal code" error={errors.contactZip}>
                <Input id="cZip" className="h-10" autoComplete="shipping postal-code" value={data.contactZip} aria-invalid={!!errors.contactZip} onChange={(e) => set("contactZip", e.target.value)} />
              </Field>
            </div>
        </NestBox>
      )}

      {!combo && (
        <div>
          <SecureBadge />
        </div>
      )}
    </div>
  )
}
