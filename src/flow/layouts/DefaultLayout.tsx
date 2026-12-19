import { Card, CardContent } from "@/components/ui/card"
import { FlowStepper, STEPS } from "../FlowStepper"
import { Freebies } from "../Freebies"
import { Header } from "../Header"
import { OrderSummary } from "../OrderSummary"
import { STEP_COMPONENTS } from "../steps"
import type { LayoutProps } from "./types"

// Northwest style: stepper on top, one step at a time, summary and buttons on the right.
export function DefaultLayout({ step, data, set, errors, valid, isLast, onContinue, onBack, selectStep, onLogoClick }: LayoutProps) {
  const StepComponent = STEP_COMPONENTS[step]
  return (
    <div className="min-h-screen">
      <Header onLogoClick={onLogoClick} />
      <FlowStepper current={step} valid={valid} onSelect={selectStep} />
      <main className="mx-auto grid max-w-6xl items-start gap-5 px-6 pb-24 lg:grid-cols-[1fr_340px]">
        <Card className="rounded-2xl border-0 shadow-none">
          <CardContent className="px-6 sm:px-8">
            <h2 className="mb-6 text-2xl font-bold tracking-tight">{STEPS[step]}</h2>
            <StepComponent data={data} set={set} errors={errors} />
          </CardContent>
        </Card>
        <aside className="grid gap-5 lg:sticky lg:top-6">
          <OrderSummary data={data} step={step} isLast={isLast} onContinue={onContinue} onBack={onBack} />
          <Freebies />
        </aside>
      </main>
    </div>
  )
}
