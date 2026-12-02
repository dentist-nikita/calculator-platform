# Auto Lease Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Auto](README.md)

## Identity and discovery

- **Calculator ID:** `auto-lease`
- **Display name:** Auto Lease Calculator
- **Primary category / parent navigation:** Finance → Auto
- **Code catalog ID:** `auto`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/auto-lease-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/auto-lease-calculator.html](https://www.calculator.net/auto-lease-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Auto Lease Calculator task under Finance → Auto.
- **Primary query intent hypothesis:** `auto lease calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Auto Lease Calculator` (reference H1: `Auto Lease Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Auto → Auto Lease Calculator; related tools in `Auto`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cloanamount` | Auto Price Monthly Pay | Observed (confirm) | text | Confirm unit/locale | `50000` | Inline error, no silent clamp | Local-only by default |
| `cmonthlypay` | Auto Price Monthly Pay | Observed (confirm) | text | Confirm unit/locale | `600` | Inline error, no silent clamp | Local-only by default |
| `cloanterm` | Lease Term | Observed (confirm) | text | Confirm unit/locale | `36` | Inline error, no silent clamp | Local-only by default |
| `cratetype` | months | Observed (confirm) | select (Interest Rate(%), Money Factor) | Confirm unit/locale | `Money Factor` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest Rate(%)Money Factor | Observed (confirm) | text | Confirm unit/locale | `0.00208` | Inline error, no silent clamp | Local-only by default |
| `cdownpayment` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `10000` | Inline error, no silent clamp | Local-only by default |
| `ctradeinvalue` | Trade-in Value | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `csaletax` | Sales Tax | Observed (confirm) | text | Confirm unit/locale | `7` | Inline error, no silent clamp | Local-only by default |
| `cresidualvalue` | Residual Value | Observed (confirm) | text | Confirm unit/locale | `24000` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Amortized payments, effective borrowing-cost comparison, lease cash flows, incentives and fees.
- **Reference headings / topics observed:** Auto Leases; Why Lease?; Getting out of a Car Lease Early; Explanation of How the Calculator Computes Monthly Leases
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
- **Subsection UX guidance:** State whether taxes/fees are financed and show total cash due and total paid.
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

## Verified Implementation Contract (`en-US`, v1.0.0)

- **Authoritative Source:** Federal Reserve Board / CFPB "Keys to Vehicle Leasing" standard lease payment formula.
- **Modes & Inputs:** `mode` (`payment | price`), `autoPrice` (`50000`), `targetMonthlyPayment` (`600`), `leaseTermMonths` (`1..120`, default `36`), `rateType` (`money-factor | apr`), `rateValue` (`0.00208` MF), `downPayment` (`10000`), `tradeInValue` (`0`), `salesTaxRate` (`7`), `residualValue` (`24000` or `%`).
- **Formula:** `AdjustedCapCost = AutoPrice - DownPayment - TradeIn`; `MF = APR / 2400`; `Depreciation = (AdjustedCapCost - Residual) / n`; `FinanceCharge = (AdjustedCapCost + Residual) * MF`; `TotalMonthly = (Depreciation + FinanceCharge) * (1 + TaxRate)`.
- **Worked Examples:**
  1. **Monthly Payment:** `$50,000` price, `$10,000` down, `$24,000` residual, `36 mos`, `0.00208` MF, `7%` tax -> `$444.44` dep + `$133.12` fin + `$40.43` tax = `$617.99/mo`.
  2. **Max Auto Price:** Target `$617.994/mo` with same terms -> `$50,000` max auto price.
  3. **Boundary (`0%`) & Error:** `0%` APR, `50%` residual -> `$0` finance charge. `residualValue > adjustedCapCost` -> inline error.
