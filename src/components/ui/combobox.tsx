import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { Command, CommandGroup, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

// shadcn "Combobox" pattern (Popover + Command), styled like the Select trigger, with no search box.
// Typing works like a native select: a key opens the menu and jumps to the first match.
// Keys typed quickly build a word ("new y" jumps to New York). The same letter again moves to the next match.

export type ComboboxOption = {
  value: string
  label: string
  // Shorter text for the closed field (the menu still shows label), such as a flag alone.
  short?: string
  keywords?: string[]
  suffix?: React.ReactNode
}

type Props = {
  id?: string
  value: string
  onValueChange: (value: string) => void
  options: ComboboxOption[]
  placeholder?: string
  className?: string
  contentClassName?: string
  "aria-invalid"?: boolean
  "aria-label"?: string
  tabIndex?: number
}

const TYPEAHEAD_RESET_MS = 700

const isTypeaheadKey = (e: React.KeyboardEvent) => e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey

export function Combobox({ id, value, onValueChange, options, placeholder = "Select", className, contentClassName, ...aria }: Props) {
  const [open, setOpen] = React.useState(false)
  const [highlight, setHighlight] = React.useState("")
  const typed = React.useRef({ text: "", at: 0 })
  const autoId = React.useId()
  const listId = `${id ?? autoId}-list`
  const selected = options.find((o) => o.value === value)

  const matches = (o: ComboboxOption, text: string) =>
    [o.label, ...(o.keywords ?? [])].some((t) => t.toLowerCase().startsWith(text))

  // Returns the option to highlight for this key, or undefined if nothing matches.
  const typeahead = (key: string, current: string) => {
    const now = Date.now()
    const text = (now - typed.current.at < TYPEAHEAD_RESET_MS ? typed.current.text : "") + key.toLowerCase()
    typed.current = { text, at: now }
    const sameLetter = text.split("").every((c) => c === text[0])
    if (sameLetter) {
      // Cycle through the options that start with this letter, after the current one.
      const hits = options.filter((o) => matches(o, text[0]))
      const i = hits.findIndex((o) => o.value === current)
      return hits[(i + 1) % hits.length]
    }
    return options.find((o) => matches(o, text))
  }

  const openMenu = (key?: string) => {
    const start = selected?.value ?? options[0]?.value ?? ""
    const hit = key ? typeahead(key, start) : undefined
    setHighlight(hit?.value ?? start)
    setOpen(true)
  }

  // Keep the highlighted option in view as typing moves it.
  React.useEffect(() => {
    if (!open || !highlight) return
    const list = document.getElementById(listId)
    const item = list?.querySelector(`[cmdk-item][data-value="${CSS.escape(highlight)}"]`)
    item?.scrollIntoView({ block: "nearest" })
  }, [open, highlight, listId])

  const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (isTypeaheadKey(e) && e.key !== " ") {
      e.preventDefault()
      openMenu(e.key)
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      openMenu()
    }
  }

  const onMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (isTypeaheadKey(e) && !(e.key === " " && !typed.current.text)) {
      e.preventDefault()
      const hit = typeahead(e.key, highlight)
      if (hit) setHighlight(hit.value)
    }
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={open ? listId : undefined}
          {...aria}
          {...(selected ? {} : { "data-placeholder": "" })}
          onKeyDown={onTriggerKeyDown}
          className={cn(
            "border-input data-[placeholder]:text-muted-foreground aria-invalid:ring-destructive/20 aria-invalid:border-destructive focus-visible:border-ring focus-visible:ring-ring/50 flex h-10 w-full items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
        >
          <span className="flex min-w-0 items-center gap-2 truncate">
            {selected ? (
              <>
                {selected.short ?? selected.label}
                {selected.suffix}
              </>
            ) : (
              placeholder
            )}
          </span>
          <ChevronDownIcon className="size-4 shrink-0 opacity-50" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className={cn("w-(--radix-popover-trigger-width) min-w-40 p-0", contentClassName)}
        onOpenAutoFocus={(e) => {
          // Put focus on the menu so arrow keys, Enter and typing work at once.
          e.preventDefault()
          document.getElementById(listId)?.focus()
        }}
      >
        <Command
          id={listId}
          tabIndex={-1}
          shouldFilter={false}
          value={highlight}
          onValueChange={setHighlight}
          onKeyDown={onMenuKeyDown}
          className="outline-none"
        >
          <CommandList>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem
                  key={o.value}
                  value={o.value}
                  onSelect={() => {
                    onValueChange(o.value)
                    setOpen(false)
                  }}
                >
                  {o.label}
                  {o.suffix}
                  <CheckIcon className={cn("ml-auto", o.value === value ? "opacity-100" : "opacity-0")} />
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
