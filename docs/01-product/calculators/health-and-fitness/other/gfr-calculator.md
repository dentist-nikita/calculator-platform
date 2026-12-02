# GFR Calculator Specification

**Status:** implemented-local  
**Section:** [Health and Fitness](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `gfr`
- **Display name:** GFR Calculator
- **Primary category / parent navigation:** Health and Fitness → Other
- **Code catalog ID:** `health-other`
- **Lifecycle status:** `draft`
- **Risk tier:** D (consequential/sensitive — qualified professional sign-off, risk review, safe-result copy, privacy assessment)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/gfr-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/gfr-calculator.html](https://www.calculator.net/gfr-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** GFR Calculator task under Health and Fitness → Other.
- **Primary query intent hypothesis:** `gfr calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `GFR Calculator` (reference H1: `GFR Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Health and Fitness → Other → GFR Calculator; related tools in `Other`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `creatinine` | Serum creatinine (SCr) | Observed (confirm) | text | Confirm unit/locale | `0.9` | Inline error, no silent clamp | Local-only by default |
| `creatinineunit` | Serum creatinine (SCr) | Observed (confirm) | select (mg/dL, micromole/L) | Confirm unit/locale | `mg/dL` | Inline error, no silent clamp | Local-only by default |
| `age` | Age | Observed (confirm) | text | Confirm unit/locale | `50` | Inline error, no silent clamp | Local-only by default |
| `gender` | Male | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `male` | Inline error, no silent clamp | Local-only by default |
| `race` | Black | Observed (confirm) | radio (mode/option selector) | Confirm unit/locale | `1` | Inline error, no silent clamp | Local-only by default |
| `ccreatinine` | Serum creatinine (SCr) | Observed (confirm) | text | Confirm unit/locale | `0.9` | Inline error, no silent clamp | Local-only by default |
| `ccreatinineunit` | Serum creatinine (SCr) | Observed (confirm) | select (mg/dL, �mol/L) | Confirm unit/locale | `mg/dL` | Inline error, no silent clamp | Local-only by default |
| `height` | Height | Observed (confirm) | text | Confirm unit/locale | `110` | Inline error, no silent clamp | Local-only by default |
| `heightunit` | Height | Observed (confirm) | select (inch, cm) | Confirm unit/locale | `cm` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Nutrient distribution from calorie/macronutrient targets; TDEE equations; clinical GFR; body-surface-area; BAC population estimates; body-type frameworks.
- **Reference headings / topics observed:** GFR Calculator for Adults; GFR Calculator for Children; What is Glomerular filtration rate (GFR)?; Population Mean Estimated GFR; Chronic Kidney Disease Stages; Measuring GFR
- **Derivation/specification:**
  - **CKD-EPI 2021 Creatinine (race-free):** `eGFR = 142 × min(SCr/κ, 1)^α × max(SCr/κ, 1)^(-1.200) × 0.9938^Age × [1.012 if female]`, where `κ = 0.7 (F) / 0.9 (M)`, `α = -0.241 (F) / -0.302 (M)`. `SCr` in `mg/dL` (`µmol/L ÷ 88.4`).
  - **CKD-EPI 2021 Creatinine–Cystatin C (race-free):** `eGFR = 135 × min(SCr/κ, 1)^α × max(SCr/κ, 1)^(-0.544) × min(SCys/0.8, 1)^(-0.323) × max(SCys/0.8, 1)^(-0.778) × 0.9961^Age × [0.963 if female]`, where `α = -0.219 (F) / -0.144 (M)`.
  - Adult age bounds: `18–120` years. KDIGO stages: `G1 (≥90)`, `G2 (60–89)`, `G3a (45–59)`, `G3b (30–44)`, `G4 (15–29)`, `G5 (<15)`.
- **Authoritative primary source(s):** Inker LA et al., *NEJM* 2021 (CKD-EPI 2021 Race-Free Equations); NKF-ASN Task Force; KDIGO 2024.
- **Worked examples:**
  1. **Ordinary (Male mg/dL):** SCr `0.9 mg/dL`, Age `50`, Male → `eGFR = 104.05 mL/min/1.73 m²` (`G1`).
  2. **Boundary (Female µmol/L):** SCr `120 µmol/L` (`1.3575 mg/dL`), Age `65`, Female → `eGFR = 43.33 mL/min/1.73 m²` (`G3b`).
  3. **Error:** Age `12` → `{ ok: false, field: "age", error: "Age (years) must be between 18 and 120." }`.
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

- **UX archetype:** `sensitive`
- **Subsection UX guidance:** Keep health inputs local; GFR and BAC require elevated clinical/safety review and conservative scope.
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
