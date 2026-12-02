# Bond Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `bond`
- **Display name:** Bond Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** B (empirical/scientific model — primary source, applicability range, model version, domain review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/bond-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/bond-calculator.html](https://www.calculator.net/bond-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Bond Calculator task under Finance → Investment.
- **Primary query intent hypothesis:** `bond calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Bond Calculator` (reference H1: `Bond Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Investment → Bond Calculator; related tools in `Investment`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cprice` | Price | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `cface` | Face value | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cyield` | Yield | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `cyears` | Time to maturity | Observed (confirm) | text | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |
| `ccoupon` | Annual coupon | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cunit` | Annual coupon | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `cfrequency` | Coupon frequency | Observed (confirm) | select (annually, semiannually, quarterly, monthly) | Confirm unit/locale | `annually` | Inline error, no silent clamp | Local-only by default |
| `cface2` | Face value | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `cyield2` | Yield | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `ccoupon2` | Annual coupon | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cunit2` | Annual coupon | Observed (confirm) | select (%, $) | Confirm unit/locale | `%` | Inline error, no silent clamp | Local-only by default |
| `cfrequency2` | Coupon frequency | Observed (confirm) | select (annually, semiannually, quarterly, monthly) | Confirm unit/locale | `annually` | Inline error, no silent clamp | Local-only by default |
| `cmdate` | Maturity date | Observed (confirm) | date | Confirm unit/locale | `2029-11-27` | Inline error, no silent clamp | Local-only by default |
| `csdate` | Settlement date | Observed (confirm) | date | Confirm unit/locale | `2026-12-01` | Inline error, no silent clamp | Local-only by default |
| `cset` | 30/360 | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `b` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Simple/compound interest; periodic cash-flow future and present values; annualized return; ROI; IRR/NPV; bond and fund assumptions.
- **Reference headings / topics observed:** Results; Bond pricing calculator; Results; What is a bond?; Bond structure; How to calculate the bond price?; Clean price and dirty price
- **Derivation/specification:**
  - Modes: `"solve"` (`solveFor in {"price", "yield", "years"}`) and `"dirty"` (Clean & Dirty Price between coupon dates with `30/360` or `actual/actual` day count).
  - Standard pricing: `P = C * ((1 - (1 + y)^(-N)) / y) + F * (1 + y)^(-N)` where `N = years * m`, `y = YTM / m`, `C = annualCoupon / m`.
  - Clean/dirty pricing: `w = days(settlement, nextCoupon) / days(prevCoupon, nextCoupon)`, `AI = C * (1 - w)`, `P_dirty = sum_{k=1..N_rem} C / (1+y)^(k-1+w) + F / (1+y)^(N_rem-1+w)`, `P_clean = P_dirty - AI`.
- **Authoritative primary source(s):** MSRB / SIFMA Standard Fixed-Income Securities Pricing & 30/360 / Actual/Actual Conventions.
- **Worked examples (verified):**
  1. Price: `F = $100`, `coupon = 5%`, `annually`, `YTM = 6%`, `3 yr` → `Price = $97.33` (`Discount`).
  2. Par bond: `F = $100`, `coupon = 5%`, `YTM = 5%`, `3 yr` → `Price = $100.00` (`Par`).
  3. Clean & Dirty: `F = $100`, `5%`, `semiannually`, `YTM = 6%`, `settlement = 2026-12-01`, `maturity = 2029-11-27` → `Dirty = Clean + Accrued Interest`, `6` remaining coupons.
  4. Error: `maturityDate <= settlementDate` → inline error `"Maturity date must be after settlement date."`.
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
