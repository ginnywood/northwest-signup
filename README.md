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

## Prototype settings
The **Prototype** button (lower right) switches the signup between five checkout styles. Combo is the default; the choice is kept in this browser.

The button is hidden by default so the prototype looks like the real product. Press **Ctrl+Option+P** (Ctrl+Alt+P on Windows) to show or hide it.

**Fill form** (top of Prototype settings) fills the empty fields on each screen with sample info (`src/prototype/sampleFill.ts`), so you can click straight through. Fields you typed are left as they are.
- **Northwest**: the stepper, with the order summary and buttons on the right.
- **Columbia**: no stepper. Numbered sections open one at a time; Continue sits at the end of the open section; finished sections show a recap and Edit. Smaller logo.
- **Apple**: an all-white page, one left-aligned column, no stepper. The order summary is collapsed above the main button. Labels sit inside the fields.
- **Shopify**: form on the left, grey summary pane on the right (item tiles, discount code, totals). No breadcrumbs: finished steps collapse into a recap box with Change links, later steps show as collapsed rows. Card and billing fields are nested in boxes; the phone country selector is on the right of the field. Return link on the left, main button on the right.
- **Combo**: Columbia's sections without numbers or recaps, a dot stepper under a plain header, and its own Filing step (filing speed and EIN) before Payment. One narrow centered column: company fields stack full width, the order summary is collapsed at the end of the open section (Apple treatment, each free item on its own line), and the button hugs its label. Fields have lighter borders and no shadows. Help replaces Ask Mark and holds the phone number.

Code: `src/prototype/` (setting, button, recaps) and `src/flow/layouts/` (one file per style). Each style gets its steps from `stepsFor()` in `src/flow/steps/index.ts`; they share the same step components and the same validation in `SignupFlow.tsx`.

## Fidelity notes
- The steps mirror the live flow's fields, options, copy and pricing as of Dec 15, 2026.
- Step 4 (Payment) matches a screenshot of the live payment screen. Card marks use brand colors via `react-icons` (Simple Icons); swap in official network artwork for production.
- Only Washington's filing fees ($200 standard / $300 expedited) were captured; other states reuse them as placeholders.
- All copy is written to ASD-STE100 (Simplified Technical English) writing rules.
- Nothing is submitted anywhere. "Place order" checks every step, opens the first step with missing data, and otherwise goes to the portal. Reload the page to start again. The app opens on the first signup step. Click the Northwest logo in the signup header to open the portal with a sample company (Conner the Plumber LLC).
