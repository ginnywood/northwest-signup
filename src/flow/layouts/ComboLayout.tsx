import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Header } from "../Header"
import { CollapsibleSummary } from "../CollapsibleSummary"
import { TermsNote } from "../OrderSummary"
import type { LayoutProps } from "./types"

// Combo style: one section at a time (no previews of the other steps), no stepper,
// lighter field borders without shadows, and one narrow centered column. The order summary is collapsed
// at the end of the section (Apple treatment). Back (tertiary) is on the left, the primary button on the right.
export function ComboLayout({ steps, step, data, set, errors, isLast, onContinue, onBack, onLogoClick }: LayoutProps) {
  return (
    <div className="min-h-screen bg-white [&_[data-slot=input]]:border-border [&_[data-slot=input]]:shadow-none [&_[role=combobox]]:border-border [&_[role=combobox]]:shadow-none">
      <Header onLogoClick={onLogoClick} compact minimal />
      <main className="mx-auto max-w-[640px] px-6 pt-4 pb-24">
        <h1 className="text-2xl font-bold tracking-tight">Start a company</h1>
        {(() => {
          const { id, title, Component } = steps[step]
          return (
            <section key={id} className="mt-8" aria-labelledby={`combo-${id}`}>
              <h2 id={`combo-${id}`} className="mb-6 text-xl font-bold tracking-tight">{title}</h2>
              <Component data={data} set={set} errors={errors} />
              <CollapsibleSummary data={data} className="mt-8" />
              <div className="mt-6 flex items-center justify-between gap-4">
                {step > 0 ? (
                  <Button variant="ghost" size="lg" className="-ml-3 h-11 px-3 font-semibold" onClick={onBack}>
                    <ChevronLeft className="size-4" />
                    Back
                  </Button>
                ) : <span />}
                <Button size="lg" className="h-11 w-fit px-6 font-semibold" onClick={onContinue}>
                  {isLast ? "Place order" : `Continue to ${steps[step + 1].title.toLowerCase()}`}
                </Button>
              </div>
              {isLast && <div className="mt-3 text-right"><TermsNote /></div>}
            </section>
          )
        })()}
      </main>
    </div>
  )
}
