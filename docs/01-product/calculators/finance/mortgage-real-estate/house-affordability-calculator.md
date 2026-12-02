# House Affordability Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `house-affordability`
- **Display name:** House Affordability Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/house-affordability-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/house-affordability-calculator.html](https://www.calculator.net/house-affordability-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** House Affordability Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `house affordability calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `How Much House Can I Afford? - House Affordability Calculator` (reference H1: `How Much House Can I Afford?`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → House Affordability Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cannualincome` | Annual household income | Observed (confirm) | text | Confirm unit/locale | `120000` | Inline error, no silent clamp | Local-only by default |
| `cloanterm` | Mortgage loan term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `7.125` | Inline error, no silent clamp | Local-only by default |
| `cmonthlydebt` | Monthly debt payback | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cdownpercent` | Down payment | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `cdownpaymentunit` | Down payment | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `cpropertytax` | Property tax | Observed (confirm) | text | Confirm unit/locale | `1.5` | Inline error, no silent clamp | Local-only by default |
| `cpropertytaxunit` | Property tax | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `choa` | HOA or co-op fee | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `choaunit` | HOA or co-op fee | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `cinsurance` | Insurance | Observed (confirm) | text | Confirm unit/locale | `0.5` | Inline error, no silent clamp | Local-only by default |
| `cinsuranceunit` | Insurance | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `cdtiunit` | Debt-to-income (DTI) ratio | Observed (confirm) | select (Conventional loan (28/36 rule), FHA loan (31% front-end, 43% back-end), VA loan (41%), 10%, 15%, 20% (+6 more)) | Confirm unit/locale | `Conventional loan (28/36 rule)` | Inline error, no silent clamp | Local-only by default |
| `c2budget` | Budget for house | Observed (confirm) | text | Confirm unit/locale | `3500` | Inline error, no silent clamp | Local-only by default |
| `c2loanterm` | Mortgage loan term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `c2interestrate` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `7.125` | Inline error, no silent clamp | Local-only by default |
| `c2downpercent` | Down payment | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `c2downpaymentunit` | Down payment | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `c2coverfees` | Include the tax and fees below into the budget | Observed (confirm) | checkbox | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `c2propertytax` | Property tax | Observed (confirm) | text | Confirm unit/locale | `1.5` | Inline error, no silent clamp | Local-only by default |
| `c2propertytaxunit` | Property tax | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `c2hoa` | HOA or co-op fee | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `c2hoaunit` | HOA or co-op fee | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `c2insurance` | Insurance | Observed (confirm) | text | Confirm unit/locale | `0.5` | Inline error, no silent clamp | Local-only by default |
| `c2insuranceunit` | Insurance | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** House Affordability Calculator; House affordability based on fixed, monthly budgets; Front-End Ratio; Back-End Ratio; Conventional Loans and the 28/36 Rule; FHA Loans; VA Loans; Custom Debt-to-Income Ratios
- **Derivation/specification:**
  - **Modes:** `income` (Income & DTI-based) and `budget` (Fixed Monthly Budget-based).
  - **DTI Presets (`income` mode):** `conventional` (28% front-end / 36% back-end), `fha` (31% / 43%), `va` (41% / 41%), `custom` (user-specified DTI %).
  - **Max monthly housing budget ($B_{\max}$):**
    - `income` mode: $B_{\max} = \max(0, \min(\text{grossMonthlyIncome} \cdot r_{\text{front}}, \text{grossMonthlyIncome} \cdot r_{\text{back}} - \text{monthlyDebt}))$.
    - `budget` mode: $B_{\max} = \text{monthlyBudget}$.
  - **Home Price ($P$) closed-form solution:** Let $c$ be the monthly P&I factor per dollar of loan ($c = r(1+r)^n / ((1+r)^n - 1)$ for $r > 0$, or $1/n$ for $r = 0$), $f_{\text{fixed}}$ be dollar-denominated monthly taxes/insurance/HOA, and $p_{\text{prop}}$ be the monthly rate per dollar of home price for percentage-based taxes/insurance/HOA.
    - Percent down payment ($d = \text{downPayment}/100$): $P = \max(0, (B_{\max} - f_{\text{fixed}}) / ((1 - d)c + p_{\text{prop}}))$.
    - Fixed dollar down payment ($D$): $P = \max(0, (B_{\max} - f_{\text{fixed}} + D \cdot c) / (c + p_{\text{prop}}))$ when $P > D$, else $P = (B_{\max} - f_{\text{fixed}}) / p_{\text{prop}}$.
- **Authoritative primary source(s):** Fannie Mae Selling Guide (28/36 & DTI), HUD/FHA Handbook 4000.1 (31/43), VA Pamphlet 26-7 (41% DTI), CFPB mortgage payment formula.
- **Worked examples:**
  1. **Ordinary (`income`):** $\$120{,}000$/yr, 30 yr, $7.125\%$ APR, $\$0$ debt, $20\%$ down, $1.5\%$ property tax, $0.5\%$ insurance, Conventional (28/36) $\implies B_{\max} = \$2{,}800$, affordable home price $\$396{,}801.79$ (loan $\$317{,}441.43$).
  2. **Boundary (`0%` APR, `budget` mode):** $\$2{,}500$/mo budget, 20 yr, $0\%$ APR, $\$50{,}000$ down, taxes/fees excluded $\implies$ loan $\$600{,}000$, home price $\$650{,}000$.
  3. **Invalid input:** Down payment $\ge 100\%$ in `%` mode or `annualIncome <= 0` $\implies$ inline field-specific error.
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
