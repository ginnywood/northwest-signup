import { useMemo, useState } from "react"
import { ArrowDown, ArrowRight, ArrowUp, ChevronsUpDown, Filter, Inbox, Search } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ENTITY_TYPES } from "@/data/config"
import type { FlowData } from "@/flow/types"
import { cn } from "@/lib/utils"

type Order = { id: string; type: string; company: string; status: string }
type SortKey = "type" | "company" | "status"

// Filing orders made from this signup: the formation, plus EIN filing when it was added.
export function ordersFrom(data: FlowData): Order[] {
  const entity = ENTITY_TYPES.find((e) => e.value === data.entityType)!
  const company = `${data.companyName.trim()} ${data.designator}`
  const orders: Order[] = [{ id: "formation", type: `${entity.label} formation`, company, status: "Pending" }]
  if (data.einEnabled) orders.push({ id: "ein", type: "EIN filing", company, status: "Pending" })
  return orders
}

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "type", label: "Order type" },
  { key: "company", label: "Company" },
  { key: "status", label: "Status" },
]

export function FilingOrders({ data }: { data: FlowData }) {
  const all = useMemo(() => ordersFrom(data), [data])
  const [query, setQuery] = useState("")
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 } | null>(null)
  const [checked, setChecked] = useState<string[]>([])

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    const r = all.filter((o) => !q || [o.type, o.company, o.status].some((v) => v.toLowerCase().includes(q)))
    if (sort) r.sort((a, b) => a[sort.key].localeCompare(b[sort.key]) * sort.dir)
    return r
  }, [all, query, sort])

  const toggleSort = (key: SortKey) =>
    setSort((s) => (s?.key !== key ? { key, dir: 1 } : s.dir === 1 ? { key, dir: -1 } : null))

  const allChecked = rows.length > 0 && rows.every((r) => checked.includes(r.id))

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight">Filing orders</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="rounded-full">Find a form</Button>
          <Button className="rounded-full">Hire us <ArrowRight /></Button>
        </div>
      </div>

      <Card className="gap-0 overflow-hidden rounded-2xl border-0 py-0 shadow-none">
        <form className="flex flex-wrap items-center gap-2 border-b p-4" role="search" onSubmit={(e) => e.preventDefault()}>
          <div className="flex w-full max-w-md">
            <Input aria-label="Search orders" placeholder="Search orders" className="h-10 rounded-l-full rounded-r-none pl-4" value={query} onChange={(e) => setQuery(e.target.value)} />
            <Button type="submit" variant="outline" aria-label="Search" className="h-10 rounded-l-none rounded-r-full border-l-0 px-3">
              <Search />
            </Button>
          </div>
          <Button type="button" variant="outline" className="text-link h-10 rounded-full">
            <Filter /> Filters
          </Button>
        </form>

        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="w-10 pl-4">
                <Checkbox aria-label="Select all orders" checked={allChecked} onCheckedChange={(v) => setChecked(v === true ? rows.map((r) => r.id) : [])} />
              </TableHead>
              {COLUMNS.map((c) => {
                const active = sort?.key === c.key
                const Icon = !active ? ChevronsUpDown : sort.dir === 1 ? ArrowUp : ArrowDown
                return (
                  <TableHead key={c.key} aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : "none"}>
                    <button className="inline-flex items-center gap-1 font-semibold" onClick={() => toggleSort(c.key)}>
                      {c.label}
                      <Icon className={cn("size-4", !active && "text-muted-foreground")} />
                    </button>
                  </TableHead>
                )
              })}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((o) => (
              <TableRow key={o.id} data-state={checked.includes(o.id) ? "selected" : undefined}>
                <TableCell className="pl-4">
                  <Checkbox
                    aria-label={`Select ${o.type}`}
                    checked={checked.includes(o.id)}
                    onCheckedChange={(v) => setChecked((c) => (v === true ? [...c, o.id] : c.filter((x) => x !== o.id)))}
                  />
                </TableCell>
                <TableCell className="font-medium">{o.type}</TableCell>
                <TableCell>{o.company}</TableCell>
                <TableCell><Badge variant="secondary">{o.status}</Badge></TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={4} className="py-16">
                  <div className="grid place-items-center gap-3 text-center">
                    <Inbox className="size-10" strokeWidth={1.5} />
                    <p className="font-medium">{all.length ? "No orders match your search" : "No filing orders yet"}</p>
                  </div>
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  )
}
