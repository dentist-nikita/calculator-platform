# Depreciation Calculator Specification

**Status:** draft / planned  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `depreciation`
- **Display name:** Depreciation Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/depreciation-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/depreciation-calculator.html](https://www.calculator.net/depreciation-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Depreciation Calculator task under Finance → Other.
- **Primary query intent hypothesis:** `depreciation calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Depreciation Calculator` (reference H1: `Depreciation Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Finance → Other → Depreciation Calculator; related tools in `Other`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `cmethod` | Depreciation method | Observed (confirm) | select (Straight Line, Declining Balance, Sum of the Year's Digits) | Confirm unit/locale | `Straight Line` | Inline error, no silent clamp | Local-only by default |
| `ccost` | Asset cost | Observed (confirm) | text | Confirm unit/locale | `11000` | Inline error, no silent clamp | Local-only by default |
| `csalvage` | Salvage value | Observed (confirm) | text | Confirm unit/locale | `1000` | Inline error, no silent clamp | Local-only by default |
| `cyears` | Depreciation years | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cfactor` | Depreciation factor | Observed (confirm) | text | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `cround` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `cpartical` | Yes | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `yes` | Inline error, no silent clamp | Local-only by default |
| `cparticalmethod` | Convention | Observed (confirm) | select (Count Every Day, Half-Month, Full-Month, Half-Quarter, Full-Quarter, Half-Year) | Confirm unit/locale | `Half-Month` | Inline error, no silent clamp | Local-only by default |
| `startday` | Start of asset service | Observed (confirm) | date | Confirm unit/locale | `2026-12-01` | Inline error, no silent clamp | Local-only by default |
| `caymonth` | Start of accounting year | Observed (confirm) | select (January, February, March, April, May, June (+6 more)) | Confirm unit/locale | `January` | Inline error, no silent clamp | Local-only by default |
| `cayday` | Start of accounting year | Observed (confirm) | select (1, 2, 3, 4, 5, 6 (+25 more)) | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Individual financial domains: amortization/discounting, exchange rates with source/timestamp, CPI adjustment, sales tax/VAT, debt payoff, depreciation, margin/markup, and budgeting.
- **Reference headings / topics observed:** Depreciation; Methods of Depreciation; Straight-Line Depreciation Method; Declining Balance Depreciation Method; Sum of the Years' Digits Depreciation Method; Units of Production Depreciation Method; Partial Year Depreciation; Salvage Value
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

- **UX archetype:** `schedule`
- **Subsection UX guidance:** Show assumptions, compounding/payment timing, and source/effective date for rate- or CPI-dependent tools.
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
