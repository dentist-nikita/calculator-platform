# Time Zone Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Date and Time](README.md)

## Identity and discovery

- **Calculator ID:** `time-zone`
- **Display name:** Time Zone Calculator
- **Primary category / parent navigation:** Others → Date and Time
- **Code catalog ID:** `date-time`
- **Lifecycle status:** `draft`
- **Risk tier:** C (changing rules/data — named jurisdiction & effective period, official source, refresh owner/cadence)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/time-zone-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/time-zone-calculator.html](https://www.calculator.net/time-zone-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Time Zone Calculator task under Others → Date and Time.
- **Primary query intent hypothesis:** `time zone calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `Time Zone Calculator` (reference H1: `Time Zone Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Date and Time → Time Zone Calculator; related tools in `Date and Time`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

> **Reference observation (not final contract):** Fields below were observed on the reference page and must be confirmed against the approved formula and locale before implementation.

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `tctime` | Time: | Observed (confirm) | text | Confirm unit/locale | Empty | Inline error, no silent clamp | Local-only by default |
| `tcfrom` | From: | Observed (confirm) | select ((UTC-12) International Date Line West, (UTC-11) Midway Island, Samoa, (UTC-10) Hawaii, (UTC-09) Alaska, (UTC-08) Pacific Time (US/Canada), Tijuana, (UTC-07) Mountain Time (US/Canada), Chihuahua, Mazatlan (+24 more)) | Confirm unit/locale | `(UTC-12) International Date Line West` | Inline error, no silent clamp | Local-only by default |
| `tcto` | To: | Observed (confirm) | select ((UTC-12) International Date Line West, (UTC-11) Midway Island, Samoa, (UTC-10) Hawaii, (UTC-09) Alaska, (UTC-08) Pacific Time (US/Canada), Tijuana, (UTC-07) Mountain Time (US/Canada), Chihuahua, Mazatlan (+24 more)) | Confirm unit/locale | `(UTC-12) International Date Line West` | Inline error, no silent clamp | Local-only by default |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** Calendar arithmetic, elapsed durations, IANA timezone conversion with DST, timecard totals, and day/date mapping.
- **Reference headings / topics observed:** What is Time Zone; World Time Zone Map; U.S. Time Zone Map; Daylight Saving Time
- **Derivation/specification:** Exact equation/algorithm to be documented and verified prior to implementation.
- **Authoritative primary source(s):** Pending source citation and license check.
- **Source rights/license/attribution:** Verify public-domain / open-standard / licensed dataset terms before use.
- **Jurisdiction, effective date, dataset version:** Required (jurisdiction/date-dependent rules)
- **Required refresh cadence / event trigger:** Annual / rule-change trigger with named owner
- **Intermediate precision:** Double-precision / decimal-safe arithmetic as required by domain; avoid premature rounding.
- **Rounding and display policy:** Locale-aware formatting with documented decimal places; never display false precision.
- **Outputs:** Primary numeric result, unit, breakdown/schedule/chart where applicable, and assumption summary.
- **Assumptions, known limitations and unsupported cases:** Document boundary conditions and out-of-scope inputs explicitly.
- **Warnings/disclaimers:** Prominent scope, uncertainty, and professional-review disclaimer required.
- **Worked examples:** At least 3–5 reproducible worked examples (ordinary, boundary, and error cases) required before review.
- **Correction/contact route:** Page-level "Report an issue" link to editorial/calculation triage.

## UX and accessibility

- **UX archetype:** `date-time`
- **Subsection UX guidance:** Clearly show inclusive/exclusive endpoint choice, timezone and UTC offset, DST edge-case handling, and date format.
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

## Locked Implementation Contract (en-US, v1.0.0)

- **Authoritative Source:** IANA Time Zone Database (`tzdata`) via ECMAScript `Intl.DateTimeFormat` (ECMA-402) and ISO 8601 date/time standards.
- **Inputs:**
  - `date`: `YYYY-MM-DD` (year `1900`–`2100`, valid Gregorian calendar date, default `2026-06-15`)
  - `time`: `HH:MM` or `HH:MM:SS` (24-hour clock `00:00`–`23:59`, default `09:00`)
  - `fromZone`: IANA time zone ID from curated major-zone list (default `America/New_York`)
  - `toZone`: IANA time zone ID from curated major-zone list (default `Europe/London`)
- **Formula / Algorithm:**
  1. Parse `(Y, M, D)` and `(h, m, s)` strictly; reject out-of-range or invalid calendar dates (e.g., `2026-02-30`).
  2. Resolve wall-clock time in `fromZone` to exact UTC epoch milliseconds via two-pass fixed-point iteration using `Intl.DateTimeFormat` (`hourCycle: "h23"`).
  3. Detect DST spring-forward gaps (non-existent local time) and fall-back ambiguous hours; surface clear DST status (`DST Active` vs `Standard Time` vs `No DST`) by comparing the instant's UTC offset against `min(Jan 1 offset, Jul 1 offset)`.
  4. Format target time in `toZone`, compute UTC offsets (`UTC±HH:MM`), offset difference, day shift, and a 12-city world clock comparison table.
- **Worked Examples:**
  1. **Ordinary (Summer DST):** `2026-06-15 09:00` in `America/New_York` (`UTC-04:00`, EDT, DST Active) → `2026-06-15 14:00` in `Europe/London` (`UTC+01:00`, BST, DST Active), `+5 hours`, same day.
  2. **Boundary (International Date Line / Half-Hour Zone):** `2026-01-15 22:00` in `America/Los_Angeles` (`UTC-08:00`, PST, Standard Time) → `2026-01-16 11:30` in `Asia/Kolkata` (`UTC+05:30`, IST, No DST), `+13 hours 30 minutes`, `+1 day (Next day)`.
  3. **Invalid input:** `date = "2026-02-30"` → `{ ok: false, field: "date", error: "Enter a valid calendar date (YYYY-MM-DD)." }`.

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
