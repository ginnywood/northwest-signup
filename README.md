# Form a New Company — signup flow prototype

A shadcn/ui recreation of the current 3-step incorporation signup flow
(Company → Account → Payment), built to iterate on.

```bash
npm install
npm run dev
```

## Structure
- `src/components/ui/`: stock shadcn/ui components (alert, badge, button, card, checkbox, command, dropdown-menu, input, label, popover, radio-group, separator, switch, table). Alert has an added `info` variant. `combobox.tsx` is the shadcn Combobox pattern (Popover + Command) used for every dropdown, with no search box: typing opens the menu and jumps to the first match, like a native select. Add more with `npx shadcn@latest add <name>`.
- `src/components/reui/stepper.tsx`: stepper written to the ReUI Stepper API. To use the official file, run `npx shadcn@latest add @reui/stepper`. The import path and part names stay the same.
- `src/flow/FlowStepper.tsx`: the 3-step nav. Every step is clickable. Moving forward checks each earlier step and stops at the first one with missing required fields, showing its errors. A check shows only when a step and the steps before it are complete.
- `src/flow/SignupFlow.tsx`: step state, validation, layout
- `src/flow/steps/*`: one file per step; `CompanySections.tsx` holds the name and EIN sections used on the first step
- `src/flow/OrderSummary.tsx`: sticky summary with pricing logic
- `src/portal/`: the account portal home shown after "Place order": success banner, nav, and Mark as a popup chat (`ChatPopup.tsx`), company details (`CompanyOverview.tsx`: business details, management type, members, registered agent), and Filing orders (`FilingOrders.tsx`), opened from "Order details" in the banner or from Account in the nav. Services > Start a company goes back to the first signup step. The chat gives one fixed reply; it does not connect to the real assistant.
- `src/data/config.ts`: brand name, phone, prices, entity types, designators, EIN options
- `src/data/states.ts`: jurisdictions + filing options

## Fidelity notes
- The steps mirror the live flow's fields, options, copy and pricing as of Dec 15, 2026.
- Step 4 (Payment) matches a screenshot of the live payment screen. Card marks use brand colors via `react-icons` (Simple Icons); swap in official network artwork for production.
- Only Washington's filing fees ($200 standard / $300 expedited) were captured; other states reuse them as placeholders.
- All copy is written to ASD-STE100 (Simplified Technical English) writing rules.
- Nothing is submitted anywhere. "Place order" checks every step, opens the first step with missing data, and otherwise goes to the portal. Reload the page to start again. The app opens on the first signup step. Click the Northwest logo in the signup header to open the portal with a sample company (Conner the Plumber LLC).
