import logo from "@/assets/northwest-logo.svg"
import { BRAND, SUPPORT_PHONE } from "@/data/config"

// The logo opens the account portal with the sample company, so you can get to the portal at any time.
// compact: a shorter bar with a smaller logo (Columbia style).
// minimal: no background, border, title or phone number (Combo style; the phone number is in Help).
export function Header({ onLogoClick, compact, minimal }: { onLogoClick: () => void; compact?: boolean; minimal?: boolean }) {
  return (
    <header className={minimal ? "" : "border-b bg-muted/60"}>
      <div className={`mx-auto flex ${compact ? "h-14" : "h-20"} ${minimal ? "max-w-[576px]" : "max-w-6xl"} items-center justify-between px-6`}>
        <a
          href="#"
          aria-label={`${BRAND} account home`}
          onClick={(e) => {
            e.preventDefault()
            onLogoClick()
          }}
        >
          <img src={logo} alt={BRAND} className={`${compact ? "h-5" : "h-7"} w-auto`} />
        </a>
        {!minimal && <h1 className="hidden text-lg font-bold md:block">Start a new company</h1>}
        {!minimal && <p className="text-sm">
          <span className="hidden sm:inline">Questions? Call </span>
          <a href={`tel:+1${SUPPORT_PHONE.replace(/\D/g, "")}`} className="text-link font-medium hover:underline">{SUPPORT_PHONE}</a>
        </p>}
      </div>
    </header>
  )
}
