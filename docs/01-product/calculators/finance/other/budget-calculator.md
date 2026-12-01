# Budget Calculator Specification

**Status:** draft / planned  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `budget`
- **Display name:** Budget Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/budget-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/budget-calculator.html](https://www.calculator.net/budget-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Budget Calculator task under Finance → Other.
- **Primary query intent hypothesis:** `budget calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Budget Calculator` (reference H1: `Budget Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Other → Budget Calculator; related tools in `Other`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `salary` | Salary & Earned Income | Observed (confirm) | text | Confirm unit/locale | `80000` | Inline error, no silent clamp | Local-only by default |
| `lgsalary` | Salary & Earned Income | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Year` | Inline error, no silent clamp | Local-only by default |
| `pension` | Pension & Social Security | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `lgpension` | Pension & Social Security | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Year` | Inline error, no silent clamp | Local-only by default |
| `investment` | Investments & Savings | Observed (confirm) | text | Confirm unit/locale | `1000` | Inline error, no silent clamp | Local-only by default |
| `lginvestment` | Investments & Savings | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Year` | Inline error, no silent clamp | Local-only by default |
| `otherincome` | Other Income | Observed (confirm) | text | Confirm unit/locale | `2000` | Inline error, no silent clamp | Local-only by default |
| `lgotherincome` | Other Income | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Year` | Inline error, no silent clamp | Local-only by default |
| `taxrate` | Income Tax Rate: | Observed (confirm) | text | Confirm unit/locale | `28` | Inline error, no silent clamp | Local-only by default |
| `mortgage` | Mortgage | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `lgmortgage` | Mortgage | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Month` | Inline error, no silent clamp | Local-only by default |
| `propertytax` | Property Tax | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `lgpropertytax` | Property Tax | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Year` | Inline error, no silent clamp | Local-only by default |
| `rental` | Rental | Observed (confirm) | text | Confirm unit/locale | `1400` | Inline error, no silent clamp | Local-only by default |
| `lgrental` | Rental | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Month` | Inline error, no silent clamp | Local-only by default |
| `houseinsurance` | Insurance | Observed (confirm) | text | Confirm unit/locale | `200` | Inline error, no silent clamp | Local-only by default |
| `lghouseinsurance` | Insurance | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Year` | Inline error, no silent clamp | Local-only by default |
| `hoafee` | HOA/Co-Op Fee | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `lghoafee` | HOA/Co-Op Fee | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Year` | Inline error, no silent clamp | Local-only by default |
| `homemaintenance` | Home Maintenance | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `lghomemaintenance` | Home Maintenance | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Month` | Inline error, no silent clamp | Local-only by default |
| `utilities` | Utilities | Observed (confirm) | text | Confirm unit/locale | `250` | Inline error, no silent clamp | Local-only by default |
| `lgutilities` | Utilities | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Month` | Inline error, no silent clamp | Local-only by default |
| `autoloan` | Auto Loan | Observed (confirm) | text | Confirm unit/locale | `250` | Inline error, no silent clamp | Local-only by default |
| `lgautoloan` | Auto Loan | Observed (confirm) | select (Month, Year) | Confirm unit/locale | `Month` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Individual financial domains: amortization/discounting, exchange rates with source/timestamp, CPI adjustment, sales tax/VAT, debt payoff, depreciation, margin/markup, and budgeting.
- **Reference headings / topics observed:** What is a Budget?; How to Budget; Budget Template; Incomes; Expenses
- **Derivation/specification:** Exact equation/algorithm to be documented and verified prior to implementation.
- **Authoritative primary source(s):** Pending source citation and license check.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** N/A or model-versioned
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Double-precision / decimal-safe arithmetic as required by domain; avoid premature rounding.
- **Rounding and display policy:** Locale-aware formatting with documented decimal places; never display false precision.
- **Outputs:** Primary numeric result, unit, breakdown/schedule/chart where applicable, and assumption summary.
- **Assumptions, known limitations and unsupported cases:** Document boundary conditions and out-of-scope inputs explicitly.
- **Warnings/disclaimers:** Standard assumption and rounding disclosure.
- **Worked examples:** At least 3–5 reproducible worked examples (ordinary, boundary, and error cases) required before review.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `scenario`
- **Subsection UX guidance:** Show assumptions, compounding/payment timing, and source/effective date for rate- or CPI-dependent tools.
- **Layout:** Core inputs first, progressive disclosure for optional/advanced fields, accessible result hierarchy.
- **Mobile behavior:** Single-column reflow, appropriate mobile keyboard hints (`inputmode`), no horizontal scroll.
- **Keyboard and screen reader behavior:** Semantic `<label>` associations, `aria-describedby` for help/errors, full keyboard operability.
- **Error and empty states:** Preserve entered values on error; clear inline correction guidance; no destructive reset.
- **Print/share/export needs:** Print-friendly summary/schedule where helpful; no raw sensitive inputs in shareable URLs.
- **Optional data/ads/analytics dependencies:** Calculation runs 100% client-side; never blocked by ads, analytics, or network.

## Implementation and quality contract

- **Calculation package/function:** Shared TypeScript engine module under `src/lib/calculators/`
- **Input/output schema version:** `1.0.0` (draft)
- **Golden fixtures:** Ordinary, boundary, invalid, locale/unit, and precision test vectors required before merge.
- **Expression parser constraints (if applicable):** Allowlisted grammar only; no `eval` or arbitrary code execution.
- **Independent verification:** Hand derivation or authoritative reference cross-check required.
- **Browser/API/MCP parity cases:** Required if exposed via REST API or MCP in a later milestone.
- **Performance limits:** Instant client-side evaluation (< 50 ms); bounded input length and iteration counts.
- **Owner, review date, next review trigger:** Pending assignment.

## AI exposure

- **MCP/API status:** `not-exposed` (pending web engine verification and API/MCP release gate)
- **Required disambiguation questions:** Clarify units, mode, and jurisdiction/assumptions if exposed to AI clients.
- **AI-safe input subset:** Strictly schema-validated bounded inputs only.
- **Structured output fields:** `result`, `unit`, `formulaVersion`, `source`, `assumptions`, `limitations`, `warnings`
- **Client-specific UI need:** `none` (standard structured output; optional MCP Apps UI later if justified)

## Approval checklist

- [ ] User task and distinct canonical intent confirmed
- [ ] Formula/source rights and reviewer recorded
- [ ] Required/optional/conditional fields independently verified
- [ ] Golden cases and edge behavior approved
- [ ] Category-specific UX and accessibility reviewed
- [ ] SEO title/content/link plan approved; no thin/duplicate page
- [ ] Privacy/risk and AI exposure approved
- [ ] Refresh owner and correction process assigned
- [ ] Ready for publication review
