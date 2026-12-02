# Root Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `root`
- **Display name:** Root Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/root-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/root-calculator.html](https://www.calculator.net/root-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Root Calculator task under Maths → Basic Math.
- **Primary query intent hypothesis:** `root calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Root Calculator` (reference H1: `Root Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Basic Math → Root Calculator; related tools in `Basic Math`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `mode` | Calculation mode (`square`, `cube`, `nth`) | Always | Enum (`square` \| `cube` \| `nth`) | `en-US` | `square` | Invalid mode rejected | Local-only by default |
| `radicand` | Radicand (`x`) | Always | Finite real number, `\|x\| <= 1e15`, max 32 chars | `en-US` | `144` (`square`), `27` (`cube`), `81` (`nth`) | Must be finite; negative rejected for even `n` | Local-only by default |
| `index` | Root index (`n`) | Required when `mode === "nth"` | Integer `1 <= n <= 1000`, max 32 chars | `en-US` | `4` | Must be an integer between 1 and 1,000 | Local-only by default |

- **Modes / solve-for options:** `square` (`n = 2`), `cube` (`n = 3`), and `nth` (user-supplied integer `n` in `1..1000`).
- **Defaults and assumptions exposed to user:** Real-valued principal roots only; complex/imaginary roots are out of scope and flagged inline.
- **Unit conversion rules:** Dimensionless real numbers; exact integer roots are identified when `round(r)^n === x`.
- **Input combinations that are invalid or ambiguous:** Reject empty/non-numeric inputs, `|x| > 1e15`, non-integer or out-of-range `n`, and negative `x` when `n` is even.

## Formula, data, and results

- **Formula/model family and named method:** Arithmetic operators, percentages, fractions, ratios, rounding, exponents, roots, logarithms, base conversions, and symbolic algebra.
- **Reference headings / topics observed:** Square Root Calculator; Cube Root Calculator; General Root Calculator; Estimating a Root; Estimating an nth Root
- **Derivation/specification:** Principal real $n$-th root: for $x \ge 0$, $\sqrt[n]{x} = x^{1/n}$ (with $\sqrt[n]{0} = 0$); for $x < 0$ and odd integer $n \ge 1$, $\sqrt[n]{x} = -(|x|^{1/n})$ (using `Math.cbrt` when $n = 3$). Even roots of negative numbers are undefined in $\mathbb{R}$.
- **Authoritative primary source(s):** NIST Digital Library of Mathematical Functions (DLMF §1.2, §4.2); IEEE 754-2019 floating-point arithmetic.
- **Source rights/license/attribution:** Public mathematical definitions; IEEE 754 standard arithmetic.
- **Jurisdiction, effective date, dataset version:** N/A (universal mathematical definition)
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** IEEE 754 double-precision (`number`); exact integer roots verified against `Math.round(r) ** n === x`.
- **Rounding and display policy:** Up to 10 significant fractional digits via `en-US` formatting, stripping trailing zeros; exact integer results flagged as exact.
- **Outputs:** Principal real root `root`, effective index `index`, `isExact`, and `reciprocalExponent` (`1 / n`).
- **Assumptions, known limitations and unsupported cases:** Real-valued roots only; complex roots for $x < 0$ with even $n$ are rejected.
- **Warnings/disclaimers:** Standard assumption and rounding disclosure.
- **Worked examples:**
  1. Ordinary (square): `mode = "square"`, `radicand = "144"` → `12` (exact, `12^2 = 144`).
  2. Ordinary (odd negative cube): `mode = "cube"`, `radicand = "-27"` → `-3` (exact, `(-3)^3 = -27`).
  3. Boundary (zero): `mode = "nth"`, `index = "4"`, `radicand = "0"` → `0` (exact).
  4. Error (even root of negative): `mode = "square"`, `radicand = "-16"` → inline error on `radicand`.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `quick-input`
- **Subsection UX guidance:** Formula-first simple inputs, inline result, explicit denominator/base, and bounded allowlisted parsing (no eval).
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
