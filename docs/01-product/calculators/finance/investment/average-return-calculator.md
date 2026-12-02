# Average Return Calculator Specification

**Status:** implemented-local  
**Section:** [Finance](../README.md)  
**Subsection:** [Investment](README.md)

## Identity and discovery

- **Calculator ID:** `average-return`
- **Display name:** Average Return Calculator
- **Primary category / parent navigation:** Finance → Investment
- **Code catalog ID:** `investment`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/average-return-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/average-return-calculator.html](https://www.calculator.net/average-return-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Average Return Calculator task under Finance → Investment.
- **Primary query intent hypothesis:** `average return calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Average Return Calculator` (reference H1: `Average Return Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Investment → Average Return Calculator; related tools in `Investment`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `bb` | Starting Balance | Observed (confirm) | text | Confirm unit/locale | `5600` | Inline error, no silent clamp | Local-only by default |
| `bd` | Starting Balance | Observed (confirm) | date | Confirm unit/locale | `2023-01-01` | Inline error, no silent clamp | Local-only by default |
| `eb` | Ending Balance | Observed (confirm) | text | Confirm unit/locale | `18000` | Inline error, no silent clamp | Local-only by default |
| `ed` | Ending Balance | Observed (confirm) | date | Confirm unit/locale | `2026-12-01` | Inline error, no silent clamp | Local-only by default |
| `a1` | 1. | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Deposit` | Inline error, no silent clamp | Local-only by default |
| `m1` | DepositWithdraw | Observed (confirm) | text | Confirm unit/locale | `5000` | Inline error, no silent clamp | Local-only by default |
| `d1` | DepositWithdraw | Observed (confirm) | date | Confirm unit/locale | `2024-01-15` | Inline error, no silent clamp | Local-only by default |
| `a2` | 2. | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Withdraw` | Inline error, no silent clamp | Local-only by default |
| `m2` | DepositWithdraw | Observed (confirm) | text | Confirm unit/locale | `1500` | Inline error, no silent clamp | Local-only by default |
| `d2` | DepositWithdraw | Observed (confirm) | date | Confirm unit/locale | `2024-06-01` | Inline error, no silent clamp | Local-only by default |
| `a3` | 3. | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Deposit` | Inline error, no silent clamp | Local-only by default |
| `m3` | DepositWithdraw | Observed (confirm) | text | Confirm unit/locale | `3800` | Inline error, no silent clamp | Local-only by default |
| `d3` | DepositWithdraw | Observed (confirm) | date | Confirm unit/locale | `2025-01-18` | Inline error, no silent clamp | Local-only by default |
| `a4` | 4. | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Deposit` | Inline error, no silent clamp | Local-only by default |
| `m4` | DepositWithdraw | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `d4` | DepositWithdraw | Observed (confirm) | date | Confirm unit/locale | `2024-01-01` | Inline error, no silent clamp | Local-only by default |
| `a5` | 5. | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Deposit` | Inline error, no silent clamp | Local-only by default |
| `m5` | DepositWithdraw | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `d5` | DepositWithdraw | Observed (confirm) | date | Confirm unit/locale | `2024-01-01` | Inline error, no silent clamp | Local-only by default |
| `a6` | 6. | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Deposit` | Inline error, no silent clamp | Local-only by default |
| `m6` | DepositWithdraw | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `d6` | DepositWithdraw | Observed (confirm) | date | Confirm unit/locale | `2024-01-01` | Inline error, no silent clamp | Local-only by default |
| `a7` | 7. | Observed (confirm) | select (Deposit, Withdraw) | Confirm unit/locale | `Deposit` | Inline error, no silent clamp | Local-only by default |
| `m7` | DepositWithdraw | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `d7` | DepositWithdraw | Observed (confirm) | date | Confirm unit/locale | `2024-01-01` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Simple/compound interest; periodic cash-flow future and present values; annualized return; ROI; IRR/NPV; bond and fund assumptions.
- **Reference headings / topics observed:** Average Return Based on Cash Flow; Average and Cumulative Return; Average Return; Average Rate of Return; Cumulative Return
- **Derivation/specification:**
  - Modes: `"periodic"` (1–20 period returns in `(-100, 1000]`) and `"cashflow"` (`startingBalance > 0`, `startDate`, `endingBalance >= 0`, `endDate > startDate`, 0–10 dated deposits/withdrawals within `[startDate, endDate]`).
  - Periodic: `arithmeticMean = sum(r_i) / n`, `geometricMean = (prod(1 + r_i))^(1/n) - 1`, `cumulative = prod(1 + r_i) - 1`.
  - Cash-flow: solves `XIRR` via `sum(CF_j / (1 + r)^((d_j - d_0)/365)) = 0`.
- **Authoritative primary source(s):** CFA Institute Global Investment Performance Standards (GIPS) / Standard XIRR.
- **Worked examples (verified):**
  1. Periodic: `[10, -5, 15, 8, 12]` → `Arithmetic = 8.00%`, `Geometric (CAGR) = 7.77%`, `Cumulative = 45.36%`.
  2. Cash-flow: `Start = $5,600 (2023-01-01)`, `+5000 (2024-01-15)`, `-1500 (2024-06-01)`, `+3800 (2025-01-18)`, `End = $18,000 (2026-12-01)` → `Net Gain = $5,100.00`, `XIRR ≈ 13.79%`.
  3. Boundary (`0%` periodic): `[0, 0, 0]` → `Geometric = 0.00%`, `Arithmetic = 0.00%`.
  4. Error: `-100%` periodic return → inline error `"Period return must be greater than -100."`.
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
