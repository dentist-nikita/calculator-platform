# GDP Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Various Measurements/Units](README.md)

## Identity and discovery

- **Calculator ID:** `gdp`
- **Display name:** GDP Calculator
- **Primary category / parent navigation:** Others → Various Measurements/Units
- **Code catalog ID:** `measurements-units`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/gdp-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/gdp-calculator.html](https://www.calculator.net/gdp-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** GDP Calculator task under Others → Various Measurements/Units.
- **Primary query intent hypothesis:** `gdp calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `GDP Calculator` (reference H1: `GDP Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Various Measurements/Units → GDP Calculator; related tools in `Various Measurements/Units`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `personalconsumption` | Personal Consumption | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `grossinvestment` | Gross Investment | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `governmentconsumption` | Government Consumption | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `exportv` | Exports | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `importv` | Imports | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `employeecompensation` | Employee Compensation | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `proprietorsincome` | Proprietors' Income | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `rents` | Rental Income | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `corporateprofits` | Corporate Profits | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `interestincome` | Interest Income | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `indirectbusinesstaxes` | Indirect Business Taxes | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `depreciation` | Depreciation | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `netincomeofforeigners` | Net Income of Foreigners* | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** NIST/BIPM unit conversion and dimensional analysis, density = mass/volume, speed = distance/time, molarity, molecular weight, and Roman numerals.
- **Reference headings / topics observed:** Expenditure Approach; Resource Cost-Income Approach; Gross Domestic Product; Measuring GDP; Expenditure Approach:; Resource Cost-Income approach:; Gross domestic product as a comparison of living standards
- **Derivation/specification:**
  - Expenditure approach: `GDP = C + I + G + (X − M)` (`C, I, G, X, M` in `[0, 1e15]`).
  - Resource Cost-Income approach: `NI = Employee Compensation + Proprietors' Income + Rental Income + Corporate Profits + Interest Income`; `GDP = NI + Indirect Business Taxes + Depreciation + Net Income of Foreigners`; `GNP = GDP − Net Income of Foreigners` (`Net Income of Foreigners` in `[-1e15, 1e15]`, all others `[0, 1e15]`).
- **Authoritative primary source(s):** U.S. Bureau of Economic Analysis (BEA) NIPA Handbook; SNA 2008.
- **Worked examples (verified):**
  1. Ordinary (Expenditure): `C=18500, I=4800, G=4700, X=3000, M=3800` → `NX = -800`, `GDP = 27200`.
  2. Ordinary (Income): `NI=20900, Taxes=1950, Dep=4400, NFI=-150` → `GDP = 27100`, `GNP = 27250`.
  3. Boundary: All expenditure inputs `0` → `GDP = 0`, shares `0%`.
  4. Error: `C = -10` → rejected (`Personal consumption (C) must be between 0 and 1e15.`).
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

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Choose both unit systems, preserve significant digits, distinguish exact vs approximate factors, and avoid confusing mass with weight/force.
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
