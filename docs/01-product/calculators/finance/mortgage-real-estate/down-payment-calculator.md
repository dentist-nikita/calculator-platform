# Down Payment Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `down-payment`
- **Display name:** Down Payment Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/down-payment-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/down-payment-calculator.html](https://www.calculator.net/down-payment-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Down Payment Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `down payment calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Down Payment Calculator` (reference H1: `Down Payment Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → Down Payment Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `ccashamount1` | Upfront Cash Available | Observed (confirm) | text | Confirm unit/locale | `100000` | Inline error, no silent clamp | Local-only by default |
| `cdownpaypct1` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `cincludeclosingcost1` | Include Closing Costs | Observed (confirm) | checkbox | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `cclosingcost1` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cclosingcostunit1` | Down Payment | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `cinterest1` | Interest Rate | Observed (confirm) | text | Confirm unit/locale | `7.125` | Inline error, no silent clamp | Local-only by default |
| `cloanterm1` | Loan Term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `c2homeprice` | Home Price | Observed (confirm) | text | Confirm unit/locale | `500000` | Inline error, no silent clamp | Local-only by default |
| `c2downpaypct` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `c2includeclosingcost` | Include Closing Costs | Observed (confirm) | checkbox | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `c2closingcost` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `c2closingcostunit` | Down Payment | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `c2interest` | Interest Rate | Observed (confirm) | text | Confirm unit/locale | `7.125` | Inline error, no silent clamp | Local-only by default |
| `c2loanterm` | Loan Term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `c3homeprice` | Home Price | Observed (confirm) | text | Confirm unit/locale | `500000` | Inline error, no silent clamp | Local-only by default |
| `c3downpaypct` | Upfront Cash Available | Observed (confirm) | text | Confirm unit/locale | `100000` | Inline error, no silent clamp | Local-only by default |
| `c3includeclosingcost` | Include Closing Costs | Observed (confirm) | checkbox | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `c3closingcost` | Upfront Cash Available | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `c3closingcostunit` | Upfront Cash Available | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `c3interest` | Interest Rate | Observed (confirm) | text | Confirm unit/locale | `7.125` | Inline error, no silent clamp | Local-only by default |
| `c3loanterm` | Loan Term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** Use the Upfront Cash Available; Home Price: $434,783; Use the Home Price; Cash Needed: $115,000; Use the Home Price and Upfront Cash Available; Down Payment: 17.0%; What is a Down Payment?; Closing Costs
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
- **Subsection UX guidance:** Separate loan principal/interest from taxes, insurance, fees, maintenance, and assumptions; FHA/VA programs require jurisdiction and dated eligibility/rule sources.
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

- **Authoritative Source:** CFPB Owning a Home closing-cost & down-payment guidance; standard fixed-rate mortgage P&I formula.
- **Modes & Inputs:** `mode` (`from-cash | from-price | from-both`), `upfrontCash` (`100000`), `homePrice` (`500000`), `downPaymentPercent` (`20`), `includeClosingCosts` (`true`), `closingCosts` (`3%` or `$`), `interestRate` (`7.125%`), `loanTermYears` (`1..40`, default `30`).
- **Formulas:**
  - `from-cash`: `HomePrice = UpfrontCash / (DP% + CC%)` (or `(UpfrontCash - CC$) / DP%`).
  - `from-price`: `CashNeeded = HomePrice * DP% + ClosingCosts`.
  - `from-both`: `DP% = (UpfrontCash - ClosingCosts) / HomePrice * 100`.
- **Worked Examples:**
  1. **From Cash:** `$100,000` cash, `20%` down, `3%` closing -> `$434,783` home price (`$86,957` down + `$13,043` closing).
  2. **From Price:** `$500,000` price, `20%` down, `3%` closing -> `$115,000` cash needed.
  3. **Find % & Error:** `$500,000` price, `$100,000` cash, `3%` closing -> `17.0%` down (PMI likely). `upfrontCash < closingCosts` -> inline error.
