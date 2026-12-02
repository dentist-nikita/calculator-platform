# Cash Back or Low Interest Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Auto](README.md)

## Identity and discovery

- **Calculator ID:** `cash-back-or-low-interest`
- **Display name:** Cash Back or Low Interest Calculator
- **Primary category / parent navigation:** Finance → Auto
- **Code catalog ID:** `auto`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/cash-back-or-low-interest-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/cash-back-or-low-interest-calculator.html](https://www.calculator.net/cash-back-or-low-interest-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Cash Back or Low Interest Calculator task under Finance → Auto.
- **Primary query intent hypothesis:** `cash back or low interest calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Cash Back or Low Interest Calculator` (reference H1: `Cash Back or Low Interest Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Auto → Cash Back or Low Interest Calculator; related tools in `Auto`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `ccashback` | Cash Back Amount | Observed (confirm) | text | Confirm unit/locale | `1000` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest Rate (High) | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cinterestratelow` | Interest Rate (Low) | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `cloanamount` | Auto Price | Observed (confirm) | text | Confirm unit/locale | `50000` | Inline error, no silent clamp | Local-only by default |
| `cloanterm` | Loan Term | Observed (confirm) | text | Confirm unit/locale | `60` | Inline error, no silent clamp | Local-only by default |
| `cdownpayment` | Down Payment | Observed (confirm) | text | Confirm unit/locale | `10000` | Inline error, no silent clamp | Local-only by default |
| `ctradeinvalue` | Trade-in Value | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cstate` | Your State | Observed (confirm) | select (-- Select --, Alabama, Alaska, Arizona, Arkansas, California (+46 more)) | Confirm unit/locale | `-- Select --` | Inline error, no silent clamp | Local-only by default |
| `csaletax` | Sales Tax | Observed (confirm) | text | Confirm unit/locale | `7` | Inline error, no silent clamp | Local-only by default |
| `ctitlereg` | Title, Registrationand Other Fees | Observed (confirm) | text | Confirm unit/locale | `2000` | Inline error, no silent clamp | Local-only by default |
| `cttrinloan` | Include All Fees in Loan | Observed (confirm) | checkbox | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Amortized payments, effective borrowing-cost comparison, lease cash flows, incentives and fees.
- **Reference headings / topics observed:** Results; Cash Rebate; Low-Interest Financing; Which One to Choose?; Considerations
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

- **Authoritative Source:** CFPB auto-financing comparison methodology & standard fixed-rate amortizing loan formula.
- **Inputs & Bounds:** `cashBackAmount` (`0..10,000,000`, default `1000`), `highInterestRate` (`0..100`, default `5`), `lowInterestRate` (`0..100`, default `2`), `vehiclePrice` (`> 0..10,000,000`, default `50000`), `loanTermMonths` (`1..120`, default `60`), `downPayment` (`10000`), `tradeInValue` (`0`), `salesTaxRate` (`0..25`, default `7`), `titleAndFees` (`2000`), `includeFeesInLoan` (`true`).
- **Formula:** Compares Offer A (rebate reduces taxable base & principal, financed at `highInterestRate`) vs. Offer B (`$0` rebate, financed at `lowInterestRate`). `TotalCost = UpfrontCash + TradeIn + TotalLoanPayments`.
- **Worked Examples:**
  1. **Low APR Wins:** `$50,000` car, `$1,000` rebate at `5%` vs. `2%` over `60 mos` -> Low APR saves `>$2,000`.
  2. **Cash Back Wins:** `$5,000` rebate at `4.5%` vs. `3.9%` over `36 mos` -> Cash Back saves `>$3,000`.
  3. **Boundary (`0%`) & Error:** `lowInterestRate = 0%` with `includeFeesInLoan = false` -> `$40,000` loan, `$0` interest, `$666.67/mo`. `downPayment >= vehiclePrice` -> inline error.
