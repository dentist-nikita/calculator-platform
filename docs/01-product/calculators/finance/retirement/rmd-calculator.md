# RMD Calculator Specification

**Status:** implemented-local (`noindex` pending preview/release gate)  
**Section:** [Finance](../README.md)  
**Subsection:** [Retirement](README.md)

## Identity and discovery

- **Calculator ID:** `rmd`
- **Display name:** RMD Calculator
- **Primary category / parent navigation:** Finance → Retirement
- **Code catalog ID:** `retirement`
- **Lifecycle status:** `review`
- **Risk tier:** C (changing IRS statutory rules — SECURE 2.0 Act §107 start ages & IRS Pub. 590-B Uniform Lifetime Table III)
- **Supported geography/language:** `en-US` (confirmed via `D-01`)
- **Canonical URL:** `/rmd-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/rmd-calculator.html](https://www.calculator.net/rmd-calculator.html)
- **Owner / reviewer:** Product/Engineering review (local slice)

## User task and SEO hypothesis

- **Job the user is trying to complete:** Compute the Required Minimum Distribution (RMD) for a traditional IRA or 401(k) under IRS Publication 590-B (Table III) and SECURE 2.0 Act start-age rules (72 / 73 / 75), plus a multi-year projection schedule.
- **Primary query intent hypothesis:** `rmd calculator`
- **Related query phrasing / aliases:** `required minimum distribution calculator`, `ira rmd calculator`, `irs rmd table calculator`
- **Search evidence and date:** Pending Search Console / keyword volume verification post-launch.
- **Title tag / H1 / summary draft:** `RMD Calculator`
- **Page content that makes this tool distinct:** Implements exact IRS Table III (ages 72–120+) and SECURE 2.0 start ages (72 for born ≤ 1950, 73 for 1951–1959, 75 for ≥ 1960), flags when IRS Table II applies (sole-beneficiary spouse >10 years younger), and projects balances through age 95–100.
- **Internal links:** Home → [Financial Calculators](/financial-calculator.html) → RMD Calculator; sibling links to IRA, 401(k), and Annuity Payout calculators.
- **Indexation/canonical policy:** Canonical `/rmd-calculator.html`; `noindex` controlled by `NEXT_PUBLIC_SITE_INDEXABLE=true` + `NEXT_PUBLIC_SITE_URL` release gate.
- **Structured data, if appropriate:** `WebApplication` JSON-LD with `applicationCategory: "FinanceApplication"`, `operatingSystem: "Any"`, free offer.

## Inputs

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy class |
|---|---|---|---|---|---|---|---|
| `birthYear` | Your Year of Birth | Always | Integer `1905` to `2005` | Year | `1952` | Inline error if not integer in `1905..2005` | Local-only |
| `rmdYear` | RMD Distribution Year | Always | Integer `2024` to `2050` | Year | `2026` | Age in RMD year must be `18..125` | Local-only |
| `accountBalance` | Prior Dec 31 Account Balance | Always | Decimal `0` to `100,000,000` | USD (`$`) | `500000` | Inline error if `< 0` or `> 100M` | Local-only |
| `spouseSoleBeneficiary` | Spouse Sole Beneficiary? | Always | Enum: `no` \| `yes` | — | `no` | Allowlisted enum | Local-only |
| `spouseBirthYear` | Spouse Year of Birth | If `yes` | Integer `1905` to `2015` | Year | `1955` | Spouse age in RMD year must be `18..125` | Local-only |
| `estimatedReturn` | Estimated Annual Return | Optional | Decimal `0` to `25` | `%` annual | `5` | Inline error if `< 0` or `> 25` | Local-only |

## Formula, data, and results

- **Formula/model family and named method:** IRS Publication 590-B Uniform Lifetime Table (Table III) & SECURE 2.0 Act §107 RMD start-age schedule.
- **Derivation/specification:**
  - Start age: `72` if `birthYear <= 1950`; `73` if `1951 <= birthYear <= 1959`; `75` if `birthYear >= 1960`.
  - If `ageInRmdYear < rmdStartAge`: `rmdAmount = 0` (not yet required).
  - Otherwise: $\text{RMD} = \frac{\text{accountBalance}}{\text{DistributionPeriod}(\text{age})}$, using IRS Table III factors (`72: 27.4`, `73: 26.5`, `74: 25.5`, ..., `120+: 2.0`).
  - Projection: $\text{EndingBalance}_{t} = (\text{BeginningBalance}_{t} - \text{RMD}_t) \times (1 + r_{\text{annual}})$.
- **Authoritative primary source(s):** [IRS Publication 590-B — Distributions from Individual Retirement Arrangements (IRAs)](https://www.irs.gov/publications/p590b)
- **Intermediate precision:** IEEE-754 double precision; currency formatted to 2 decimal places (`USD`).
- **Worked examples:**
  1. Born `1952`, RMD year `2026` (age `74`), `$500,000` balance → Distribution period `25.5`, RMD `$19,607.84`.
  2. Born `1962`, RMD year `2026` (age `64`) → Start age `75` (first RMD year `2037`), RMD required `false` (`$0.00`).
  3. Invalid: `birthYear = "1890"` → inline error `"Your year of birth must be between 1905 and 2005."`.

## UX and accessibility

- **UX archetype:** `schedule` (`.calculator-workbench`, `.mortgage-summary-grid` stats, collapsible `.mortgage-disclosure` projection schedule).
- **Keyboard & screen reader behavior:** Semantic `<label htmlFor>`, `sr-only` hints + `aria-describedby`, `aria-invalid`, `aria-live="polite"` on `.answer-panel` only.
- **Privacy:** 100% client-side calculation; zero network requests.

## Implementation and quality contract

- **Calculation package/function:** `src/lib/calculators/rmd-calculator.ts` (`calculateRmd`) + `src/lib/calculators/rmd-calculator.test.ts`
- **Page route:** `src/app/rmd-calculator.html/page.tsx` + `src/components/rmd-calculator.tsx`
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
