import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Header } from "../Header"
import { CollapsibleSummary } from "../CollapsibleSummary"
import { TermsNote } from "../OrderSummary"
import type { LayoutProps } from "./types"

// Low-contrast dots, one per section, centered under the header. Each dot opens its section.
function DotStepper({ steps, step, valid, selectStep }: Pick<LayoutProps, "steps" | "step" | "valid" | "selectStep">) {
  return (
    <nav aria-label="Steps" className="flex justify-center gap-2.5 py-3">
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

// Combo style: Columbia's sections that open one at a time, with a dot stepper, no section numbers,
// no recaps, lighter field borders without shadows, and one narrow centered column. The order summary is
// collapsed at the end of the open section, above the button (Apple treatment). The button hugs its label.
export function ComboLayout({ steps, step, data, set, errors, valid, isLast, onContinue, selectStep, onLogoClick }: LayoutProps) {
  return (
    <div className="min-h-screen [&_[data-slot=input]]:border-border [&_[data-slot=input]]:shadow-none [&_[role=combobox]]:border-border [&_[role=combobox]]:shadow-none">
      <Header onLogoClick={onLogoClick} compact minimal />
      <DotStepper steps={steps} step={step} valid={valid} selectStep={selectStep} />
      <main className="mx-auto max-w-[640px] px-6 pt-4 pb-24">
        <div className="grid gap-3">
          <h1 className="mb-2 text-2xl font-bold tracking-tight">Your new company</h1>
          {steps.map(({ id, title, Component }, i) => {
            const open = i === step
            const done = !open && valid.slice(0, i + 1).every(Boolean)
            return (
              <section key={id} className="rounded-2xl bg-card" aria-labelledby={`combo-${id}`}>
                {open ? (
                  <div className="px-6 pt-6 sm:px-8">
                    <h2 id={`combo-${id}`} className="text-xl font-bold tracking-tight">{title}</h2>
                  </div>
                ) : (
                  <button className="flex w-full items-center gap-3 px-6 py-5 text-left sm:px-8" aria-expanded={false} onClick={() => selectStep(i)}>
                    <h2 id={`combo-${id}`} className={cn("text-xl font-bold tracking-tight", !done && "text-muted-foreground")}>{title}</h2>
                    {done && <span className="text-link ml-auto text-sm font-medium underline underline-offset-4">Edit</span>}
                  </button>
                )}
                {open && (
                  <div className="px-6 pt-6 pb-8 sm:px-8">
                    <Component data={data} set={set} errors={errors} />
                    <CollapsibleSummary data={data} className="mt-8" />
                    <div className="mt-6 grid justify-items-start gap-3">
                      <Button size="lg" className="h-11 w-fit px-6 font-semibold" onClick={onContinue}>
                        {isLast ? "Place order" : `Continue to ${steps[i + 1].title.toLowerCase()}`}
                      </Button>
                      {isLast && <TermsNote />}
                    </div>
                  </div>
                )}
              </section>
            )
          })}
        </div>
      </main>
    </div>
  )
}
