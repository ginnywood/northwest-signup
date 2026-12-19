import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Header } from "../Header"
import { CollapsibleSummary } from "../CollapsibleSummary"
import { TermsNote } from "../OrderSummary"
import type { LayoutProps } from "./types"

// Low-contrast dots, one per section, under the title. Each dot opens its section.
function DotStepper({ steps, step, valid, selectStep }: Pick<LayoutProps, "steps" | "step" | "valid" | "selectStep">) {
  return (
    <nav aria-label="Steps" className="mt-3 flex gap-2.5">
      {steps.map((s, i) => {
        const done = i !== step && valid.slice(0, i + 1).every(Boolean)
        return (
          <button
            key={s.id}
            aria-label={`${s.title}${i === step ? " (current step)" : done ? " (done)" : ""}`}
            aria-current={i === step ? "step" : undefined}
            onClick={() => selectStep(i)}
            className={cn(
              "size-2 rounded-full transition-colors",
              i === step ? "bg-foreground/45" : done ? "bg-foreground/25" : "bg-foreground/10 hover:bg-foreground/20"
            )}
          />
        )
      })}
    </nav>
  )
}

// Combo style: one section at a time (no previews of the other steps), a dot stepper under the title,
// lighter field borders without shadows, and one narrow centered column. The order summary is collapsed
// at the end of the section, above the button (Apple treatment). The button hugs its label.
export function ComboLayout({ steps, step, data, set, errors, valid, isLast, onContinue, selectStep, onLogoClick }: LayoutProps) {
  return (
    <div className="min-h-screen [&_[data-slot=input]]:border-border [&_[data-slot=input]]:shadow-none [&_[role=combobox]]:border-border [&_[role=combobox]]:shadow-none">
      <Header onLogoClick={onLogoClick} compact minimal />
      <main className="mx-auto max-w-[640px] px-6 pt-4 pb-24">
        <div className="px-6 sm:px-8">
          <h1 className="text-2xl font-bold tracking-tight">Your new company</h1>
          <DotStepper steps={steps} step={step} valid={valid} selectStep={selectStep} />
        </div>
        {(() => {
          const { id, title, Component } = steps[step]
          return (
            <section key={id} className="mt-3 rounded-2xl bg-card px-6 pt-6 pb-8 sm:px-8" aria-labelledby={`combo-${id}`}>
              <h2 id={`combo-${id}`} className="mb-6 text-xl font-bold tracking-tight">{title}</h2>
              <Component data={data} set={set} errors={errors} />
              <CollapsibleSummary data={data} className="mt-8" />
              <div className="mt-6 grid justify-items-start gap-3">
                <Button size="lg" className="h-11 w-fit px-6 font-semibold" onClick={onContinue}>
                  {isLast ? "Place order" : `Continue to ${steps[step + 1].title.toLowerCase()}`}
                </Button>
                {isLast && <TermsNote />}
              </div>
            </section>
          )
        })()}
      </main>
    </div>
  )
}
