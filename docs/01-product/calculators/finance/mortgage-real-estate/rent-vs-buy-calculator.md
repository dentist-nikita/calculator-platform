# Rent vs. Buy Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `rent-vs-buy`
- **Display name:** Rent vs. Buy Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/rent-vs-buy-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/rent-vs-buy-calculator.html](https://www.calculator.net/rent-vs-buy-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Rent vs. Buy Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `rent vs. buy calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Rent vs. Buy Calculator` (reference H1: `Rent vs. Buy Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → Rent vs. Buy Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `chomeprice` | Home price | Observed (confirm) | text | Confirm unit/locale | `500000` | Inline error, no silent clamp | Local-only by default |
| `cdownpay` | Down payment | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `cinterest` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `7.125` | Inline error, no silent clamp | Local-only by default |
| `cloanterm` | Loan term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `cbuyclosing` | Buying closing costs | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `cpropertytax` | Property tax | Observed (confirm) | text | Confirm unit/locale | `1.5` | Inline error, no silent clamp | Local-only by default |
| `cpropertytaxincrease` | Property tax increase | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `chomeinsurance` | Home insurance | Observed (confirm) | text | Confirm unit/locale | `2500` | Inline error, no silent clamp | Local-only by default |
| `choa` | HOA fee | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cmaintenance` | Maintenance cost | Observed (confirm) | text | Confirm unit/locale | `1.5` | Inline error, no silent clamp | Local-only by default |
| `cvalueincrease` | Home value appreciation | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `ccostinsuranceincrease` | Cost/insurance increase | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `csellclosing` | Selling closing costs | Observed (confirm) | text | Confirm unit/locale | `7` | Inline error, no silent clamp | Local-only by default |
| `crental` | Monthly rental fee | Observed (confirm) | text | Confirm unit/locale | `3000` | Inline error, no silent clamp | Local-only by default |
| `crentalincrease` | Rental fee increase | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `crentinsurance` | Renter's insurance | Observed (confirm) | text | Confirm unit/locale | `15` | Inline error, no silent clamp | Local-only by default |
| `cdeposit` | Security deposit | Observed (confirm) | text | Confirm unit/locale | `3000` | Inline error, no silent clamp | Local-only by default |
| `cupfront` | Upfront cost | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cinvestreturn` | Average investment return | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cfedtax` | Marginal federal tax rate | Observed (confirm) | text | Confirm unit/locale | `25` | Inline error, no silent clamp | Local-only by default |
| `cstatetax` | Marginal state tax rate | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cfilestatus` | Marginal state tax rate | Observed (confirm) | select (single, married filing jointly, married filing separately, head of household, qualified widow) | Confirm unit/locale | `married filing jointly` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** Result; What to Expect When Buying a Home; What to Know When Renting; Should I Consider Buying or Renting?
- **Derivation/specification:**
  - Annual cash-flow and net-wealth comparison over years $y = 1 \dots N_{\max}$ ($\max(\text{holdingYears}, \text{loanTermYears})$, capped at 30 years for schedule):
  - **Buying:** Initial outlay $= \text{downPayment} + \text{homePrice} \cdot \text{buyingClosing}\%$. Each year tracks amortized mortgage P&I, escalating property tax, insurance, HOA, maintenance, and US itemized tax savings ($\max(0, \text{interest}_y + \min(\text{propTax}_y, 10{,}000) - \text{standardDeduction}) \cdot \text{marginalTaxRate}$). Ending net wealth at year $y$ is $\text{homeValue}_y (1 - \text{sellingClosing}\%) - \text{loanBalance}_y$.
  - **Renting:** Renter invests initial outlay minus upfront rent cost and refundable security deposit at `investmentReturnPercent`%/yr, and invests/withdraws the annual cash-flow difference $(\text{buyOutflow}_y - \text{rentOutflow}_y)$ each year. Ending net wealth at year $y$ is $\text{portfolio}_y + \text{securityDeposit}$.
  - **Net Advantage of Buying (Year $y$):** $\text{buyerNetWealth}_y - \text{renterNetWealth}_y$. Positive values favor buying; negative values favor renting. Break-even year is the first year where $\text{netAdvantage} \ge 0$.
- **Authoritative primary source(s):** CFPB Homeownership & Renting comparison principles; IRS Publication 936 (Home Mortgage Interest Deduction) and standard deduction rules.
- **Worked examples:**
  1. **Ordinary:** $\$500{,}000$ home, $20\%$ down, $7.125\%$ APR, 30 yr, $\$3{,}000$/mo rent, $3\%$ appreciation/inflation, $5\%$ investment return $\implies$ renting is ahead in Year 1–7, buying breaks even later as rent escalates and mortgage principal amortizes.
  2. **Boundary (short hold, Year 1):** Buying closing ($2\%$) + selling closing ($7\%$) = $9\%$ transaction friction makes renting cheaper in Year 1.
  3. **Invalid input:** `homePrice <= 0`, `monthlyRent <= 0`, or `downPaymentPercent >= 100` $\implies$ inline field-specific error.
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
