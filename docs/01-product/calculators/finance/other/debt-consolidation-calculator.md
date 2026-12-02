# Debt Consolidation Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `debt-consolidation`
- **Display name:** Debt Consolidation Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/debt-consolidation-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/debt-consolidation-calculator.html](https://www.calculator.net/debt-consolidation-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Debt Consolidation Calculator task under Finance → Other.
- **Primary query intent hypothesis:** `debt consolidation calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Debt Consolidation Calculator` (reference H1: `Debt Consolidation Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Other → Debt Consolidation Calculator; related tools in `Other`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cnm1` | 1. | Observed (confirm) | text | Confirm unit/locale | `Credit card 1` | Inline error, no silent clamp | Local-only by default |
| `cbal1` | 1. | Observed (confirm) | text | Confirm unit/locale | `10000` | Inline error, no silent clamp | Local-only by default |
| `cmpy1` | 1. | Observed (confirm) | text | Confirm unit/locale | `260` | Inline error, no silent clamp | Local-only by default |
| `cint1` | 1. | Observed (confirm) | text | Confirm unit/locale | `17.99` | Inline error, no silent clamp | Local-only by default |
| `cnm2` | 2. | Observed (confirm) | text | Confirm unit/locale | `Credit card 2` | Inline error, no silent clamp | Local-only by default |
| `cbal2` | 2. | Observed (confirm) | text | Confirm unit/locale | `7500` | Inline error, no silent clamp | Local-only by default |
| `cmpy2` | 2. | Observed (confirm) | text | Confirm unit/locale | `190` | Inline error, no silent clamp | Local-only by default |
| `cint2` | 2. | Observed (confirm) | text | Confirm unit/locale | `19.99` | Inline error, no silent clamp | Local-only by default |
| `cnm3` | 3. | Observed (confirm) | text | Confirm unit/locale | `High interest debt` | Inline error, no silent clamp | Local-only by default |
| `cbal3` | 3. | Observed (confirm) | text | Confirm unit/locale | `6500` | Inline error, no silent clamp | Local-only by default |
| `cmpy3` | 3. | Observed (confirm) | text | Confirm unit/locale | `180` | Inline error, no silent clamp | Local-only by default |
| `cint3` | 3. | Observed (confirm) | text | Confirm unit/locale | `18.99` | Inline error, no silent clamp | Local-only by default |
| `cnm4` | 4. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cbal4` | 4. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cmpy4` | 4. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cint4` | 4. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cnm5` | 5. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cbal5` | 5. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cmpy5` | 5. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cint5` | 5. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cnm6` | 6. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cbal6` | 6. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cmpy6` | 6. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cint6` | 6. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cnm7` | 7. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Individual financial domains: amortization/discounting, exchange rates with source/timestamp, CPI adjustment, sales tax/VAT, debt payoff, depreciation, margin/markup, and budgeting.
- **Reference headings / topics observed:** Debt Consolidation; Considerations; Fix the Real Problem First
- **Derivation/specification:**
  - Existing debts: each debt amortized independently at its own monthly payment and APR (`minPayment > balance * APR / 1200`).
  - Consolidation loan: `loanPrincipal = sum(existingBalances)`, `originationFeeAmount = loanPrincipal * fee% / 100`, `consolidatedMonthlyPayment = amortize(loanPrincipal, loanApr, loanTermMonths)`, `consolidatedTotalCost = consolidatedMonthlyPayment * loanTermMonths + originationFeeAmount`.
  - Actuarial Real APR solved via bisection on net proceeds `loanPrincipal - originationFeeAmount`.
  - Input bounds: `loanApr` `0%..100%`, `loanTermMonths` `1..360`, `originationFeePercent` `0%..25%`.
- **Authoritative primary source(s):** Standard loan amortization + Truth in Lending Regulation Z actuarial APR.
- **Worked examples:**
  1. Ordinary: `$24,000` across 3 cards (`~18.9%` avg APR, `$630/mo`) consolidated at `10.5%` for `36` mo with `3%` fee (`$720`) → `$780.06/mo`, `>12%` Real APR, positive net savings.
  2. Boundary (`0%` APR, `0%` fee): `$24,000` for `24` mo → `$1,000/mo`, `0%` Real APR, `$0` interest.
  3. Error: Existing debt payment `<=` first-month interest → inline error on that debt's `minPayment`.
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
