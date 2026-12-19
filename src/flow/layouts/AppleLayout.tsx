import logo from "@/assets/northwest-logo.svg"
import { BRAND, SUPPORT_PHONE } from "@/data/config"
import { Button } from "@/components/ui/button"
import { CollapsibleSummary } from "../CollapsibleSummary"
import { TermsNote } from "../OrderSummary"
import type { LayoutProps } from "./types"

// Apple style: an all-white page, one left-aligned column, no stepper.
// The order summary is collapsed above the main button, which comes at the end of the content.
export function AppleLayout({ steps, step, data, set, errors, isLast, onContinue, onBack, onLogoClick }: LayoutProps) {
  const StepComponent = steps[step].Component
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b">
        <div className="mx-auto flex h-12 max-w-[980px] items-center justify-between px-6">
          <a
            href="#"
            aria-label={`${BRAND} account home`}
            onClick={(e) => {
              e.preventDefault()
              onLogoClick()
            }}
          >
            <img src={logo} alt={BRAND} className="h-5 w-auto" />
          </a>
          <p className="text-xs">
            <span className="hidden sm:inline">Questions? Call </span>
            <a href={`tel:+1${SUPPORT_PHONE.replace(/\D/g, "")}`} className="text-link hover:underline">{SUPPORT_PHONE}</a>
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-[980px] px-6">
        <div className="border-b py-4">
          <p className="text-2xl font-semibold tracking-tight">Start a new company</p>
        </div>
        <main className="max-w-xl pt-12 pb-32">
          <h1 className="mb-10 text-4xl font-semibold tracking-tight sm:text-5xl">{steps[step].title}</h1>
          <StepComponent data={data} set={set} errors={errors} />

          <CollapsibleSummary data={data} className="mt-12" />

          <div className="mt-6 grid gap-3">
            <Button className="h-14 w-full rounded-xl text-base font-semibold" onClick={onContinue}>
              {isLast ? "Place order" : `Continue to ${steps[step + 1].title.toLowerCase()}`}
            </Button>
            {isLast && <TermsNote />}
            {step > 0 && (
              <button className="text-link w-fit text-sm hover:underline" onClick={onBack}>
                Back to {steps[step - 1].title.toLowerCase()}
              </button>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
