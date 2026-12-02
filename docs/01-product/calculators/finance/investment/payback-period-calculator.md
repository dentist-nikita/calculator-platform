# Payback Period Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `payback-period`
- **Display name:** Payback Period Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/payback-period-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/payback-period-calculator.html](https://www.calculator.net/payback-period-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Payback Period Calculator task under Finance → Investment.
- **Primary query intent hypothesis:** `payback period calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Payback Period Calculator` (reference H1: `Payback Period Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Investment → Payback Period Calculator; related tools in `Investment`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `initialinvestment1` | Initial Investment | Observed (confirm) | text | Confirm unit/locale | `100000` | Inline error, no silent clamp | Local-only by default |
| `cashflow` | Cash Flow | Observed (confirm) | text | Confirm unit/locale | `30000` | Inline error, no silent clamp | Local-only by default |
| `cashflowchange` | /Year | Observed (confirm) | select (Increase, Decrease) | Confirm unit/locale | `Increase` | Inline error, no silent clamp | Local-only by default |
| `cashflowchangerate` | Increase Decrease | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `years` | Number of Years | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `discountrate` | Discount Rate | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `initialinvestment2` | Initial Investment | Observed (confirm) | text | Confirm unit/locale | `100000` | Inline error, no silent clamp | Local-only by default |
| `discountrate2` | Discount Rate | Observed (confirm) | text | Confirm unit/locale | `10` | Inline error, no silent clamp | Local-only by default |
| `am1` | Year 1. | Observed (confirm) | text | Confirm unit/locale | `5000` | Inline error, no silent clamp | Local-only by default |
| `am2` | Year 2. | Observed (confirm) | text | Confirm unit/locale | `25000` | Inline error, no silent clamp | Local-only by default |
| `am3` | Year 3. | Observed (confirm) | text | Confirm unit/locale | `35000` | Inline error, no silent clamp | Local-only by default |
| `am4` | Year 4. | Observed (confirm) | text | Confirm unit/locale | `40000` | Inline error, no silent clamp | Local-only by default |
| `am5` | Year 5. | Observed (confirm) | text | Confirm unit/locale | `30000` | Inline error, no silent clamp | Local-only by default |
| `am6` | Year 6. | Observed (confirm) | text | Confirm unit/locale | `10000` | Inline error, no silent clamp | Local-only by default |
| `am7` | Year 7. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am8` | Year 8. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am9` | Year 9. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am10` | Year 10. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am11` | Year 11. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am12` | Year 12. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am13` | Year 13. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am14` | Year 14. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am15` | Year 15. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am16` | Year 16. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `am17` | Year 17. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Simple/compound interest; periodic cash-flow future and present values; annualized return; ROI; IRR/NPV; bond and fund assumptions.
- **Reference headings / topics observed:** Fixed Cash Flow; Irregular Cash Flow Each Year; Cash Flow; Discounted Cash Flow; Discount Rate; Payback Period; Discounted Payback Period
- **Derivation/specification:**
  - Modes: `"fixed"` (`initialInvestment > 0`, `annualCashFlow > 0`, `cashFlowChangeDirection`, `cashFlowChangeRate in [0, 100]`, `years in [1, 50]`, `discountRate in [0, 50]`) and `"irregular"` (1–20 signed annual cash flows).
  - Simple payback: first year `t` where `cum_prev < 0` and `cum >= 0` → `(t - 1) + (-cum_prev / CF_t)`.
  - Discounted payback: same on `DCF_t = CF_t / (1 + d)^t`.
  - `NPV = -I_0 + sum(DCF_t)`, `ROI = ((sum(CF_t) - I_0) / I_0) * 100`.
- **Authoritative primary source(s):** CFA Institute Corporate Finance / Capital Budgeting Standards.
- **Worked examples (verified):**
  1. Steady: `I_0 = $100,000`, `CF = $30,000/yr`, `0%` change, `5 yr`, `d = 10%` → `Simple Payback = 3.33 yr`, `Discounted Payback = 4.30 yr`.
  2. Irregular: `I_0 = $100,000`, `[5000, 25000, 35000, 40000, 30000, 10000]` → `Simple Payback = 3.875 yr`, `Total Inflow = $145,000`, `Net Profit = $45,000`.
  3. Boundary (unrecovered): `I_0 = $100,000`, `CF = $10,000/yr`, `5 yr` → `paybackPeriodYears = null` ("Not recovered in 5 yr").
  4. Error: `I_0 = 0` → inline error `"Initial investment must be greater than 0."`.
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
