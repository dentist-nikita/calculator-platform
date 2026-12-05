import type { Metadata } from "next";
import Link from "next/link";
import { DebtPayoffCalculator } from "@/components/debt-payoff-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Debt Payoff Calculator" },
  description:
    "Compare the Debt Avalanche (highest APR first) and Debt Snowball (lowest balance first) payoff methods across multiple loans and credit cards.",
  alternates: { canonical: "/debt-payoff-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Debt Payoff Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Multi-debt payoff planner comparing Debt Avalanche and Debt Snowball strategies with automatic payment rollover.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DebtPayoffCalculatorPage() {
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
        <span aria-current="page">Debt Payoff Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Debt Payoff Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="debt-payoff-calculator.html"
        mobileRailAtContentBreak>
        <DebtPayoffCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Debt Avalanche vs. Debt Snowball</h2>
            <p>
              Both payoff methods use the exact same total monthly budget—your combined minimum
              payments plus any extra monthly payment—and roll freed-up minimums into the next
              account as each debt reaches $0. Only the target order differs.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Debt Avalanche (Highest APR First)</h3>
                  <p>
                    Pays minimums on all accounts and directs every extra dollar toward the debt
                    with the highest Annual Percentage Rate (APR). Mathematically minimizes total
                    interest paid.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Debt Snowball (Lowest Balance First)</h3>
                  <p>
                    Pays minimums on all accounts and directs extra funds toward the smallest
                    balance first. Eliminates individual bills quickly to build psychological
                    momentum.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Automatic Payment Rollover</h3>
                  <p>
                    Whenever a debt is paid off, its former minimum payment stays in your monthly
                    debt budget and accelerates payoff of the next target account.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>3 debts · $34,000 total · $200/mo extra</h2>
              <div className="example-equation">
                <span>Auto $25k (4.9%) + Card 1 $6k (18.99%) + Card 2 $3k (16.99%)</span>
                <span>Combined budget: $729 min + $200 extra = $929/mo</span>
                <strong>Avalanche targets 18.99% first; Snowball targets $3k first</strong>
              </div>
              <p>
                Because the highest-rate card also carries a moderate balance, Avalanche saves
                interest while still clearing the first card rapidly.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes fixed APRs, no new charges, and monthly interest compounding (APR ÷ 12).</li>
                <li>Combined monthly budget must exceed total first-month interest across all debts.</li>
                <li>Supports up to 8 accounts and up to 1,200 months (100 years) of simulation.</li>
                <li>All debt balances and rates stay strictly in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="debt-payoff-calculator.html" />

        <section className="seo-guide" aria-labelledby="dp-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PAYOFF STRATEGY GUIDE</p>
            <h2 id="dp-guide-heading">Choosing between the debt snowball and debt avalanche</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When Debt Avalanche saves the most money</h3>
            <p>
              If your highest-APR balance is large and carries an interest rate much higher than
              your other loans (for example, a 22% credit card alongside a 5% auto loan), the{" "}
              <strong>Debt Avalanche</strong> can save hundreds or thousands of dollars in interest
              and shave months off your debt-free date.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When Debt Snowball keeps you consistent</h3>
            <p>
              If you have several small balances that are close in APR, the{" "}
              <strong>Debt Snowball</strong> often costs only a few dollars more in interest while
              giving you quick early wins that free up monthly cash flow and reduce the number of
              bills you track.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Exploring single-card payoff or consolidation</h3>
            <p>
              To model a single credit card in detail, use our{" "}
              <Link href="/credit-card-calculator.html">Credit Card Calculator</Link>. If you are
              considering combining multiple high-APR balances into one fixed-rate personal loan,
              compare the fees and savings in the{" "}
              <Link href="/debt-consolidation-calculator.html">Debt Consolidation Calculator</Link>{" "}
              or <Link href="/repayment-calculator.html">Repayment Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is payment rollover in debt payoff?</summary>
                <p>
                  Payment rollover means keeping your total monthly debt payment constant even after
                  an account reaches $0. The freed minimum payment is added to the next target
                  debt&apos;s payment, creating a compounding payoff effect.
                </p>
              </details>
              <details>
                <summary>Should I include my mortgage in a debt payoff plan?</summary>
                <p>
                  You can include it, though many borrowers focus extra payments on high-interest
                  unsecured debts (credit cards and personal loans) first before accelerating a
                  low-rate mortgage.
                </p>
              </details>
              <details>
                <summary>How much extra monthly payment makes a real difference?</summary>
                <p>
                  Even $50 to $150 per month applied consistently—combined with minimum-payment
                  rollover—can cut years off a multi-card payoff schedule.
                </p>
              </details>
              <details>
                <summary>What if two debts have the exact same APR or balance?</summary>
                <p>
                  In Avalanche mode, ties in APR are broken by targeting the smaller balance first.
                  In Snowball mode, ties in balance are broken by targeting the higher APR first.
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
              <p>Browse credit card, consolidation, loan, and mortgage calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your debt balances and interest rates are calculated
          locally in this browser and are never sent to any server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
