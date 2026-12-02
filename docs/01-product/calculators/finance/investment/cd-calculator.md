# CD Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `cd`
- **Display name:** CD Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/cd-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/cd-calculator.html](https://www.calculator.net/cd-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** CD Calculator task under Finance → Investment.
- **Primary query intent hypothesis:** `cd calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `CD Calculator` (reference H1: `CD Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Investment → CD Calculator; related tools in `Investment`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cstartingprinciple` | Initial deposit | Observed (confirm) | text | Confirm unit/locale | `10000` | Inline error, no silent clamp | Local-only by default |
| `cinterestrate` | Interest rate | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `ccompound` | Compound | Observed (confirm) | select (annually (APY), semiannually, quarterly, monthly (APR), continuously) | Confirm unit/locale | `annually (APY)` | Inline error, no silent clamp | Local-only by default |
| `cyears` | Deposit length | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `cmonths` | Deposit length | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `ctaxtrate` | Marginal tax rate | Observed (confirm) | text | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Simple/compound interest; periodic cash-flow future and present values; annualized return; ROI; IRR/NPV; bond and fund assumptions.
- **Reference headings / topics observed:** Results; Accumulation Schedule; What is a Certificate of Deposit?; FDIC-Backed; Where and How to Purchase CDs; History of CDs; How to Use CDs; Withdrawing from a CD
- **Derivation/specification:**
  - Term in years: `t = years + months / 12` (requires `years * 12 + months >= 1`, `years in [0, 50]`, `months in [0, 11]`).
  - Pre-tax maturity value: `A = P * exp(r * t)` for continuous compounding; `A = P * (1 + r / n)^(n * t)` for `n in {1, 2, 4, 12, 365}`.
  - Effective APY: `(1 + r / n)^n - 1` (or `exp(r) - 1`).
  - Tax impact (`marginalTaxRate in [0, 60]`): `estimatedTax = (A - P) * (taxRate / 100)`, `afterTaxBalance = P + (A - P) * (1 - taxRate / 100)`.
- **Authoritative primary source(s):** Standard Time Value of Money / Federal Reserve Regulation DD (Truth in Savings APY formula).
- **Worked examples (verified):**
  1. Ordinary: `P = $10,000`, `r = 5%`, `annually`, `3 yr 0 mo`, `tax = 0%` → `A = $11,576.25`, `Interest = $1,576.25`, `APY = 5.00%`.
  2. Monthly + Tax: `P = $25,000`, `r = 4.8%`, `monthly`, `2 yr 6 mo`, `tax = 22%` → `Pre-tax A = $28,180.50`, `APY = 4.91%`, `Tax = $699.71`, `After-tax A = $27,480.79`.
  3. Boundary (`0%` rate): `P = $10,000`, `r = 0%`, `3 yr` → `A = $10,000.00`, `Interest = $0.00`.
  4. Error: `years = 0, months = 0` → inline error `"Total deposit term must be at least 1 month."`.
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
- **Subsection UX guidance:** Make compounding, contribution timing, rate type, fees and uncertainty explicit. Returns must not imply a guarantee.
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
