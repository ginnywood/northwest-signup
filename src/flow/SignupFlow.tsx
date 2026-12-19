import { useEffect, useState, type ReactElement } from "react"
import { MessageSquare } from "lucide-react"
import { Portal } from "@/portal/Portal"
import { FAB_CLASS, PrototypeSettings } from "@/prototype/PrototypeSettings"
import { fillStep } from "@/prototype/sampleFill"
import { useStoredFlag, useStoredVariant, VariantProvider, type Variant } from "@/prototype/variant"
import { STEPS } from "./FlowStepper"
import { AppleLayout } from "./layouts/AppleLayout"
import { ColumbiaLayout } from "./layouts/ColumbiaLayout"
import { DefaultLayout } from "./layouts/DefaultLayout"
import { ShopifyLayout } from "./layouts/ShopifyLayout"
import type { LayoutProps } from "./layouts/types"
import { PASSWORD_RULES_ERROR, passwordRulesMet } from "./password"
import { demoData, initialData, type Errors, type FlowData } from "./types"

const LAYOUTS: Record<Variant, (p: LayoutProps) => ReactElement> = {
  default: DefaultLayout,
  columbia: ColumbiaLayout,
  apple: AppleLayout,
  shopify: ShopifyLayout,
}

const STEP_FIELDS: (keyof FlowData)[][] = [
  ["companyName", "stateCode"],
  ["firstName", "lastName", "phone", "email", "password", "confirmPassword"],
  ["payFirstName", "payLastName", "cardNumber", "cardExpiry", "cardCvc", "billingAddress", "billingCity", "billingState", "billingZip"],
]

// MM / YY, a real month, and not in the past.
function validExpiry(v: string) {
  const m = v.match(/^(\d{2}) \/ (\d{2})$/)
  if (!m) return false
  const month = +m[1], year = 2000 + +m[2]
  if (month < 1 || month > 12) return false
  const now = new Date()
  return year > now.getFullYear() || (year === now.getFullYear() && month >= now.getMonth() + 1)
}

// Error text follows ASD-STE100: short, active, one instruction. No period on single-line text.
function validate(step: number, d: FlowData): Errors {
  const e: Errors = {}
  const need = (k: keyof FlowData, msg = "Type a value") => { if (!String(d[k]).trim()) e[k] = msg }
  if (step === 0) {
    need("companyName", "Enter company name")
    need("stateCode", "Select a state")
  }
  if (step === 1) {
    STEP_FIELDS[1].forEach((k) => need(k))
    if (d.phone && d.phone.replace(/\D/g, "").length !== 10) e.phone = "Type a 10-digit phone number"
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Type a correct email address"
    if (d.password && !passwordRulesMet("password", d.password, d.confirmPassword)) e.password = PASSWORD_RULES_ERROR
    if (d.confirmPassword && !passwordRulesMet("confirmPassword", d.password, d.confirmPassword)) e.confirmPassword = PASSWORD_RULES_ERROR
  }
  if (step === 2) {
    if (d.einEnabled && !d.einOption) e.einOption = "Select an option"
    STEP_FIELDS[2].forEach((k) => need(k))
    if (d.cardExpiry && !validExpiry(d.cardExpiry)) e.cardExpiry = "Type a correct expiration date"
    need("billingState", "Select a state")
    const digits = d.cardNumber.replace(/\D/g, "")
    if (digits && (digits.length < 15 || digits.length > 16)) e.cardNumber = "Type a correct card number"
    if (d.cardCvc && !/^\d{3,4}$/.test(d.cardCvc)) e.cardCvc = "Type 3 or 4 digits"
    if (d.differentContactAddress) {
      ;(["contactAddress", "contactCity", "contactZip"] as const).forEach((k) => need(k))
      need("contactState", "Select a state")
    }
  }
  return e
}

export function SignupFlow() {
  const [step, setStep] = useState(0)
  const [data, setData] = useState<FlowData>(initialData)
  const [errors, setErrors] = useState<Errors>({})
  // The portal shows the order just placed, or the sample company when you click the logo.
  const [portalData, setPortalData] = useState<FlowData | null>(null)
  const [variant, setVariant] = useStoredVariant()
  const [fillForm, setFillForm] = useStoredFlag("nw-prototype-fill")

  // Prototype "Fill form": fill the empty fields on the screen you are on, and on each screen you go to.
  useEffect(() => {
    if (!fillForm || portalData) return
    setData((d) => fillStep(step, d))
    setErrors({})
  }, [fillForm, step, portalData])

  // Payment name copies the Account name until the person edits it on the Payment step.
  const MIRROR: Partial<Record<keyof FlowData, keyof FlowData>> = { firstName: "payFirstName", lastName: "payLastName" }

  const set = <K extends keyof FlowData>(key: K, value: FlowData[K]) => {
    setData((d) => {
      const next = { ...d, [key]: value }
      const mirror = MIRROR[key]
      if (mirror && d[mirror] === d[key]) Object.assign(next, { [mirror]: value })
      return next
    })
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const valid = STEPS.map((_, i) => Object.keys(validate(i, data)).length === 0)
  const isLast = step === STEPS.length - 1

  const goTo = (i: number, keepErrors?: Errors) => {
    setErrors(keepErrors ?? {})
    setStep(i)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  // Stepper clicks: going back is always allowed. Going forward checks each step before the target,
  // and stops at the first one with missing required fields, with its errors shown.
  const selectStep = (target: number) => {
    if (target <= step) return goTo(target)
    for (let i = 0; i < target; i++) {
      const e = validate(i, data)
      if (Object.keys(e).length) return goTo(i, e)
    }
    goTo(target)
  }

  const onContinue = () => {
    const e = validate(step, data)
    if (Object.keys(e).length) return setErrors(e)
    if (!isLast) return goTo(step + 1)
    // Steps can be skipped with the stepper, so check all steps before the order goes through.
    const firstInvalid = valid.findIndex((v) => !v)
    if (firstInvalid !== -1) return goTo(firstInvalid, validate(firstInvalid, data))
    setPortalData(data)
    window.scrollTo({ top: 0 })
  }

  // After "Place order", the person lands on the account portal home.
  // "Start a company" in the portal's Services menu: a fresh signup on the first step.
  const startCompany = () => {
    setPortalData(null)
    setData(initialData)
    setErrors({})
    setStep(0)
    window.scrollTo({ top: 0 })
  }

  const settings = <PrototypeSettings variant={variant} onChange={setVariant} fill={fillForm} onFillChange={setFillForm} />

  if (portalData) return <Portal data={portalData} onStartCompany={startCompany} settings={settings} />

  const Layout = LAYOUTS[variant]

  return (
    <VariantProvider value={variant}>
      <Layout
        step={step}
        data={data}
        set={set}
        errors={errors}
        valid={valid}
        isLast={isLast}
        onContinue={onContinue}
        onBack={() => goTo(Math.max(0, step - 1))}
        selectStep={selectStep}
        onLogoClick={() => {
          setPortalData(demoData)
          window.scrollTo({ top: 0 })
        }}
      />
      {/* Floating buttons, lower right: Prototype settings, then Ask Mark. */}
      <div className="fixed right-6 bottom-6 z-40 flex items-end gap-3">
        {settings}
        <button className={FAB_CLASS}>
          <MessageSquare className="size-5 fill-current" /> Ask Mark
        </button>
      </div>
    </VariantProvider>
  )
}
