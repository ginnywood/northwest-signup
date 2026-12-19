import * as React from "react"

// Checkout styles to compare in the prototype. Pick one with the Prototype settings button.
export type Variant = "default" | "columbia" | "apple" | "shopify" | "combo"

export const VARIANTS: { value: Variant; label: string; description: string }[] = [
  { value: "default", label: "Northwest", description: "Stepper, with the order summary on the right" },
  { value: "columbia", label: "Columbia", description: "Numbered sections that open one at a time" },
  { value: "apple", label: "Apple", description: "One white column, summary above the button" },
  { value: "shopify", label: "Shopify", description: "Summary pane on the right, nested fields" },
  { value: "combo", label: "Combo", description: "Columbia sections with a dot stepper and a Filing step" },
]

const STORAGE_KEY = "nw-prototype-variant"

const VariantContext = React.createContext<Variant>("default")
export const VariantProvider = VariantContext.Provider
export const useVariant = () => React.useContext(VariantContext)

// Combo has its own Filing step; the other styles show filing speed and EIN at the top of Payment.
export const hasFilingStep = (v: Variant) => v === "combo"

// Apple and Shopify put the label inside the field box.
export const usesFloatingLabels = (v: Variant) => v === "apple" || v === "shopify"

// "Fill form" on or off, kept in this browser like the style.
export function useStoredFlag(key: string) {
  const [on, setOn] = React.useState(() => {
    try {
      return localStorage.getItem(key) === "1"
    } catch {
      return false
    }
  })
  const change = (v: boolean) => {
    setOn(v)
    try {
      localStorage.setItem(key, v ? "1" : "0")
    } catch {
      // Storage can be off; the setting still applies until reload.
    }
  }
  return [on, change] as const
}

// The chosen style is kept in this browser, so a reload keeps it.
export function useStoredVariant() {
  const [variant, setVariant] = React.useState<Variant>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Variant | null
      return saved && VARIANTS.some((v) => v.value === saved) ? saved : "default"
    } catch {
      return "default"
    }
  })
  const choose = (v: Variant) => {
    setVariant(v)
    try {
      localStorage.setItem(STORAGE_KEY, v)
    } catch {
      // Storage can be off (private mode, sandboxed preview). The choice still applies until reload.
    }
  }
  return [variant, choose] as const
}
