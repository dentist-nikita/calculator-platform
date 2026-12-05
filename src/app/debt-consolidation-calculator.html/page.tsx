import type { Metadata } from "next";
import Link from "next/link";
import { DebtConsolidationCalculator } from "@/components/debt-consolidation-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Debt Consolidation Calculator" },
  description:
    "Compare your existing credit cards and loans against a single consolidation loan—including origination fees, real APR, monthly payment, and total interest savings.",
  alternates: { canonical: "/debt-consolidation-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Debt Consolidation Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Debt consolidation analyzer comparing existing multi-debt payoff costs against a consolidated installment loan with origination fees and actuarial APR.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DebtConsolidationCalculatorPage() {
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
        <span aria-current="page">Debt Consolidation Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Debt Consolidation Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="debt-consolidation-calculator.html"
        mobileRailAtContentBreak>
        <DebtConsolidationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How debt consolidation savings are calculated</h2>
            <p>
              Consolidating high-interest debts only saves money if the new loan&apos;s total cost—
              interest plus any upfront origination fee—is lower than what you would pay on your
              existing accounts.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Existing Debt Baseline</h3>
                  <p>
                    Each existing account is amortized at its own monthly payment and APR to find
                    your combined balance, weighted-average APR, longest payoff timeline, and total
                    interest paid.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Consolidated Loan &amp; Origination Fee</h3>
                  <p>
                    The new loan amortizes the combined balance at <code>New Loan APR</code> over{" "}
                    <code>Loan Term (Months)</code>, plus an upfront origination fee{" "}
                    <code>Fee = Balance × Fee%</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>True APR &amp; Net Savings</h3>
                  <p>
                    We solve for the actuarial <strong>Real APR</strong> on net proceeds{" "}
                    <code>(Balance − Fee)</code> and compare total out-of-pocket cost:
                  </p>
                  <code>Net Savings = Existing Total Paid − (Consolidated Payments + Fee)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$24,000 debt · 10.5% loan · 36 mo · 3% fee</h2>
              <div className="example-equation">
                <span>Existing: $24k across 3 cards (~18.9% avg APR, $630/mo)</span>
                <span>Consolidated: $780.06/mo + $720 fee (12.69% Real APR)</span>
                <strong>Saves over $3,500 in net interest &amp; fees</strong>
              </div>
              <p>
                Even though the monthly payment rises from $630 to $780.06 due to the shorter
                36-month term, the lower interest rate cuts thousands off total borrowing cost.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes existing debts are paid at their entered monthly payments with no new charges.</li>
                <li>Origination fee is treated as a finance charge deducted from proceeds (reflected in Real APR and total cost).</li>
                <li>Loan term supports 1 to 360 months (30 years); origination fee 0% to 25%.</li>
                <li>All financial inputs remain strictly in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="debt-consolidation-calculator.html" />

        <section className="seo-guide" aria-labelledby="dc-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CONSOLIDATION GUIDE</p>
            <h2 id="dc-guide-heading">When debt consolidation helps—and when it can backfire</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Watch out for origination fees and extended terms</h3>
            <p>
              Many personal loan lenders charge an <strong>Origination Fee (%)</strong> of 1% to 8%.
              A 10.5% note rate with a 5% fee on a 24-month loan carries a much higher{" "}
              <strong>Real APR</strong> than the advertised rate. Similarly, stretching a 3-year
              balance into a 7-year loan lowers your monthly payment but can increase total
              interest paid.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing consolidation against DIY payoff</h3>
            <p>
              Before taking out a new loan, check whether keeping your current accounts and applying
              an extra monthly payment via Debt Avalanche or Snowball beats the consolidation offer.
              Test that side-by-side in our{" "}
              <Link href="/debt-payoff-calculator.html">Debt Payoff Calculator</Link>,{" "}
              <Link href="/credit-card-calculator.html">Credit Card Calculator</Link>, or{" "}
              <Link href="/apr-calculator.html">APR Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Avoid re-accumulating credit card balances</h3>
            <p>
              The biggest risk of debt consolidation is paying off credit cards with a personal loan
              and then running the card balances back up. Keep paid-off cards at $0 (or on small
              auto-paid bills) so your consolidation loan truly eliminates your debt.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does debt consolidation hurt or help my credit score?</summary>
                <p>
                  Applying creates a small temporary hard inquiry, but paying off revolving credit
                  card balances with an installment loan often lowers your credit utilization ratio,
                  which can improve your score over time.
                </p>
              </details>
              <details>
                <summary>Why is Real APR higher than the New Loan APR?</summary>
                <p>
                  Because the lender charges an upfront origination fee while calculating monthly
                  payments on the full loan principal, your effective borrowing cost (Real APR) is
                  higher than the stated note rate.
                </p>
              </details>
              <details>
                <summary>What if my monthly payment goes up with consolidation?</summary>
                <p>
                  A higher monthly payment usually happens when you choose a shorter term (like 36
                  months) to pay off debt faster. As long as the payment fits your budget, a shorter
                  term maximizes total interest savings.
                </p>
              </details>
              <details>
                <summary>Should I consolidate a 0% APR card or low-rate auto loan?</summary>
                <p>
                  Usually no. Only roll debts whose existing APR is higher than the consolidation
                  loan&apos;s Real APR into the new loan.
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
              <p>Browse debt payoff, credit card, APR, and repayment calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your debt and loan inputs are calculated locally in this
          browser and are never transmitted to any server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
