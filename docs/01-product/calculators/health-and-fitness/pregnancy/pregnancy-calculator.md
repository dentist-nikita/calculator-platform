# Pregnancy Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Pregnancy](README.md)

## Identity and discovery

- **Calculator ID:** `pregnancy`
- **Display name:** Pregnancy Calculator
- **Primary category / parent navigation:** Health and Fitness → Pregnancy
- **Code catalog ID:** `pregnancy`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/pregnancy-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/pregnancy-calculator.html](https://www.calculator.net/pregnancy-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Pregnancy Calculator task under Health and Fitness → Pregnancy.
- **Primary query intent hypothesis:** `pregnancy calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Pregnancy Calculator` (reference H1: `Pregnancy Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Pregnancy → Pregnancy Calculator; related tools in `Pregnancy`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `ccalcmethod` | `ccalcmethod` | Observed (confirm) | select (Due Date, Last Period, Ultrasound, Conception Date, IVF Transfer Date) | Confirm unit/locale | `Due Date` | Inline error, no silent clamp | Local-only by default |
| `cCycleLength` | Average Length of Your Cycles: | Observed (confirm) | select (22 days, 23 days, 24 days, 25 days, 26 days, 27 days (+17 more)) | Confirm unit/locale | `28 days` | Inline error, no silent clamp | Local-only by default |
| `cUltrasoundWeek` | Length of Pregnancyat the Time: | Observed (confirm) | text | Confirm unit/locale | `22` | Inline error, no silent clamp | Local-only by default |
| `cUltrasoundDay` | weeks | Observed (confirm) | text | Confirm unit/locale | `6` | Inline error, no silent clamp | Local-only by default |
| `civfage` | day 3 | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `3` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Gestational date arithmetic from an explicitly selected reference date; cycle-length estimates; pregnancy weight-gain reference ranges.
- **Reference headings / topics observed:** Pregnancy Term & Due Date; Pregnancy Detection; Pregnancy Management
- **Derivation/specification:**
  - Standard pregnancy duration = `280` days (`40w 0d`) from gestational Day 0 (`266` days from conception).
  - **Due Date mode:** `Day 0 = Due Date − 280d`.
  - **LMP mode:** `Day 0 = LMP + (Cycle Length − 28)` (`Cycle Length` integer `21–44`), `EDD = Day 0 + 280d`.
  - **Conception mode:** `EDD = Conception Date + 266d`, `Day 0 = EDD − 280d`.
  - **Ultrasound mode:** `Day 0 = Ultrasound Date − (weeks × 7 + days)` (`1–294` days), `EDD = Day 0 + 280d`.
  - **IVF Transfer mode:** `EDD = Transfer Date + (266 − embryoAge)` (`embryoAge` ∈ `{3, 5}`), `Day 0 = EDD − 280d`.
  - **Trimesters:** First (`< 14w`), Second (`14w 0d–27w 6d`), Third (`≥ 28w 0d`).
- **Authoritative primary source(s):** ACOG Committee Opinion No. 700 (*Methods for Estimating the Due Date*).
- **Worked examples:**
  1. **Ordinary (LMP):** LMP `2026-01-01`, cycle `28` days, reference `2026-05-21` → EDD `2026-10-08`, `20w 0d`, Second Trimester.
  2. **Boundary (32-day cycle):** LMP `2026-01-01`, cycle `32` days, reference `2026-05-21` → EDD `2026-10-12`, `19w 3d`.
  3. **Error:** LMP `2026-02-30` → `{ ok: false, field: "lmpDate", error: "Enter a valid last menstrual period date (YYYY-MM-DD)." }`.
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
