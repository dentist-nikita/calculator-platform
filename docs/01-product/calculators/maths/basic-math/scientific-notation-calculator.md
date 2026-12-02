# Scientific Notation Calculator Specification

**Status:** implemented-local  
**Section:** [Maths](../README.md)  
**Subsection:** [Basic Math](README.md)

## Identity and discovery

- **Calculator ID:** `scientific-notation`
- **Display name:** Scientific Notation Calculator
- **Primary category / parent navigation:** Maths → Basic Math
- **Code catalog ID:** `basic-math`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/scientific-notation-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/scientific-notation-calculator.html](https://www.calculator.net/scientific-notation-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Scientific Notation Calculator task under Maths → Basic Math.
- **Primary query intent hypothesis:** `scientific notation calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Scientific Notation Calculator` (reference H1: `Scientific Notation Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Maths → Basic Math → Scientific Notation Calculator; related tools in `Basic Math`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `mode` | Calculator mode | Always | `convert \| arithmetic` | `en-US` | `convert` | Invalid mode rejected | Local-only by default |
| `value` | Number or notation | Required in `convert` | Decimal, E-notation, or `a × 10^b`, max 32 chars | `en-US` | `1568938` | Reject malformed input or exponent outside `[-1000, 1000]` | Local-only by default |
| `xMantissa`, `yMantissa` | Mantissas (`X`, `Y`) | Required in `arithmetic` | Finite real number `\|m\| <= 1e12`, max 32 chars | `en-US` | `1.23`, `3.45` | Inline error on invalid/empty mantissa | Local-only by default |
| `xExponent`, `yExponent` | Exponents (`10^n`) | Required in `arithmetic` | Integer `-1000 <= n <= 1000`, max 32 chars | `en-US` | `7`, `2` | Inline error if non-integer or out of range | Local-only by default |
| `operator` | Arithmetic operator | Required in `arithmetic` | `+ \| - \| * \| /` | `en-US` | `*` | Reject division when `Y = 0` | Local-only by default |

- **Modes / solve-for options:** `convert` (decimal / E-notation / scientific / engineering conversion) and `arithmetic` (`+`, `−`, `×`, `÷` in `m × 10^n` form).
- **Defaults and assumptions exposed to user:** Normalized scientific notation maintains `1 <= |m| < 10` (or `0 × 10^0` for zero); engineering notation restricts exponents to multiples of `3`.
- **Unit conversion rules:** Dimensionless numbers; decimal expansion shown when `|exponent| <= 15`.
- **Input combinations that are invalid or ambiguous:** Reject malformed notation, non-integer exponents, exponents outside `[-1000, 1000]`, and division by zero.

## Formula, data, and results

- **Formula/model family and named method:** Arithmetic operators, percentages, fractions, ratios, rounding, exponents, roots, logarithms, base conversions, and symbolic algebra.
- **Reference headings / topics observed:** Scientific Notation Converter; Scientific Notation Calculator; Scientific notation; Calculations with scientific notation; Engineering notation; E-notation
- **Derivation/specification:** Represent numbers as $m \times 10^e$ with $1 \le |m| < 10$ (or $0 \times 10^0$). Multiply $(m_1 \times 10^{e_1})(m_2 \times 10^{e_2}) = (m_1 m_2) \times 10^{e_1 + e_2}$, divide $(m_1 / m_2) \times 10^{e_1 - e_2}$, and add/subtract after aligning to $\max(e_1, e_2)$, then re-normalize. Engineering form shifts $e$ to $3\lfloor e/3 \rfloor$ so $1 \le |m_{\text{eng}}| < 1000$.
- **Authoritative primary source(s):** NIST Special Publication 811 (§7.10.3); IEEE 754-2019 decimal floating-point conventions.
- **Source rights/license/attribution:** Public mathematical & NIST conventions.
- **Jurisdiction, effective date, dataset version:** N/A (universal mathematical definition)
- **Required refresh cadence / event trigger:** On formula/source errata or scheduled review
- **Intermediate precision:** Normalized `(mantissa: number, exponent: number)` arithmetic avoiding premature IEEE 754 overflow up to `10^±1000`.
- **Rounding and display policy:** Up to 10 significant digits on mantissa; exact decimal expansion shown when `|exponent| <= 15`.
- **Outputs:** `scientific`, `eNotation`, `engineering`, `decimal`, `mantissa`, `exponent`.
- **Assumptions, known limitations and unsupported cases:** Exponents bounded to `[-1000, 1000]`; division by zero rejected.
- **Warnings/disclaimers:** Standard assumption and rounding disclosure.
- **Worked examples:**
  1. Ordinary (convert): `"1568938"` → `1.568938 × 10^6`, E-notation `1.568938e+6`, engineering `1.568938 × 10^6`.
  2. Ordinary (multiply): `(1.23 × 10^7) × (3.45 × 10^2)` → `4.2435 × 10^9`.
  3. Boundary (zero & negative exponent): `"-5E-9"` → `-5 × 10^-9`, engineering `-5 × 10^-9`.
  4. Error (division by zero): `yMantissa = "0"`, `operator = "/"` → inline error on `yMantissa`.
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
