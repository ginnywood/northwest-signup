import { cn } from "@/lib/utils"
import { MessageSquare, Phone } from "lucide-react"
import { SUPPORT_PHONE } from "@/data/config"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { FAB_CLASS } from "@/prototype/PrototypeSettings"

// Combo style: "Help" replaces "Ask Mark" and holds the phone number that the header no longer shows.
export function HelpMenu() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button className={cn(FAB_CLASS, "border-0")}>
          <MessageSquare className="size-5 fill-current" /> Help
        </button>
      </PopoverTrigger>
      <PopoverContent side="top" align="end" sideOffset={8} className="w-72 p-2">
        <a href={`tel:+1${SUPPORT_PHONE.replace(/\D/g, "")}`} className="flex items-center gap-3 rounded-md p-2 hover:bg-accent">
          <Phone className="size-4 text-muted-foreground" />
          <span className="grid">
            <span className="text-sm font-medium">Call us</span>
            <span className="text-link text-sm">{SUPPORT_PHONE}</span>
          </span>
        </a>
        <button className="flex w-full items-center gap-3 rounded-md p-2 text-left hover:bg-accent">
          <MessageSquare className="size-4 text-muted-foreground" />
          <span className="grid">
            <span className="text-sm font-medium">Chat with Mark</span>
            <span className="text-xs text-muted-foreground">Our assistant</span>
          </span>
        </button>
      </PopoverContent>
    </Popover>
  )
}
