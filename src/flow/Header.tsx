import logo from "@/assets/northwest-logo.svg"
import { BRAND, SUPPORT_PHONE } from "@/data/config"

// The logo opens the account portal with the sample company, so you can get to the portal at any time.
export function Header({ onLogoClick }: { onLogoClick: () => void }) {
  return (
    <header className="border-b bg-muted/60">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <a
          href="#"
          aria-label={`${BRAND} account home`}
          onClick={(e) => {
            e.preventDefault()
            onLogoClick()
          }}
        >
          <img src={logo} alt={BRAND} className="h-7 w-auto" />
        </a>
        <h1 className="hidden text-lg font-bold md:block">Start a new company</h1>
        <p className="text-sm">
          <span className="hidden sm:inline">Questions? Call </span>
          <a href={`tel:+1${SUPPORT_PHONE.replace(/\D/g, "")}`} className="text-link font-medium hover:underline">{SUPPORT_PHONE}</a>
        </p>
      </div>
    </header>
  )
}
