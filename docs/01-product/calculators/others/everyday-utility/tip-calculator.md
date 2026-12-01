# Tip Calculator Specification

**Status:** implemented-local  
**Section:** [Others](../README.md)  
**Subsection:** [Everyday Utility](README.md)

## Identity and discovery

- **Calculator ID:** `tip`
- **Display name:** Tip Calculator
- **Primary category / parent navigation:** Others → Everyday Utility
- **Code catalog ID:** `everyday-utility`
- **Lifecycle status:** `implemented-local`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/tip-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/tip-calculator.html](https://www.calculator.net/tip-calculator.html)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate tip amount, total bill, and per-person split for dining or service bills, with quick tip percentage presets and optional pre-tax tip calculation.
- **Primary query intent hypothesis:** `tip calculator`
- **Title tag / H1 / summary:** `Tip Calculator`
- **Page content that makes this tool distinct:** Quick preset buttons (10%, 15%, 18%, 20%, 25%), bill splitting up to 100 people, optional pre-tax tip exclusion, and transparent per-person breakdown.
- **Internal links:** Home → Other Calculators (`/other-calculator.html`) → Tip Calculator (`/tip-calculator.html`).
- **Structured data:** `WebApplication` JSON-LD with free `Offer`.

## Inputs

| Field ID | Label/help | Required condition | Type/range | Unit/locale | Default | Validation/error | Privacy class |
|---|---|---|---|---|---|---|---|
| `billAmount` | Bill Amount ($) | Always | Decimal `0` to `1,000,000` | USD `en-US` | `55` | Max 32 chars, finite non-negative number | Local-only |
| `tipPercent` | Tip Percentage (%) | Always | Decimal `0` to `100` | Percent | `15` | Max 32 chars, finite number in `0..100` | Local-only |
| `splitCount` | Split Between (People) | Always | Integer `1` to `100` | People | `1` | Max 32 chars, whole number `1..100` | Local-only |
| `excludeTaxFromTip` | Exclude sales tax from tip | Optional | `boolean` | Toggle | `false` | Boolean | Local-only |
| `taxAmount` | Included Sales Tax ($) | When `excludeTaxFromTip` is true | Decimal `0` to `billAmount` | USD `en-US` | `0` | Must be `<= billAmount` | Local-only |

## Formula, data, and results

- **Formula/model family:** Exact decimal-safe percentage and equal-split arithmetic.
- **Authoritative primary source(s):** Standard US hospitality tipping and bill-splitting arithmetic.
- **Derivation/specification:**
  - `tipBase = excludeTaxFromTip ? billAmount - taxAmount : billAmount`
  - `tipAmount = tipBase * (tipPercent / 100)`
  - `totalBill = billAmount + tipAmount`
  - `tipPerPerson = tipAmount / splitCount`
  - `totalPerPerson = totalBill / splitCount`
  - Display values are formatted to 2 decimal places (`USD`, `en-US`) at presentation time without premature intermediate rounding.
- **Worked examples:**
  1. **Ordinary:** `billAmount = $55`, `tipPercent = 15%`, `splitCount = 1` → `tipAmount = $8.25`, `totalBill = $63.25`, `totalPerPerson = $63.25`.
  2. **Split with pre-tax exclusion:** `billAmount = $108`, `taxAmount = $8` (`excludeTaxFromTip = true`), `tipPercent = 20%`, `splitCount = 4` → `tipBase = $100`, `tipAmount = $20.00`, `totalBill = $128.00`, `tipPerPerson = $5.00`, `totalPerPerson = $32.00`.
  3. **Zero boundary:** `billAmount = $50`, `tipPercent = 0%`, `splitCount = 2` → `tipAmount = $0.00`, `totalBill = $50.00`, `totalPerPerson = $25.00`.
  4. **Invalid input:** `splitCount = 0` → inline error `"Split count must be a whole number between 1 and 100."`

## UX and accessibility

- **UX archetype:** `quick-input`
- **Keyboard and screen reader behavior:** Semantic `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, `aria-describedby` on all inputs; `aria-live="polite"` on `.answer-panel` only.
- **Optional data/ads/analytics dependencies:** 100% client-side in browser.

## Implementation and quality contract

- **Engine:** `src/lib/calculators/tip.ts`
- **Tests:** `src/lib/calculators/tip.test.ts`
- **UI:** `src/components/tip-calculator.tsx`
- **Page:** `src/app/tip-calculator.html/page.tsx`
