import * as React from "react"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { cn } from "@/lib/utils"

// shadcn "Combobox" pattern (Popover + Command), styled like the Select trigger.
// When the trigger has focus, typing a letter or number opens the menu and starts filtering with that key.

export type ComboboxOption = {
  value: string
  label: string
  keywords?: string[]
  suffix?: React.ReactNode
}

type Props = {
  id?: string
  value: string
  onValueChange: (value: string) => void
  options: ComboboxOption[]
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  className?: string
  contentClassName?: string
  "aria-invalid"?: boolean
  "aria-label"?: string
}

export function Combobox({
  id,
  value,
  onValueChange,
  options,
  placeholder = "Select",
  searchPlaceholder = "Search",
  emptyText = "No match",
  className,
  contentClassName,
  ...aria
}: Props) {
  const [open, setOpen] = React.useState(false)
  const [search, setSearch] = React.useState("")
  const autoId = React.useId()
  const searchId = `${id ?? autoId}-search`
  const selected = options.find((o) => o.value === value)

  const openWith = (text: string) => {
    setSearch(text)
    setOpen(true)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return
    if (e.key.length === 1 && e.key !== " ") {
      e.preventDefault()
      openWith(e.key)
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp" || e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      openWith("")
    }
  }

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) setSearch("")
      }}
    >
      <PopoverTrigger asChild>
        <button
          id={id}
          type="button"
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          {...aria}
          {...(selected ? {} : { "data-placeholder": "" })}
          onKeyDown={onKeyDown}
          className={cn(
            "border-input data-[placeholder]:text-muted-foreground aria-invalid:ring-destructive/20 aria-invalid:border-destructive focus-visible:border-ring focus-visible:ring-ring/50 flex h-10 w-full items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50",
            className
          )}
        >
          <span className="flex min-w-0 items-center gap-2 truncate">
            {selected ? (
              <>
                {selected.label}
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
          // Focus the search box with the caret after the key that opened the menu.
          e.preventDefault()
          const input = document.getElementById(searchId) as HTMLInputElement | null
          input?.focus()
          input?.setSelectionRange(input.value.length, input.value.length)
        }}
      >
        <Command>
          <CommandInput id={searchId} placeholder={searchPlaceholder} value={search} onValueChange={setSearch} />
          <CommandList>
            <CommandEmpty>{emptyText}</CommandEmpty>
            <CommandGroup>
              {options.map((o) => (
                <CommandItem
                  key={o.value}
                  value={o.label}
                  keywords={[o.value, ...(o.keywords ?? [])]}
                  onSelect={() => {
                    onValueChange(o.value)
                    setOpen(false)
                    setSearch("")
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
