# Home Equity Loan Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `home-equity-loan`
- **Display name:** Home Equity Loan Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/home-equity-loan-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/home-equity-loan-calculator.html](https://www.calculator.net/home-equity-loan-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Home Equity Loan Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `home equity loan calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Home Equity Loan Calculator` (reference H1: `Home Equity Loan Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → Home Equity Loan Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cloanamount` | Loan amount | Observed (confirm) | text | Confirm unit/locale | `150000` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `8` | Inline error, no silent clamp | Local-only by default |
| `cyears` | Loan term | Observed (confirm) | text | Confirm unit/locale | `15` | Inline error, no silent clamp | Local-only by default |
| `caddoptional` | Include closing costs | Observed (confirm) | checkbox | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `corigamount` | Amount | Observed (confirm) | text | Confirm unit/locale | `7500` | Inline error, no silent clamp | Local-only by default |
| `corigisa` | Amount | Observed (confirm) | select (%, $) | Confirm unit/locale | `$` | Inline error, no silent clamp | Local-only by default |
| `corigpaid` | deducted from loan | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `deduct` | Inline error, no silent clamp | Local-only by default |
| `chousevalue` | $0.00 | Observed (confirm) | text | Confirm unit/locale | `600,000` | Inline error, no silent clamp | Local-only by default |
| `cmbalance` | Current value of your house | Observed (confirm) | text | Confirm unit/locale | `250,000` | Inline error, no silent clamp | Local-only by default |
| `ltv` | Outstanding balance of your mortgage | Observed (confirm) | select (90%, 85%, 80%, 75%, 70%, 60%) | Confirm unit/locale | `80%` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** Monthly pay: $1,433.48; Amortization schedule; The loan amount you can borrow; What is a home equity loan?; Costs associated with a home equity loan; Usage and alternatives to home equity loans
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

- **Authoritative Source:** CFPB Truth in Lending Act (Regulation Z, 12 CFR § 1026.22) for APR; standard fixed-rate mortgage amortization.
- **Inputs & Bounds:** `loanAmount` (`0 < x <= 100,000,000`, default `150000`), `interestRate` (`0 <= x <= 100`, default `8`), `loanTermYears` (integer `1..40`, default `15`), optional `closingCosts` (`$0..100,000,000` or `0%..50%`, default `7500`), `closingCostMode` (`deduct | upfront | finance`), `homeValue` (`600000`), `mortgageBalance` (`250000`), `maxLtvPercent` (`80`).
- **Formula:** `M = L * [r(1 + r)^n] / [(1 + r)^n - 1]` (`L / n` when `r = 0`). APR solved via bisection equating `NetAmountFinanced` to PV of `M`. `MaxEquity = max(0, HomeValue * MaxLTV% - MortgageBalance)`.
- **Worked Examples:**
  1. **Ordinary:** `$150,000`, `8%`, `15 yrs`, no closing costs -> `$1,433.48/mo`, `$108,026.07` total interest, `8.00%` APR.
  2. **Closing Costs Deducted:** `$150,000`, `8%`, `15 yrs`, `$7,500` deducted -> `$142,500` net proceeds, `8.79%` effective APR.
  3. **Boundary (`0%`) & Error:** `$120,000`, `0%`, `10 yrs` -> `$1,000.00/mo`, `$0` interest. `loanAmount = 0` -> inline error on `loanAmount`.
