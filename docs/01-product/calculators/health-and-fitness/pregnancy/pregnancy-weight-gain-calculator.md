# Pregnancy Weight Gain Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Pregnancy](README.md)

## Identity and discovery

- **Calculator ID:** `pregnancy-weight-gain`
- **Display name:** Pregnancy Weight Gain Calculator
- **Primary category / parent navigation:** Health and Fitness → Pregnancy
- **Code catalog ID:** `pregnancy`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/pregnancy-weight-gain-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/pregnancy-weight-gain-calculator.html](https://www.calculator.net/pregnancy-weight-gain-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Pregnancy Weight Gain Calculator task under Health and Fitness → Pregnancy.
- **Primary query intent hypothesis:** `pregnancy weight gain calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Pregnancy Weight Gain Calculator` (reference H1: `Pregnancy Weight Gain Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Pregnancy → Pregnancy Weight Gain Calculator; related tools in `Pregnancy`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `pstage` | Your Current Pregnancy Stage | Observed (confirm) | select (Week 1, Week 2, Week 3, Week 4, Week 5, Week 6 (+34 more)) | Confirm unit/locale | `Week 20` | Inline error, no silent clamp | Local-only by default |
| `twins` | No | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `0` | Inline error, no silent clamp | Local-only by default |
| `cheightfeet` | Your Height | Observed (confirm) | text | Confirm unit/locale | `5` | Inline error, no silent clamp | Local-only by default |
| `cheightinch` | feet | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `cpoundbefore` | Your Weight Before Pregnancy | Observed (confirm) | text | Confirm unit/locale | `120` | Inline error, no silent clamp | Local-only by default |
| `cpoundnow` | Your Weight Now | Observed (confirm) | text | Confirm unit/locale | `130` | Inline error, no silent clamp | Local-only by default |
| `cheightmeter` | Your Height | Observed (confirm) | text | Confirm unit/locale | `165` | Inline error, no silent clamp | Local-only by default |
| `ckgbefore` | Your Weight Before Pregnancy | Observed (confirm) | text | Confirm unit/locale | `50` | Inline error, no silent clamp | Local-only by default |
| `ckgnow` | Your Weight Now | Observed (confirm) | text | Confirm unit/locale | `55` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Gestational date arithmetic from an explicitly selected reference date; cycle-length estimates; pregnancy weight-gain reference ranges.
- **Reference headings / topics observed:** Recommended weight gain during pregnancy; Potential complications of suboptimal weight gain; What to eat during pregnancy?
- **Derivation/specification:**
  - Pre-pregnancy BMI = `preWeightKg / (heightMeters ^ 2)` (`1 lb = 0.45359237 kg`, `1 in = 2.54 cm`).
  - IOM/NAM 2009 total 40-week ranges:
    - Singleton: Underweight (`<18.5`) `28–40 lbs`, Normal (`18.5–24.9`) `25–35 lbs`, Overweight (`25.0–29.9`) `15–25 lbs`, Obese (`≥30.0`) `11–20 lbs`.
    - Twins: Normal `37–54 lbs`, Overweight `31–50 lbs`, Obese `25–42 lbs`; Underweight (`<18.5`) has insufficient IOM data (flagged as individualized clinical guidance).
  - Current-week range (weeks `1–40`): linear interpolation from `0` at Week 0 to `1.1–4.4 lbs` at Week 13, then linear to total 40-week range at Week 40.
- **Authoritative primary source(s):** Institute of Medicine (IOM) / National Academy of Medicine (NAM) 2009 (*Weight Gain During Pregnancy: Reexamining the Guidelines*).
- **Worked examples:**
  1. **Ordinary (US Singleton):** 5'5", 135 lbs pre-pregnancy, 145 lbs at Week 20 → BMI `22.5` (Normal), 40w target `25–35 lbs`, Week 20 range `7.3–12.3 lbs` (`+10.0 lbs` Within range).
  2. **Boundary (Metric Twins Overweight):** 165 cm, 75 kg pre-pregnancy, 92 kg at Week 40 → BMI `27.5` (Overweight), 40w target `14.1–22.7 kg` (`+17.0 kg`).
  3. **Error:** Week `41` → `{ ok: false, field: "currentWeek", error: "Pregnancy week must be between 1 and 40." }`.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** N/A or model-versioned
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Double-precision / decimal-safe arithmetic as required by domain; avoid premature rounding.
- **Rounding and display policy:** Locale-aware formatting with documented decimal places; never display false precision.
- **Outputs:** Primary numeric result, unit, breakdown/schedule/chart where applicable, and assumption summary.
- **Assumptions, known limitations and unsupported cases:** Document boundary conditions and out-of-scope inputs explicitly.
- **Warnings/disclaimers:** Prominent scope, uncertainty, and professional-review disclaimer required.
- **Worked examples:** At least 3–5 reproducible worked examples (ordinary, boundary, and error cases) required before review.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `date-time`
- **Subsection UX guidance:** Show selected dating method, uncertainty and clear limitations; keep pregnancy inputs local; do not imply a due date is a diagnosis or guarantee.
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
- **AI-safe input subset:** Exclude sensitive/personal inputs by default.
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
