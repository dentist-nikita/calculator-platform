# Refinance Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Mortgage and Real Estate](README.md)

## Identity and discovery

- **Calculator ID:** `refinance`
- **Display name:** Refinance Calculator
- **Primary category / parent navigation:** Finance → Mortgage and Real Estate
- **Code catalog ID:** `mortgage-real-estate`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/refinance-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/refinance-calculator.html](https://www.calculator.net/refinance-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Refinance Calculator task under Finance → Mortgage and Real Estate.
- **Primary query intent hypothesis:** `refinance calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Refinance Calculator` (reference H1: `Refinance Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Mortgage and Real Estate → Refinance Calculator; related tools in `Mortgage and Real Estate`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cloandata` | Current loan | Observed (confirm) | select (I know my remaining balance, I know the original loan amount) | Confirm unit/locale | `I know my remaining balance` | Inline error, no silent clamp | Local-only by default |
| `crbalance` | Remaining balance | Observed (confirm) | text | Confirm unit/locale | `250000` | Inline error, no silent clamp | Local-only by default |
| `cmpay` | Monthly payment | Observed (confirm) | text | Confirm unit/locale | `1800` | Inline error, no silent clamp | Local-only by default |
| `cloanamount` | Original loan amount | Observed (confirm) | text | Confirm unit/locale | `300000` | Inline error, no silent clamp | Local-only by default |
| `cloanterm` | Loan term | Observed (confirm) | text | Confirm unit/locale | `30` | Inline error, no silent clamp | Local-only by default |
| `cyears` | Time remaining | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `cmonths` | Time remaining | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `7` | Inline error, no silent clamp | Local-only by default |
| `cnyears` | New loan term | Observed (confirm) | text | Confirm unit/locale | `20` | Inline error, no silent clamp | Local-only by default |
| `cninterestrate` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `cpoints` | Points | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `ccosts` | Costs and fees | Observed (confirm) | text | Confirm unit/locale | `1500` | Inline error, no silent clamp | Local-only by default |
| `ccashout` | Cash out amount | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Time value of money, amortization, APR/fee normalization, cash-flow comparison, affordability and rental-property scenarios.
- **Reference headings / topics observed:** What is Loan Refinancing?; Reasons to Refinance; Refinance Mortgages; Refinance Student Loans; Refinance Car Loans; Refinance Credit Cards; Refinance Personal Loans
- **Derivation/specification:**
  - **Modes:** `remaining-balance` (user enters remaining balance, current monthly payment, current APR) and `original-loan` (user enters original loan amount, original term in years, remaining time in years + months, current APR).
  - **Current loan remaining term & balance:**
    - In `remaining-balance` mode: for balance $B > 0$, monthly payment $M_1 > B \cdot r_1$ (where $r_1 = \text{APR}_1 / 1200$):
      - If $r_1 = 0$: $n_1 = B / M_1$.
      - If $r_1 > 0$: $n_1 = -\ln(1 - (B \cdot r_1) / M_1) / \ln(1 + r_1)$.
    - In `original-loan` mode: $M_1 = L_0 \cdot [r_1(1 + r_1)^{N_0}] / [(1 + r_1)^{N_0} - 1]$ (or $L_0 / N_0$ when $r_1 = 0$), and $B = M_1 \cdot (1 - (1 + r_1)^{-n_1}) / r_1$ (or $M_1 \cdot n_1$ when $r_1 = 0$).
  - **New loan:** $L_2 = B + \text{cashOut}$, $n_2 = \text{newTermYears} \times 12$, $r_2 = \text{APR}_2 / 1200$, $M_2 = L_2 \cdot [r_2(1 + r_2)^{n_2}] / [(1 + r_2)^{n_2} - 1]$.
  - **Upfront costs & savings:** `pointsCost = L_2 * (points / 100)`, `totalUpfrontCosts = pointsCost + closingCosts`, `monthlySavings = M_1 - M_2`, `breakEvenMonths = monthlySavings > 0 ? totalUpfrontCosts / monthlySavings : null`, `lifetimeSavings = (M_1 * n_1 - B) - (M_2 * n_2 - L_2) - totalUpfrontCosts`.
- **Authoritative primary source(s):** Consumer Financial Protection Bureau (CFPB) mortgage amortization & Regulation Z (TILA) formulas; Federal Reserve Board TVM conventions.
- **Worked examples:**
  1. **Ordinary (`remaining-balance`):** $B = \$250{,}000$, $M_1 = \$1{,}800$, $\text{APR}_1 = 7\%$ ($n_1 \approx 285.69$ mo); new loan 20 yr at $6\%$ APR, 2 points ($\text{\$5,000}$) + $\$1{,}500$ closing costs, $\$0$ cash out $\implies M_2 = \$1{,}791.08$, monthly savings $\$8.92/\text{mo}$, upfront costs $\$6{,}500$, lifetime savings $\$77{,}908.35$.
  2. **Boundary (`0%` APR):** $B = \$120{,}000$, $M_1 = \$1{,}000$, $\text{APR}_1 = 0\%$ ($n_1 = 120$ mo); new loan 10 yr at $0\%$ APR, 0 points, $\$0$ costs $\implies M_2 = \$1{,}000.00$, $\$0$ monthly savings, $\$0$ lifetime savings.
  3. **Invalid input:** $B = \$250{,}000$, $\text{APR}_1 = 7\%$, $M_1 = \$1{,}200$ (less than monthly interest $\$1{,}458.33$) $\implies$ inline error on `currentMonthlyPayment`.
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
