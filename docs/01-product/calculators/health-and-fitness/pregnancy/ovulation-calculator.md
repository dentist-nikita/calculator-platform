# Ovulation Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Pregnancy](README.md)

## Identity and discovery

- **Calculator ID:** `ovulation`
- **Display name:** Ovulation Calculator
- **Primary category / parent navigation:** Health and Fitness → Pregnancy
- **Code catalog ID:** `pregnancy`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/ovulation-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/ovulation-calculator.html](https://www.calculator.net/ovulation-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Ovulation Calculator task under Health and Fitness → Pregnancy.
- **Primary query intent hypothesis:** `ovulation calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Ovulation Calculator` (reference H1: `Ovulation Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Pregnancy → Ovulation Calculator; related tools in `Pregnancy`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `ccycle` | Average Length of Cycles: | Observed (confirm) | select (22 days, 23 days, 24 days, 25 days, 26 days, 27 days (+17 more)) | Confirm unit/locale | `28 days` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Gestational date arithmetic from an explicitly selected reference date; cycle-length estimates; pregnancy weight-gain reference ranges.
- **Reference headings / topics observed:** Ovulation and Conception; Ovulation Prediction
- **Derivation/specification:**
  - Inputs: `lmpDate` (`YYYY-MM-DD`), `cycleLength` (integer `21–35` days). Standard luteal phase = `14` days.
  - For cycle `k ∈ {0, 1, 2, 3}`: `Cycle Start = LMP + k × cycleLength`, `Ovulation = Cycle Start + (cycleLength − 14)`, `6-Day Fertile Window = [Ovulation − 5d, Ovulation]`, `Next Period = Cycle Start + cycleLength`, `EDD if conceived = Ovulation + 266d`.
- **Authoritative primary source(s):** ACOG / ASRM Fertile Window Clinical Guidance.
- **Worked examples:**
  1. **Ordinary (28-day):** LMP `2026-03-01`, cycle `28` → Ovulation `2026-03-15` (Day 15), fertile window `2026-03-10 – 2026-03-15`, next 3 cycles starting `2026-03-29`, `2026-04-26`, `2026-05-24`.
  2. **Boundary (21-day):** LMP `2026-03-01`, cycle `21` → Ovulation `2026-03-08`, fertile window `2026-03-03 – 2026-03-08`.
  3. **Error:** Cycle length `36` → `{ ok: false, field: "cycleLength", error: "Cycle length must be between 21 and 35 days." }`.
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
