import { useEffect, useRef, useState } from "react"
import { MessageSquare, Mic, ThumbsDown, ThumbsUp, X } from "lucide-react"
import { cn } from "@/lib/utils"

type Msg = { from: "mark" | "me"; text: string; rate?: boolean }

// Mark, as a popup in the lower-right corner. It starts closed as a floating "Ask Mark" button.
// The prototype does not connect to the real assistant: it answers every question with one fixed reply.
export function ChatPopup({ firstName, open, onOpenChange }: { firstName: string; open: boolean; onOpenChange: (open: boolean) => void }) {
  const [draft, setDraft] = useState("")
  const [rating, setRating] = useState<"up" | "down" | null>(null)
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "mark", text: `Hi ${firstName}!` },
    { from: "mark", text: `You're all caught up, ${firstName}. What can I help you with for your business today?`, rate: true },
  ])
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" })
  }, [msgs])

  const send = () => {
    const text = draft.trim()
    if (!text) return
    setDraft("")
    setMsgs((m) => [...m, { from: "me", text }, { from: "mark", text: "This prototype does not connect to Mark yet." }])
  }

  if (!open) {
    return (
      <button
        onClick={() => onOpenChange(true)}
        className="fixed right-6 bottom-20 z-40 inline-flex h-12 items-center gap-2.5 rounded-full border border-primary/25 bg-background px-5 font-medium text-primary shadow-md hover:bg-accent"
      >
        <MessageSquare className="size-5 fill-current" /> Ask Mark
      </button>
    )
  }

  return (
    <section
      aria-label="Chat with Mark"
      className="fixed right-6 bottom-20 z-40 flex h-[min(520px,calc(100vh-7rem))] w-[min(380px,calc(100vw-3rem))] flex-col overflow-hidden rounded-2xl border bg-background shadow-xl"
    >
      <header className="flex items-center justify-between border-b px-4 py-3">
        <h2 className="font-semibold">Mark</h2>
        <button className="grid size-8 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground" aria-label="Close chat" onClick={() => onOpenChange(false)}>
          <X className="size-4" />
        </button>
      </header>

      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4 text-sm">
        {msgs.map((m, i) =>
          m.from === "me" ? (
            <p key={i} className="ml-auto w-fit max-w-[85%] rounded-2xl bg-accent px-3 py-2">{m.text}</p>
          ) : (
            <div key={i}>
              <p className="max-w-[95%]">{m.text}</p>
              {m.rate && (
                <div className="mt-2 flex gap-1">
                  {(["up", "down"] as const).map((r) => {
                    const Icon = r === "up" ? ThumbsUp : ThumbsDown
                    return (
                      <button
                        key={r}
                        aria-label={r === "up" ? "Good answer" : "Bad answer"}
                        aria-pressed={rating === r}
                        onClick={() => setRating(rating === r ? null : r)}
                        className={cn("grid size-7 place-items-center rounded-md text-muted-foreground hover:bg-accent", rating === r && "bg-accent text-foreground")}
                      >
                        <Icon className={cn("size-4", rating === r && "fill-current")} />
                      </button>
                    )
                  })}
                </div>
              )}
            </div>
          )
        )}
        <div ref={end} />
      </div>

      <footer className="px-4 pb-4">
        <div className="mb-2 text-right">
          <a href="#" className="text-link text-xs font-medium hover:underline">Talk to a Human</a>
        </div>
        <form
          className="flex h-11 items-center gap-1 rounded-full border pr-1.5 pl-4 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50"
          onSubmit={(e) => {
            e.preventDefault()
            send()
          }}
        >
          <input
            aria-label="Message Mark"
            className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            placeholder="Where can I find my formation documents?"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="button" className="rounded-full px-2 py-1 text-xs font-medium text-muted-foreground hover:bg-accent hover:text-foreground">Concierge</button>
          <button type="button" aria-label="Speak" className="grid size-8 place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground">
            <Mic className="size-4" />
          </button>
        </form>
      </footer>
    </section>
  )
}
