# Password Generator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Internet](README.md)

## Identity and discovery

- **Calculator ID:** `password`
- **Display name:** Password Generator
- **Primary category / parent navigation:** Others → Internet
- **Code catalog ID:** `internet`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/password-generator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/password-generator.html](https://www.calculator.net/password-generator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Password Generator task under Others → Internet.
- **Primary query intent hypothesis:** `password generator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Password Generator` (reference H1: `Random Password Generator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Internet → Password Generator; related tools in `Internet`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `length` | Password Length | Required | integer (`6`–`64`) | characters | `16` | Inline error if non-integer or outside `[6, 64]` | Local-only |
| `includeUppercase` | Uppercase (A–Z) | At least 1 set required | boolean | ASCII | `true` | Inline error if all character sets unchecked | Local-only |
| `includeLowercase` | Lowercase (a–z) | At least 1 set required | boolean | ASCII | `true` | Inline error if all character sets unchecked | Local-only |
| `includeNumbers` | Digits (0–9) | At least 1 set required | boolean | ASCII | `true` | Inline error if all character sets unchecked | Local-only |
| `includeSymbols` | Symbols (`!@#$%^&*()-_=+[]{};:,.<>?/|~`) | At least 1 set required | boolean | ASCII | `true` | Inline error if all character sets unchecked | Local-only |
| `excludeAmbiguous` | Exclude Ambiguous (`iIl1Lo0O`) | Optional | boolean | ASCII | `false` | Inline error if resulting pool is empty | Local-only |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** CIDR/network masks, data-size and transfer-rate arithmetic (bits vs bytes, SI vs IEC), bounded Base64/URL encoding, and browser CSPRNG password generation.
- **Reference headings / topics observed:** Password strength; How to create a secure password; How to protect your password
- **Derivation/specification:**
  - Uses browser `crypto.getRandomValues(new Uint32Array(1))` with **unbiased rejection sampling**: for active character pool size $N$, $\text{limit} = \lfloor 2^{32} / N \rfloor \times N$. Any drawn 32-bit unsigned integer $\ge \text{limit}$ is discarded and redrawn, eliminating modulo bias.
  - Entropy (bits): $H = L \times \log_2(N)$ where $L$ is password length and $N$ is active pool size.
- **Authoritative primary source(s):** W3C Web Cryptography API (`Crypto.getRandomValues`) and NIST SP 800-63B Digital Identity Guidelines.
- **Worked examples:**
  1. **Ordinary:** Length `16`, all 4 sets (`26 + 26 + 10 + 28 = 90` chars), exclude ambiguous `false` → Pool size `90`, Entropy = `16 × log2(90) ≈ 103.87` bits (`Very Strong`).
  2. **Boundary (Minimum Length + Exclude Ambiguous):** Length `6`, Uppercase + Lowercase + Digits (`62 - 8 = 54` chars) → Pool size `54`, Entropy = `6 × log2(54) ≈ 34.53` bits (`Weak`).
  3. **Error:** Length `5` or `65`, or all character sets unchecked → rejected with inline error.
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
- **Subsection UX guidance:** Keep generated passwords local and never log secrets; distinguish Mb vs MB; cap encoded input lengths.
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
