import { useState, type ReactNode } from "react"
import { Check, ChevronDown, Ellipsis, ThumbsDown, ThumbsUp } from "lucide-react"
import logo from "@/assets/northwest-logo.svg"
import { BRAND } from "@/data/config"
import { getState } from "@/data/states"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import type { FlowData } from "@/flow/types"
import { ChatPopup } from "./ChatPopup"
import { CompanyOverview } from "./CompanyOverview"
import { FilingOrders } from "./FilingOrders"

type Page = "home" | "orders"

// Account portal home, shown after "Place order". Recreates the live dashboard,
// with Mark (the assistant) in a popup instead of full screen.

// "Account" opens Filing orders in this prototype (the live site has it in the Account menu).
// "Services" opens a menu; its "Start a company" item goes back to the first signup step.
const NAV: { label: string; page?: Page; menu?: boolean; services?: boolean }[] = [
  { label: "Home", page: "home" },
  { label: "Account", page: "orders", menu: true },
  { label: "Services", menu: true, services: true },
  { label: "Companies" },
  { label: "Documents" },
]

function PortalNav({ initial, page, onNavigate, onStartCompany }: { initial: string; page: Page; onNavigate: (p: Page) => void; onStartCompany: () => void }) {
  return (
    <header className="border-b">
      <div className="mx-auto flex h-20 max-w-6xl items-center gap-4 px-6">
        <a href="#" aria-label={BRAND}><img src={logo} alt={BRAND} className="h-6 w-auto" /></a>
        <nav className="hidden items-center gap-1 rounded-full bg-muted p-1 md:flex">
          {NAV.map((n) =>
            n.services ? (
              <DropdownMenu key={n.label}>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap hover:bg-background/60 data-[state=open]:bg-background/60">
                    {n.label}
                    <ChevronDown className="size-4 text-muted-foreground" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="min-w-48">
                  <DropdownMenuItem onSelect={onStartCompany}>Start a company</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
            <a
              key={n.label}
              href="#"
              onClick={(e) => {
                e.preventDefault()
                if (n.page) onNavigate(n.page)
              }}
              aria-current={n.page === page ? "page" : undefined}
              className={cn("flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap", n.page === page ? "bg-background shadow-xs" : "hover:bg-background/60")}
            >
              {n.label}
              {n.menu && <ChevronDown className="size-4 text-muted-foreground" />}
            </a>
            )
          )}
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1 rounded-full bg-muted p-1 text-sm font-medium whitespace-nowrap">
          <a href="#" className="rounded-full px-4 py-2 hover:bg-background/60">Hire Us</a>
          <a href="#" className="rounded-full px-4 py-2 hover:bg-background/60">Cart</a>
          <span className="grid size-9 place-items-center rounded-full bg-background font-semibold" aria-label="Your account">{initial}</span>
        </div>
      </div>
    </header>
  )
}

// Filing progress inside the success banner. Only the first step is done right after the order.
function OrderStatus({ stateName }: { stateName?: string }) {
  const steps: { label: string; state: "done" | "current" | "todo" }[] = [
    { label: "Order received", state: "done" },
    { label: "Preparing your documents", state: "current" },
    { label: `Sending documents to ${stateName ? `${stateName} state office` : "the state office"}`, state: "todo" },
    { label: "Filing approved", state: "todo" },
  ]
  return (
    <ol className="grid gap-2" aria-label="Order status">
      {steps.map((s) => (
        <li key={s.label} className="flex items-center gap-2.5" aria-current={s.state === "current" ? "step" : undefined}>
          {s.state === "done" && (
            <span className="grid size-5 place-items-center rounded-full bg-emerald-600 text-white"><Check className="size-3" strokeWidth={3} /></span>
          )}
          {s.state === "current" && (
            <span className="grid size-5 place-items-center rounded-full border-2 border-emerald-600 text-emerald-700"><Ellipsis className="size-3" strokeWidth={3} /></span>
          )}
          {s.state === "todo" && <span className="size-5 rounded-full border-2 border-emerald-900/25" />}
          <span className={cn(s.state === "todo" && "text-emerald-900/70", s.state === "current" && "font-medium")}>{s.label}</span>
          <span className="sr-only">{s.state === "done" ? "(done)" : s.state === "current" ? "(in progress)" : "(not started)"}</span>
        </li>
      ))}
    </ol>
  )
}

function SatisfactionBar() {
  const [answer, setAnswer] = useState<"yes" | "no" | null>(null)
  return (
    <footer className="border-t bg-muted/40">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-6 text-sm">
        {answer ? (
          <span className="text-muted-foreground">Thank you for your feedback</span>
        ) : (
          <div className="flex items-center gap-2">
            <span className="font-medium">Are you satisfied?</span>
            <Button variant="outline" size="sm" className="rounded-full" onClick={() => setAnswer("yes")}><ThumbsUp /> Yes</Button>
            <Button variant="outline" size="sm" className="rounded-full" onClick={() => setAnswer("no")}><ThumbsDown /> No</Button>
          </div>
        )}
        <a href="#" className="text-muted-foreground hover:text-foreground">Get help</a>
      </div>
    </footer>
  )
}

export function Portal({ data, onStartCompany, settings }: { data: FlowData; onStartCompany: () => void; settings?: ReactNode }) {
  const [page, setPage] = useState<Page>("home")
  const [chatOpen, setChatOpen] = useState(false)
  const navigate = (p: Page) => {
    setPage(p)
    window.scrollTo({ top: 0 })
  }
  const firstName = data.firstName.trim() || "there"
  const initial = (data.firstName.trim()[0] ?? "G").toUpperCase()
  const business = `${data.companyName.trim()} ${data.designator}`.trim()
  const state = getState(data.stateCode)

  return (
    // Portal type is one step lighter (bold 600, semibold 500, medium 400), and fields match Combo:
    // lighter borders, no shadows. Tailwind's weight classes read these variables.
    <div
      className="flex min-h-screen [--font-weight-bold:600] [--font-weight-medium:400] [--font-weight-semibold:500] [&_[data-slot=input]]:border-border [&_[data-slot=input]]:shadow-none [&_[role=combobox]]:border-border [&_[role=combobox]]:shadow-none"
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <PortalNav initial={initial} page={page} onNavigate={navigate} onStartCompany={onStartCompany} />
        <main className="mx-auto grid w-full max-w-6xl flex-1 content-start gap-6 px-6 py-8 pb-24">
          {page === "orders" ? (
            <FilingOrders data={data} />
          ) : (
            <>
          <h1 className="text-2xl font-bold tracking-tight">Home</h1>
          <Alert variant="success" className="px-5 py-4">
              <AlertTitle className="text-base font-semibold">{business} will be official soon!</AlertTitle>
              <AlertDescription className="gap-3">
                <p>Confirm your details below. We’ll email you when the state approves your filing.</p>
                <OrderStatus stateName={state?.name} />
                <a
                  href="#"
                  className="text-link font-medium"
                  onClick={(e) => {
                    e.preventDefault()
                    navigate("orders")
                  }}
                >
                  Order details
                </a>
              </AlertDescription>
            </Alert>
          <CompanyOverview data={data} />
            </>
          )}
        </main>
        <SatisfactionBar />
      </div>
      {/* Floating, lower right, above the feedback bar: Prototype settings, then Mark. */}
      <div className="fixed right-6 bottom-20 z-40 flex items-end gap-3">
        {settings}
        <ChatPopup firstName={firstName} open={chatOpen} onOpenChange={setChatOpen} />
      </div>
    </div>
  )
}
