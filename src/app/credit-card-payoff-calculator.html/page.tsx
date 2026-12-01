import type { Metadata } from "next";
import Link from "next/link";
import { CreditCardPayoffCalculator } from "@/components/credit-card-payoff-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Credit Cards Payoff Calculator" },
  description:
    "Compare Debt Avalanche (highest APR first) and Debt Snowball (lowest balance first) payoff timelines and total interest across 1 to 5 credit cards.",
  alternates: { canonical: "/credit-card-payoff-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Credit Cards Payoff Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Multi-card credit card payoff calculator comparing Debt Avalanche and Debt Snowball strategies with monthly amortization schedules.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CreditCardPayoffCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/financial-calculator.html">Financial Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Credit Cards Payoff Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · DEBT &amp; CREDIT</p>
          <h1>Credit Cards Payoff Calculator</h1>
          <p>
            Compare the Debt Avalanche (highest APR first) and Debt Snowball (lowest balance first)
            strategies across up to 5 credit cards to see your payoff timeline and total interest.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="credit-card-payoff-calculator.html">

      <CreditCardPayoffCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Avalanche vs. Snowball payoff math</h2>
          <p>
            Each month, every active card accrues interest based on its monthly periodic rate
            (<em>APR ÷ 12</em>). Minimum payments are applied to all cards first, and any remaining
            monthly budget is directed toward one priority target card until it reaches zero.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Debt Avalanche (Highest APR First)</h3>
                <p>
                  Directs all extra monthly payment capacity to the card with the highest APR.
                  Mathematically minimizes total interest paid and often shortens total payoff time.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Debt Snowball (Lowest Balance First)</h3>
                <p>
                  Directs all extra monthly payment capacity to the card with the smallest balance
                  first, eliminating individual accounts sooner for psychological momentum.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Rollover Effect</h3>
                <p>
                  Once a card is paid off, its former minimum payment rolls into the extra payment
                  pool for the next card in line, accelerating payoff speed.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$14,500 across 3 cards · $500/mo</h2>
            <div className="example-equation">
              <span>$4,600 @ 18.99% · $3,900 @ 19.99% · $6,000 @ 15.99%</span>
              <strong>= 39 months to debt-free</strong>
            </div>
            <p>
              First-month interest totals $217.71 and combined minimums are $310.00. Putting $500/mo
              toward the cards eliminates all three balances in 39 months.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Uses standard monthly compounding (monthly rate = APR ÷ 12) with fixed APRs.</li>
              <li>Assumes no new purchases, annual fees, or late fees are added during payoff.</li>
              <li>Monthly payment must exceed combined minimums and first-month interest to amortize.</li>
              <li>Calculations run locally in your browser; no card balances are sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

      <section className="seo-guide" aria-labelledby="cc-payoff-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">DEBT STRATEGY GUIDE</p>
          <h2 id="cc-payoff-guide-heading">Choosing a credit card payoff plan that sticks</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Debt Avalanche vs. Debt Snowball</h3>
          <p>
            Both methods pay each card&apos;s <strong>Minimum Payment ($)</strong> every month and
            funnel every remaining dollar from your <strong>Total Monthly Payment Budget ($)</strong>{" "}
            toward one target card. <strong>Avalanche (Highest APR)</strong> targets the card with the
            highest <strong>Interest Rate (APR %)</strong> first, which minimizes total interest paid.{" "}
            <strong>Snowball (Lowest Balance)</strong> targets the smallest <strong>Balance ($)</strong>{" "}
            first so you close accounts sooner and build momentum.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Why minimum-only payments prolong payoff</h3>
          <p>
            Credit card minimums are typically set as a small percentage of your statement balance
            (often 1% to 3%) plus monthly interest and fees. When you only pay the minimum, most of
            each payment covers accruing interest while the principal shrinks by just a few dollars—and
            as the balance drops, the required minimum drops with it, stretching repayment over many
            years.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>How a fixed monthly budget accelerates debt freedom</h3>
          <p>
            Committing to a steady <strong>Total Monthly Payment Budget ($)</strong> above your
            combined minimums breaks that cycle. As soon as your first target card reaches $0, its
            former minimum payment stays in your budget and rolls directly into the next card—creating
            a compounding payoff wave. If your weighted APR is high and your credit score qualifies,
            you can also compare fixed-rate installment options with our{" "}
            <Link href="/debt-consolidation-calculator.html">
              Debt Consolidation Calculator
            </Link>{" "}
            or model a single fixed-term payoff using the{" "}
            <Link href="/loan-calculator.html">Loan Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Which saves more money: Debt Avalanche or Debt Snowball?</summary>
              <p>
                Debt Avalanche always matches or beats Debt Snowball on total interest paid because it
                eliminates your most expensive APR balance first. If your highest-APR card also
                happens to have your smallest balance, both methods produce the exact same schedule.
              </p>
            </details>
            <details>
              <summary>Why must my monthly budget exceed combined minimums and first-month interest?</summary>
              <p>
                To pay down revolving debt, your monthly budget must cover every card&apos;s required
                minimum payment and exceed the total monthly interest accruing across all cards;
                otherwise balances stagnate or grow.
              </p>
            </details>
            <details>
              <summary>Should I keep using my credit cards while paying them off?</summary>
              <p>
                Adding new purchases increases your balances and can forfeit any grace period on new
                charges. Most payoff plans work best when you pause spending on the cards being paid
                down and use cash or a debit card for everyday expenses.
              </p>
            </details>
            <details>
              <summary>When is debt consolidation better than Avalanche or Snowball?</summary>
              <p>
                A consolidation loan or 0% balance transfer can lower your interest cost if the new
                APR (including any origination or transfer fee) is meaningfully lower than your
                current cards&apos; rates and you avoid running up new card balances afterward.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-heading section-heading--simple">
          <div>
            <p className="eyebrow">KEEP EXPLORING</p>
            <h2 id="related-heading">Related financial tools</h2>
          </div>
        </div>
        <div className="related-card">
          <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">$</span>
          <div>
            <strong>Financial Calculators</strong>
            <p>Browse mortgage, loan, investment, retirement, and salary calculators.</p>
          </div>
          <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and are never sent to a server or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
