# IP Subnet Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Internet](README.md)

## Identity and discovery

- **Calculator ID:** `ip-subnet`
- **Display name:** IP Subnet Calculator
- **Primary category / parent navigation:** Others → Internet
- **Code catalog ID:** `internet`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US` initial target (confirm against decision `D-01` before launch)
- **Canonical URL:** `/ip-subnet-calculator.html` (candidate)
- **Reference inventory source:** [https://www.calculator.net/ip-subnet-calculator.html](https://www.calculator.net/ip-subnet-calculator.html)
- **Owner / reviewer:** Unassigned (required before implementation/publication)

## User task and SEO hypothesis

- **Job the user is trying to complete:** IP Subnet Calculator task under Others → Internet.
- **Primary query intent hypothesis:** `ip subnet calculator`
- **Related query phrasing / aliases:** To be validated via keyword research before publication
- **Search evidence and date:** Pending keyword/SERP research (do not treat reference URLs as search-volume evidence)
- **Title tag / H1 / summary draft:** `IP Subnet Calculator` (reference H1: `IP Subnet Calculator`; validate with keyword research)
- **Page content that makes this tool distinct:** Explicit formula explanation, units/assumptions, worked example, edge-case handling, and authoritative source citations.
- **Internal links:** Home → Others → Internet → IP Subnet Calculator; related tools in `Internet`.
- **Indexation/canonical policy:** `noindex` until formula review, golden fixtures, accessibility/UX check, and SEO review pass.
- **Structured data, if appropriate:** `WebApplication` / `SoftwareApplication` only if validated and eligible; omit if not applicable.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `maskMode` | Mask Input Mode | Required | `cidr` \| `mask` | `en-US` | `cidr` | Discriminated mode | Local-only |
| `ipAddress` | IPv4 Address | Required | dotted-quad IPv4 (`0.0.0.0`–`255.255.255.255`) | IPv4 | `192.168.1.42` | Inline error if invalid octets or format | Local-only |
| `cidrPrefix` | CIDR Prefix | Required when `maskMode = cidr` | integer (`0`–`32`, with optional leading `/`) | bits | `24` | Inline error if non-integer or outside `[0, 32]` | Local-only |
| `subnetMask` | Subnet Mask | Required when `maskMode = mask` | contiguous dotted-quad IPv4 mask | IPv4 | `255.255.255.0` | Inline error if non-contiguous or invalid IPv4 | Local-only |

- **Modes / solve-for options:** Define explicit modes before coding; do not mix incompatible models silently.
- **Defaults and assumptions exposed to user:** Expose all assumed rates, constants, periods, or population defaults visibly.
- **Unit conversion rules:** Preserve significant digits; distinguish exact vs approximate conversions.
- **Input combinations that are invalid or ambiguous:** Reject zero denominators, non-finite inputs, out-of-range values, and impossible domain combinations with clear inline messages.

## Formula, data, and results

- **Formula/model family and named method:** CIDR/network masks, data-size and transfer-rate arithmetic (bits vs bytes, SI vs IEC), bounded Base64/URL encoding, and browser CSPRNG password generation.
- **Reference headings / topics observed:** IPv4 Subnet Calculator; IPv6 Subnet Calculator
- **Derivation/specification:**
  - Unsigned 32-bit bitwise arithmetic (`>>> 0`):
    - $\text{Mask} = \text{prefix} === 0 ? 0 : (\text{0xFFFFFFFF} \ll (32 - \text{prefix})) \ggg 0$
    - $\text{Wildcard} = (\sim \text{Mask}) \ggg 0$
    - $\text{Network} = (\text{IP} \,\&\, \text{Mask}) \ggg 0$
    - $\text{Broadcast} = (\text{Network} \,|\, \text{Wildcard}) \ggg 0$
    - Total addresses $= 2^{32 - \text{prefix}}$.
    - Usable hosts: `total - 2` for `/0`–`/30`; `2` for `/31` (RFC 3021 point-to-point); `1` for `/32` (host route).
- **Authoritative primary source(s):** IETF RFC 4632 (CIDR), RFC 3021 (`/31` point-to-point links), RFC 1918 (private IPv4 ranges), RFC 791 (IPv4 classes).
- **Worked examples:**
  1. **Ordinary (`/24`):** `192.168.1.42/24` → Mask `255.255.255.0`, Wildcard `0.0.0.255`, Network `192.168.1.0`, Broadcast `192.168.1.255`, Usable `192.168.1.1 – 192.168.1.254` (`254` usable / `256` total), Class C, Private (RFC 1918).
  2. **Boundary (`/31` RFC 3021):** `10.0.0.4/31` → Mask `255.255.255.254`, Network `10.0.0.4`, Broadcast `10.0.0.5`, Usable `10.0.0.4 – 10.0.0.5` (`2` usable / `2` total), Class A, Private (RFC 1918).
  3. **Boundary (`/32` & `/0`):** `8.8.8.8/32` → `1` total / `1` usable (`8.8.8.8`), Public; `0.0.0.0/0` → `4,294,967,296` total / `4,294,967,294` usable.
  4. **Error:** `192.168.1.256/24`, `192.168.1/24`, CIDR `/33`, or non-contiguous mask `255.0.255.0` → rejected with inline error.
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
