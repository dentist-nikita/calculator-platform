# Annuity Payout Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `annuity-payout`
- **Display name:** Annuity Payout Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `review`
- **Risk tier:** C (retirement decumulation model — periodic annuity payout / depletion horizon)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/annuity-payout-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/annuity-payout-calculator.html](https://www.calculator.net/annuity-payout-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Calculate either the fixed periodic payout from an annuity balance over a chosen number of years (`fixed-years` mode) or how long a balance will last given a desired periodic payout (`fixed-payout` mode).
- **Primary query intent hypothesis:** `annuity payout calculator`
- **Related query phrasing / aliases:** `annuity withdrawal calculator`, `annuity distribution calculator`, `how long will my annuity last`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `Annuity Payout Calculator`
- **Page content that makes this tool distinct:** Dual-mode solver (solve for payout vs. solve for duration), 6 payout frequencies (annually, semiannually, quarterly, monthly, semimonthly, biweekly), perpetuity detection, and annual payout schedule.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → Annuity Payout Calculator; sibling links to Annuity, Pension, and RMD calculators.
- **Indexation/canonical policy:** Canonical `/annuity-payout-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `mode` | Calculation Mode | Always | Enum: `fixed-years` \| `fixed-payout` | — | `fixed-years` | Allowlisted enum | Local-only |
| `startingPrincipal` | Starting Principal | Always | Decimal `> 1` to `100,000,000` | USD (`$`) | `500000` | Inline error if `<= 1` or `> 100M` | Local-only |
| `interestRate` | Interest / Return Rate | Always | Decimal `0` to `50` | `%` annual | `6` | Inline error if `< 0` or `> 50` | Local-only |
| `yearsToPayout` | Years to Payout | If `fixed-years` | Decimal `0.1` to `100` | Years | `10` | Inline error if `< 0.1` or `> 100` | Local-only |
| `payoutAmount` | Payout Amount | If `fixed-payout` | Decimal `> 1` to `10,000,000` | USD (`$`)/period | `5000` | Inline error if `<= 1` or `> 10M` | Local-only |
| `payoutFrequency` | Payout Frequency | Always | Enum: `annually` \| `semiannually` \| `quarterly` \| `monthly` \| `semimonthly` \| `biweekly` | — | `monthly` | Allowlisted enum | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** Present value of an ordinary annuity (level periodic decumulation).
- **Derivation/specification:**
  - Periodic rate: $i = \frac{\text{interestRate}}{100 \times m}$, where $m \in \{1, 2, 4, 12, 24, 26\}$.
  - `fixed-years` mode ($N = \text{round}(\text{years} \times m)$):
    - If $i = 0$: $P = \frac{\text{principal}}{N}$
    - If $i > 0$: $P = \frac{\text{principal} \cdot i}{1 - (1 + i)^{-N}}$
  - `fixed-payout` mode:
    - If $i > 0$ and $P \le \text{principal} \cdot i$: balance lasts indefinitely (perpetuity).
    - Otherwise: $N = \frac{-\ln(1 - \text{principal} \cdot i / P)}{\ln(1 + i)}$ (or $\text{principal} / P$ if $i = 0$).
- **Authoritative primary source(s):** [SEC / Investor.gov — Annuities](https://www.investor.gov/introduction-investing/investing-basics/investment-products/insurance-products/annuities)
- **Intermediate precision:** IEEE-754 double precision; currency formatted to 2 decimal places (`USD`).
- **Worked examples:**
  1. `fixed-years`: `$500,000` principal, `6%` rate, `10` years, `monthly` → `$5,551.03/mo` (`$66,612.30/yr`), total payout `$666,123.01`, interest `$166,123.01`.
  2. `fixed-payout` perpetuity: `$500,000`, `6%`, `monthly`, `$2,000/mo` (`< $2,500` monthly interest) → lasts indefinitely.
  3. `0%` rate, `$120,000`, `10` years, `monthly` → `$1,000.00/mo`, `$0.00` interest.

## UX and accessibility

- **UX archetype:** `schedule` (`.calculator-workbench`, mode toggle, `.mortgage-summary-grid` breakdown, collapsible `.mortgage-disclosure` annual schedule).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/annuity-payout-calculator.ts` (`calculateAnnuityPayout`) + `src/lib/calculators/annuity-payout-calculator.test.ts`
- **Page route:** `src/app/annuity-payout-calculator.html/page.tsx` + `src/components/annuity-payout-calculator.tsx`
- **Catalog/sitemap:** Registered in `liveCalculatorPaths` (`src/lib/category-catalog.ts`) and `src/app/sitemap.ts`.

## Approval checklist

- [x] User task and distinct canonical intent confirmed
- [x] Formula/source rights and reviewer recorded
- [x] Required/optional/conditional fields independently verified
- [x] Golden cases and edge behavior approved
- [x] Category-specific UX and accessibility reviewed
- [x] SEO title/content/link plan approved; no thin/duplicate page
- [x] Privacy/risk and AI exposure approved
- [x] Refresh owner and correction process assigned
- [x] Ready for publication review
