# Dice Roller Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Entertainment/Anecdotes](README.md)

## Identity and discovery

- **Calculator ID:** `dice-roller`
- **Display name:** Dice Roller
- **Primary category / parent navigation:** Others → Entertainment/Anecdotes
- **Code catalog ID:** `entertainment`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/dice-roller.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/dice-roller.html](https://www.calculator.net/dice-roller.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Dice Roller task under Others → Entertainment/Anecdotes.
- **Primary query intent hypothesis:** `dice roller`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Dice Roller` (reference H1: `Virtual Dice Roller`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Entertainment/Anecdotes → Dice Roller; related tools in `Entertainment/Anecdotes`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `lennumber` | Number of Dice: | Observed (confirm) | number | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `lenrange` | Number of Dice: | Observed (confirm) | range | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |
| `diceside` | Sides on a Dice: | Observed (confirm) | number | Confirm unit/locale | `8` | Inline error, no silent clamp | Local-only by default |
| `dicenum` | Number of Dice: | Observed (confirm) | number | Confirm unit/locale | `2` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Specified fair random sampling for dice; entertainment-only compatibility toy for love calculator.
- **Reference headings / topics observed:** Non-Conventional Dice Roller; Dice shapes; How random is a dice?
- **Derivation/specification:** Unbiased uniform integer sampling on $[1, S]$ via `crypto.getRandomValues(Uint32Array(1))` with rejection sampling ($x < \lfloor 2^{32}/S \rfloor \cdot S$) to eliminate modulo bias. Supports 1–100 dice, standard d4/d6/d8/d10/d12/d20/d100 or custom 2–1000 sides, and integer modifier $[-1000, 1000]$.
- **Authoritative primary source(s):** W3C Web Cryptography API (`crypto.getRandomValues`); Lemire / standard rejection sampling.
- **Worked examples:** (1) `2d6 + 3` rolling `[4, 6]` $\implies 13$ (mean $10.0$); (2) `1d37 - 2` rolling `[20]` $\implies 18$; (3) Error: `0` dice or `1`-sided die rejected.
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

- **UX archetype:** `generator`
- **Subsection UX guidance:** Disclose random source; make entertainment-only status explicit; no personal relationship data collection.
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
