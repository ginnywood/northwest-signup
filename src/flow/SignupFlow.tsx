import { useEffect, useRef, useState, type ReactElement } from "react"
import { MessageSquare } from "lucide-react"
import { Portal } from "@/portal/Portal"
import { FAB_CLASS, PrototypeSettings } from "@/prototype/PrototypeSettings"
import { fillStep } from "@/prototype/sampleFill"
import { hasFilingStep, useStoredFlag, useStoredVariant, VariantProvider, type Variant } from "@/prototype/variant"
import { stepsFor, type StepId } from "./steps"
import { AppleLayout } from "./layouts/AppleLayout"
import { ColumbiaLayout } from "./layouts/ColumbiaLayout"
import { ComboLayout } from "./layouts/ComboLayout"
import { HelpMenu } from "./HelpMenu"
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
  combo: ComboLayout,
}

const ACCOUNT_FIELDS: (keyof FlowData)[] = ["firstName", "lastName", "phone", "email", "password", "confirmPassword"]
const PAYMENT_FIELDS: (keyof FlowData)[] = ["payFirstName", "payLastName", "cardNumber", "cardExpiry", "cardCvc", "billingAddress", "billingCity", "billingState", "billingZip"]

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
// separateFiling: the style has its own Filing step, so the EIN choice is checked there instead of on Payment.
function validate(step: StepId, d: FlowData, separateFiling: boolean): Errors {
  const e: Errors = {}
  const need = (k: keyof FlowData, msg = "Type a value") => { if (!String(d[k]).trim()) e[k] = msg }
  if (step === "company") {
    need("companyName", "Enter company name")
    need("stateCode", "Select a state")
  }
  if (step === "filing" || (step === "payment" && !separateFiling)) {
    if (d.einEnabled && !d.einOption) e.einOption = "Select an option"
  }
  if (step === "account") {
    ACCOUNT_FIELDS.forEach((k) => need(k))
    if (d.phone && d.phone.replace(/\D/g, "").length !== 10) e.phone = "Type a 10-digit phone number"
    if (d.email && !/^\S+@\S+\.\S+$/.test(d.email)) e.email = "Type a correct email address"
    if (d.password && !passwordRulesMet("password", d.password, d.confirmPassword)) e.password = PASSWORD_RULES_ERROR
    if (d.confirmPassword && !passwordRulesMet("confirmPassword", d.password, d.confirmPassword)) e.confirmPassword = PASSWORD_RULES_ERROR
  }
  if (step === "payment") {
    PAYMENT_FIELDS.forEach((k) => need(k))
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
  const steps = stepsFor(variant)
  const separateFiling = hasFilingStep(variant)
  const check = (i: number) => validate(steps[i].id, data, separateFiling)

  // Combo checks EIN filing by default: once per signup, the first time Combo is on.
  const einDefaulted = useRef(false)
  useEffect(() => {
    if (variant !== "combo" || einDefaulted.current) return
    einDefaulted.current = true
    // Combo: EIN on by default, and no state chosen for the person.
    setData((d) => ({ ...d, ...(d.einEnabled ? {} : { einEnabled: true, einOption: "ssn" }), ...(d.stateCode === initialData.stateCode && !d.companyName ? { stateCode: "" } : {}) }))
  }, [variant, data])

  // Styles have different numbers of steps: keep the current step in range after a style change.
  useEffect(() => {
    if (step > steps.length - 1) setStep(steps.length - 1)
  }, [step, steps.length])
  const [fillForm, setFillForm] = useStoredFlag("nw-prototype-fill")

  // Prototype "Fill form": fill the empty fields on the screen you are on, and on each screen you go to.
  useEffect(() => {
    if (!fillForm || portalData) return
    setData((d) => fillStep(steps[Math.min(step, steps.length - 1)].id, d))
    setErrors({})
  }, [fillForm, step, portalData, variant])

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

  const valid = steps.map((_, i) => Object.keys(check(i)).length === 0)
  const isLast = step === steps.length - 1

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
      const e = check(i)
      if (Object.keys(e).length) return goTo(i, e)
    }
    goTo(target)
  }

  const onContinue = () => {
    const e = check(step)
    if (Object.keys(e).length) return setErrors(e)
    if (!isLast) return goTo(step + 1)
    // Steps can be skipped with the stepper, so check all steps before the order goes through.
    const firstInvalid = valid.findIndex((v) => !v)
    if (firstInvalid !== -1) return goTo(firstInvalid, check(firstInvalid))
    setPortalData(data)
    window.scrollTo({ top: 0 })
  }

  // After "Place order", the person lands on the account portal home.
  // "Start a company" in the portal's Services menu: a fresh signup on the first step.
  const startCompany = () => {
    setPortalData(null)
    einDefaulted.current = false
    setData(initialData)
    setErrors({})
    setStep(0)
    window.scrollTo({ top: 0 })
  }

  const settings = <PrototypeSettings variant={variant} onChange={setVariant} fill={fillForm} onFillChange={setFillForm} />

  // Combo and the portal use an SF Pro–like font (see --font-apple in index.css).
  useEffect(() => {
    document.documentElement.classList.toggle("font-apple", variant === "combo" || !!portalData)
  }, [variant, portalData])

  if (portalData) return <Portal data={portalData} onStartCompany={startCompany} settings={settings} />

  const Layout = LAYOUTS[variant]

  return (
    <VariantProvider value={variant}>
      <Layout
        steps={steps}
        step={Math.min(step, steps.length - 1)}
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
        {variant === "combo" ? (
          <HelpMenu />
        ) : (
          <button className={FAB_CLASS}>
            <MessageSquare className="size-5 fill-current" /> Ask Mark
          </button>
        )}
      </div>
    </VariantProvider>
  )
}
