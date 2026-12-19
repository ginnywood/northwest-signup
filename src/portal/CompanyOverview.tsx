import type { ReactNode } from "react"
import { useState } from "react"
import { Pencil, Shield, ShieldHalf } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { getState } from "@/data/states"
import { DESIGNATORS } from "@/data/config"
import { Combobox } from "@/components/ui/combobox"
import type { FlowData } from "@/flow/types"

// Company details on the portal home, filled from the signup.
// Industry is not asked in the signup, so it shows "Not set" until the person edits it.

const MANAGEMENT = [
  { value: "member", title: "Member managed", text: "The owners (members) run the daily operations of the business.", popular: true },
  { value: "manager", title: "Manager managed", text: "The owners select a manager to run the daily operations of the business." },
]

// Northwest's registered agent address. Only Washington's address is known in this prototype.
const AGENT_ADDRESS: Record<string, string[]> = {
  WA: ["522 W Riverside Ave", "Ste N", "Spokane, WA 99201"],
}

type Member = { id: number; name: string; type: string }

// A value with a pencil button at the end of the text. The button shows on hover and on keyboard focus.
function EditableValue({ label, children }: { label: string; children: ReactNode }) {
  return (
    <dd className="group mt-1 flex items-center gap-1 text-muted-foreground">
      <span>{children}</span>
      <button
        aria-label={`Edit ${label}`}
        className="grid size-7 place-items-center rounded-md opacity-0 transition-opacity group-hover:opacity-100 hover:bg-accent hover:text-foreground focus-visible:opacity-100"
      >
        <Pencil className="size-3.5" />
      </button>
    </dd>
  )
}

function SectionHeading({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <h3 className="text-base font-bold tracking-tight">
      {children}
      {required && <span className="text-destructive" aria-label="required"> *</span>}
    </h3>
  )
}

type OverviewProps = { data: FlowData; designator: string; onDesignatorChange: (v: string) => void }

export function CompanyOverview({ data, designator, onDesignatorChange }: OverviewProps) {
  const [management, setManagement] = useState("member")
  const [members, setMembers] = useState<Member[]>([
    { id: 1, name: `${data.firstName} ${data.lastName}`.trim() || "You", type: "Individual" },
  ])
  const [checked, setChecked] = useState<number[]>([])
  const state = getState(data.stateCode)
  const agent = AGENT_ADDRESS[data.stateCode]
  const allChecked = members.length > 0 && checked.length === members.length

  return (
    <Card className="rounded-2xl border-0 shadow-none">
      <CardContent className="grid gap-8 px-6 sm:px-8">
        <section>
          <SectionHeading>Business details</SectionHeading>
          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold">Company name</dt>
              <EditableValue label="company name">{`${data.companyName.trim()} ${designator}`}</EditableValue>
            </div>
            <div>
              <dt className="font-semibold">
                <label htmlFor="portal-designator">Designator</label>
              </dt>
              <dd className="mt-1 max-w-xs">
                <Combobox
                  id="portal-designator"
                  value={designator}
                  onValueChange={onDesignatorChange}
                  options={DESIGNATORS[data.entityType].map((d) => ({
                    value: d.value,
                    label: d.value,
                    suffix: d.mostCommon ? <span className="text-[10px] font-semibold tracking-wide text-muted-foreground">Most popular</span> : undefined,
                  }))}
                />
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Industry</dt>
              <EditableValue label="industry">Not set</EditableValue>
            </div>
          </dl>
        </section>

        {data.entityType === "llc" && (
          <section>
            <SectionHeading>Management type</SectionHeading>
            <RadioGroup value={management} onValueChange={setManagement} className="mt-3 grid gap-4 sm:grid-cols-2" aria-label="Management type">
              {MANAGEMENT.map((m) => (
                <Label
                  key={m.value}
                  htmlFor={`mgmt-${m.value}`}
                  className="flex cursor-pointer items-start gap-3 rounded-xl border p-4 font-normal has-[[data-state=checked]]:border-foreground/40 has-[[data-state=checked]]:bg-accent"
                >
                  <RadioGroupItem id={`mgmt-${m.value}`} value={m.value} className="mt-0.5" />
                  <span className="grid gap-1">
                    <span className="flex items-center gap-2 font-semibold">
                      {m.title}
                      {m.popular && <Badge variant="secondary" className="font-medium text-muted-foreground">Most popular</Badge>}
                    </span>
                    <span className="text-sm leading-relaxed text-muted-foreground">{m.text}</span>
                  </span>
                </Label>
              ))}
            </RadioGroup>
          </section>
        )}

        <section>
          <div className="flex items-center justify-between">
            <SectionHeading>Members</SectionHeading>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                disabled={checked.length === 0}
                onClick={() => {
                  setMembers((ms) => ms.filter((m) => !checked.includes(m.id)))
                  setChecked([])
                }}
              >
                Remove
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => setMembers((ms) => [...ms, { id: Date.now(), name: "New member", type: "Individual" }])}
              >
                Add
              </Button>
            </div>
          </div>
          <div className="mt-3 overflow-hidden rounded-xl border">
            <Table>
              <TableHeader className="bg-muted/60">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-10 pl-4">
                    <Checkbox
                      aria-label="Select all members"
                      checked={allChecked}
                      onCheckedChange={(v) => setChecked(v === true ? members.map((m) => m.id) : [])}
                    />
                  </TableHead>
                  <TableHead>Member name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Filing address</TableHead>
                  <TableHead className="w-12"><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((m) => (
                  <TableRow key={m.id} data-state={checked.includes(m.id) ? "selected" : undefined}>
                    <TableCell className="pl-4">
                      <Checkbox
                        aria-label={`Select ${m.name}`}
                        checked={checked.includes(m.id)}
                        onCheckedChange={(v) => setChecked((c) => (v === true ? [...c, m.id] : c.filter((x) => x !== m.id)))}
                      />
                    </TableCell>
                    <TableCell>{m.name}</TableCell>
                    <TableCell>{m.type}</TableCell>
                    <TableCell>
                      <span className="inline-flex items-center gap-2"><ShieldHalf className="size-4" /> Using our address</span>
                    </TableCell>
                    <TableCell className="pr-4 text-right">
                      <a href="#" className="text-link text-sm underline">Edit</a>
                    </TableCell>
                  </TableRow>
                ))}
                {members.length === 0 && (
                  <TableRow className="hover:bg-transparent">
                    <TableCell colSpan={5} className="py-6 text-center text-muted-foreground">Add a member</TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </section>

        <section>
          <SectionHeading>Registered agent</SectionHeading>
          <p className="mt-1 text-sm">Your registered agent receives legal documents, state documents and service of process for you.</p>
          <div className="mt-4 flex items-start gap-4 rounded-xl bg-accent p-5">
            <span className="grid size-12 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground">
              <Shield className="size-5 fill-current" />
            </span>
            <address className="text-sm leading-relaxed not-italic">
              <span className="font-semibold">Northwest Registered Agent LLC</span>
              {(agent ?? [`Your ${state?.name ?? "state"} agent address shows here`]).map((line) => (
                <span key={line} className="block text-muted-foreground">{line}</span>
              ))}
            </address>
          </div>
        </section>
      </CardContent>
    </Card>
  )
}
