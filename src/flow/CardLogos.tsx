import type { ReactElement } from "react"
import { SiVisa } from "react-icons/si"
import { cn } from "@/lib/utils"

export type Brand = "visa" | "mastercard" | "amex" | "discover"

// Card acceptance marks drawn as chips in each network's colors.
// For production, swap these for the official artwork from each network's brand center.

function Visa() {
  return (
    <div className="grid size-full place-items-center bg-[#2B2A52]">
      <SiVisa className="h-auto w-[62%] text-white" />
    </div>
  )
}

function Mastercard() {
  return (
    <svg viewBox="0 0 44 28" className="size-full bg-white" aria-hidden>
      <circle cx="17.5" cy="14" r="7.5" fill="#EB001B" />
      <circle cx="26.5" cy="14" r="7.5" fill="#F79E1B" />
      <path d="M22 7.94a7.5 7.5 0 0 1 0 12.12a7.5 7.5 0 0 1 0-12.12z" fill="#FF5F00" />
    </svg>
  )
}

function Amex() {
  return (
    <svg viewBox="0 0 44 28" className="size-full" aria-hidden>
      <rect width="44" height="28" fill="#1F72CD" />
      <g fill="#fff" stroke="#fff" strokeWidth="0.45" fontFamily="Arial Narrow, Arial, sans-serif" fontWeight="900">
        <text x="4" y="12.8" fontSize="7.6" textLength="36" lengthAdjust="spacingAndGlyphs">AMERICAN</text>
        <text x="9" y="20.8" fontSize="7.6" textLength="31" lengthAdjust="spacingAndGlyphs">EXPRESS</text>
      </g>
    </svg>
  )
}

function Discover() {
  return (
    <svg viewBox="0 0 44 28" className="size-full" aria-hidden>
      <rect width="44" height="28" fill="#FFF4EE" />
      <path d="M20 28c9-0.6 17-4 24-11v11z" fill="#F58220" />
      <g fill="#231F20" fontFamily="Arial, sans-serif" fontWeight="700">
        <text x="4" y="15.6" fontSize="6.4" textLength="15" lengthAdjust="spacingAndGlyphs">DISC</text>
        <text x="25.6" y="15.6" fontSize="6.4" textLength="14" lengthAdjust="spacingAndGlyphs">VER</text>
      </g>
      <circle cx="22.4" cy="13.4" r="2.6" fill="#F58220" />
    </svg>
  )
}

const LOGOS: { id: Brand; label: string; Mark: () => ReactElement }[] = [
  { id: "visa", label: "Visa", Mark: Visa },
  { id: "mastercard", label: "Mastercard", Mark: Mastercard },
  { id: "amex", label: "American Express", Mark: Amex },
  { id: "discover", label: "Discover", Mark: Discover },
]

export function CardLogos({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-1", className)} aria-label="Accepted cards">
      {LOGOS.map(({ id, label, Mark }) => (
        <li
          key={id}
          title={label}
          className="h-5 w-8 overflow-hidden rounded border border-border"
        >
          <Mark />
          <span className="sr-only">{label}</span>
        </li>
      ))}
    </ul>
  )
}
