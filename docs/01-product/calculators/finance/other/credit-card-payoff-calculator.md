# Credit Cards Payoff Calculator Specification

**Status:** implemented / ready for review  
**Section:** [Finance](../README.md)  
**Subsection:** [Other](README.md)

## Identity and discovery

- **Calculator ID:** `credit-card-payoff`
- **Display name:** Credit Cards Payoff Calculator
- **Primary category / parent navigation:** Finance → Other
- **Code catalog ID:** `financial-other`
- **Lifecycle status:** `draft`
- **Risk tier:** A (deterministic definition — authoritative formula, independent fixtures, units/rounding review)
- **Supported geography/language:** `en-US`
- **Canonical URL:** `/credit-card-payoff-calculator.html`
- **Reference inventory source:** [https://www.calculator.net/credit-card-payoff-calculator.html](https://www.calculator.net/credit-card-payoff-calculator.html)
- **Owner / reviewer:** Calculator Platform Engineering

## User task and SEO hypothesis

- **Job the user is trying to complete:** Compare Debt Avalanche (highest APR first) vs. Debt Snowball (lowest balance first) payoff timelines and total interest across 1–5 credit cards under a fixed monthly budget or minimum-only payments.
- **Primary query intent hypothesis:** `credit cards payoff calculator`
- **Related query phrasing / aliases:** `credit card debt payoff calculator`, `avalanche vs snowball calculator`, `multiple credit card payoff calculator`
- **Title tag / H1 / summary draft:** `Credit Cards Payoff Calculator`
- **Page content that makes this tool distinct:** Side-by-side Avalanche vs. Snowball comparison, per-card payoff order and interest breakdown, monthly payoff schedule, explicit interest-coverage validation, and 100% client-side execution.
- **Internal links:** Home → Finance → Other → Credit Cards Payoff Calculator; Financial Calculators hub.

## Inputs (`en-US`)

| Field ID | Label | Required | Type / Range | Unit / Locale | Default | Validation / Error | Privacy |
|---|---|---|---|---|---|---|---|
| `paymentMode` | Payment strategy | Yes | `"budget" \| "minimums"` | Enum | `"budget"` | Mode toggle | Local-only |
| `monthlyBudget` | Monthly payment budget | When `paymentMode === "budget"` | Decimal `> 0`, `<= 10,000,000` | USD (`$`) | `"500"` | Must be `>= sum(minPayments)` and `> firstMonthInterest` | Local-only |
| `cards[0..4].name` | Card name | Optional | Text, max 32 chars | `en-US` | `"Card 1"`, `"Card 2"`, `"Card 3"` | Falls back to `Card N` if empty | Local-only |
| `cards[0..4].balance` | Current balance | Yes (1–5 cards) | Decimal `> 0`, `<= 10,000,000` | USD (`$`) | `4600`, `3900`, `6000` | Inline error if non-numeric, `<= 0`, or out of bounds | Local-only |
| `cards[0..4].apr` | Interest rate (APR) | Yes (1–5 cards) | Decimal `0 <= apr <= 100` | `%` | `18.99`, `19.99`, `15.99` | Inline error if `< 0` or `> 100` | Local-only |
| `cards[0..4].minPayment` | Minimum monthly payment | Yes (1–5 cards) | Decimal `0 <= min <= 10,000,000` | USD (`$`) | `100`, `90`, `120` | Inline error if `< 0`; in `"minimums"` mode, sum must exceed first-month interest | Local-only |

- **Input combinations that are invalid:**
  - `monthlyBudget < sum(activeCardMinPayments)` in `"budget"` mode.
  - `effectiveMonthlyBudget <= totalFirstMonthInterest` (debt cannot amortize; balance would stagnate or grow).
  - Payoff exceeding `1,200` months (100 years).

## Formula, data, and results

- **Model:** Deterministic month-by-month credit card amortization with monthly compounding ($r_i = \text{APR}_i / 100 / 12$).
- **Authoritative primary source(s):** Standard US revolving credit monthly compounding and Consumer Financial Protection Bureau (CFPB) debt payoff strategies (Debt Avalanche vs. Debt Snowball).
- **Algorithm (per month $m = 1, 2, \dots, 1200$):**
  1. Accrue monthly interest on each active card: $I_{i,m} = B_{i,m-1} \times (\text{APR}_i / 100 / 12)$.
  2. Total amount due on card $i$ is $D_{i,m} = B_{i,m-1} + I_{i,m}$.
  3. Pay minimum payment $\min(\text{minPayment}_i, D_{i,m})$ on each active card.
  4. Allocate remaining monthly budget $\text{extra}_m = \text{budget} - \sum_i \text{minPaid}_{i,m}$ to active cards in priority order:
     - **Avalanche:** Highest APR descending (tie-breaker: lowest balance ascending, then card order).
     - **Snowball:** Lowest current balance ascending (tie-breaker: highest APR descending, then card order).
  5. Update $B_{i,m} = D_{i,m} - \text{totalPaid}_{i,m}$ (snapping sub-cent dust $< 10^{-6}$ to `0`).
- **Rounding and display policy:** Intermediate arithmetic uses IEEE-754 double precision without premature rounding; display values are formatted in `en-US` USD (`$1,234.56`).

### Worked examples

1. **Ordinary (Default 3 cards, $500/mo budget):**
   - Card 1: `$4,600` @ `18.99%`, min `$100`; Card 2: `$3,900` @ `19.99%`, min `$90`; Card 3: `$6,000` @ `15.99%`, min `$120`.
   - Total starting balance: `$14,500`; first-month interest: `$217.71`.
   - Avalanche targets Card 2 (`19.99%`), then Card 1 (`18.99%`), then Card 3 (`15.99%`). Both strategies pay off all 3 cards in `39` months, with Avalanche & Snowball tying here because Card 2 is both highest APR and lowest balance.
2. **Avalanche vs. Snowball divergence (2 cards, $400/mo budget):**
   - Card A: `$1,500` @ `12%` APR, min `$50`; Card B: `$4,000` @ `24%` APR, min `$100`.
   - Avalanche pays Card B (`24%`) first, saving interest compared to Snowball which pays Card A (`$1,500`) first.
3. **Zero-APR boundary (1 card, 0% APR):**
   - Balance `$1,200`, APR `0%`, min `$100`, budget `$300/mo` → `4` months, `$0.00` total interest.
4. **Error case (Budget does not cover interest):**
   - Balance `$10,000`, APR `24%` (first-month interest `$200`), min `$150`, budget `$180` → validation error on `monthlyBudget` because `$180 <= $200`.

## UX and accessibility

- Reuses `.calculator-card`, `.mode-picker`, `.input-grid`, `.field`, `.number-input`, `.answer-panel`, `.mortgage-summary-grid`, `.mortgage-stat`, `.table-scroll`, and `.schedule-table`.
- Every input has `<label htmlFor>`, `maxLength={32}`, `aria-invalid`, and `aria-describedby`.
- `aria-live="polite"` is placed on `.answer-panel` only.
- 100% client-side calculation.
