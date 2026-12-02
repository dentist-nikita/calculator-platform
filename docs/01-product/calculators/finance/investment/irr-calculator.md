# IRR Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `irr`
- **Display name:** IRR Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/irr-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/irr-calculator.html](https://www.calculator.net/irr-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** IRR Calculator task under Finance → Investment.
- **Primary query intent hypothesis:** `irr calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Internal Rate of Return (IRR) Calculator` (reference H1: `Internal Rate of Return (IRR) Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Investment → IRR Calculator; related tools in `Investment`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `iv` | Initial Investment | Observed (confirm) | text | Confirm unit/locale | `10000` | Inline error, no silent clamp | Local-only by default |
| `hy` | Holding | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `hm` | Holding | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `ir` | Ending Balance | Observed (confirm) | text | Confirm unit/locale | `15000` | Inline error, no silent clamp | Local-only by default |
| `po` | Ending Balance | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Withdraw` | Inline error, no silent clamp | Local-only by default |
| `pa` | Deposit Withdraw | Observed (confirm) | text | Confirm unit/locale | `100` | Inline error, no silent clamp | Local-only by default |
| `pf` | Deposit Withdraw | Observed (confirm) | select (annually, semiannually, quarterly, monthly, semimonthly, biweekly (+1 more)) | Confirm unit/locale | `monthly` | Inline error, no silent clamp | Local-only by default |
| `pt` | beginning | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `b` | Inline error, no silent clamp | Local-only by default |
| `bb` | at the beginning end of each period | Observed (confirm) | text | Confirm unit/locale | `50000` | Inline error, no silent clamp | Local-only by default |
| `m1` | Year 1. | Observed (confirm) | text | Confirm unit/locale | `-10000` | Inline error, no silent clamp | Local-only by default |
| `m2` | Year 2. | Observed (confirm) | text | Confirm unit/locale | `30000` | Inline error, no silent clamp | Local-only by default |
| `m3` | Year 3. | Observed (confirm) | text | Confirm unit/locale | `50000` | Inline error, no silent clamp | Local-only by default |
| `m4` | Year 4. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m5` | Year 5. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m6` | Year 6. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m7` | Year 7. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m8` | Year 8. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m9` | Year 9. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m10` | Year 10. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m11` | Year 11. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m12` | Year 12. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m13` | Year 13. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m14` | Year 14. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `m15` | Year 15. | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Simple/compound interest; periodic cash-flow future and present values; annualized return; ROI; IRR/NPV; bond and fund assumptions.
- **Reference headings / topics observed:** IRR based on fixed cash flow; IRR based on irregular cash flow; What is the internal rate of return?; How is IRR calculated?; What is the use of IRR?; Limitations of IRR
- **Derivation/specification:**
  - Modes: `"irregular"` (`initialInvestment > 0`, 1–20 signed annual cash flows) and `"fixed"` (`initialInvestment > 0`, `holdingYears in [0, 80]`, `holdingMonths in [0, 11]`, `endingBalance >= 0`, `recurringType`, `recurringAmount >= 0`, `recurringFrequency`, `recurringTiming`).
  - Solves `NPV(r) = sum(CF_j / (1 + r)^t_j) = 0` over `r in (-0.95, 10.0)` via grid-bracketed bisection to `1e-10`.
- **Authoritative primary source(s):** CFA Institute Corporate Finance / Excel IRR & XIRR standard.
- **Worked examples (verified):**
  1. Irregular: `I_0 = $50,000`, `CF = [-10000, 30000, 50000]` → `IRR = 14.07%`, `Net Profit = $20,000.00`.
  2. Fixed (0 recurring): `I_0 = $10,000`, `2 yr 0 mo`, `Ending = $12,100`, `recurring = 0` → `IRR = 10.00%` (exact CAGR).
  3. Error: all negative cash flows `[-1000, -2000]` → inline error `"No valid IRR found. Ensure cumulative inflows can offset outflows."`.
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
