import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { RepaymentCalculator } from "@/components/repayment-calculator";

export const metadata: Metadata = {
  title: { absolute: "Repayment Calculator" },
  description:
    "Calculate periodic loan repayments for any compounding and payback schedule, or solve for the exact payoff duration from a fixed installment amount.",
  alternates: { canonical: "/repayment-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Repayment Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Flexible loan repayment calculator supporting fixed-time payment solving and fixed-installment payoff duration across multiple compounding and payback frequencies.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RepaymentCalculatorPage() {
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
        <span aria-current="page">Repayment Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Repayment Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="repayment-calculator.html"
        mobileRailAtContentBreak>
        <RepaymentCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How periodic loan repayment is calculated</h2>
            <p>
              Whether you are paying off a personal loan, student loan, or auto balance, your
              repayment schedule depends on the effective periodic interest rate matching your
              payment frequency.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Effective Annual &amp; Periodic Rate</h3>
                  <p>
                    First convert the nominal rate <em>r</em> with compounding frequency <em>c</em>{" "}
                    to an Effective Annual Rate <code>EAR = (1 + r/c)^c − 1</code> (or{" "}
                    <code>e^r − 1</code> for continuous compounding), then to the periodic rate per
                    payment <code>i = (1 + EAR)^(1/m) − 1</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Fixed Time Mode</h3>
                  <p>
                    Given <em>N</em> total payments over your chosen term, the required level
                    installment is:
                  </p>
                  <code>P = L · i ÷ (1 − (1 + i)^(−N))</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fixed Installment Mode</h3>
                  <p>
                    Given a fixed payment <em>P</em> greater than first-period interest, the
                    calculator simulates each period until the balance reaches $0, accounting for a
                    smaller final payment.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$10,000 loan · 10% APR · 5 years monthly</h2>
              <div className="example-equation">
                <span>Monthly rate i = 10% ÷ 12 = 0.8333% · N = 60</span>
                <span>Payment = $212.47 / month</span>
                <strong>Total repaid = $12,748.23 ($2,748.23 interest)</strong>
              </div>
              <p>
                Switching to $200/month in Fixed Installment mode extends the payoff to 65 months
                (5 years and 5 months).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes a fixed interest rate and consistent on-time payments.</li>
                <li>Installment amount must exceed first-period interest to reduce principal.</li>
                <li>Supports daily, weekly, biweekly, semi-monthly, monthly, quarterly, semi-annual, and annual payback.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="repayment-calculator.html" />

        <section className="seo-guide" aria-labelledby="rep-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">REPAYMENT GUIDE</p>
            <h2 id="rep-guide-heading">How payment frequency and extra payments cut loan interest</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Biweekly vs. monthly payments</h3>
            <p>
              Paying <strong>Every 2 Weeks</strong> results in 26 half-payments (13 full monthly
              equivalents) per year instead of 12. That extra payment each year—plus slightly
              earlier principal reduction—reduces total interest and shortens your payoff timeline.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When to use Fixed Time vs. Fixed Installment</h3>
            <p>
              Choose <strong>Repay Within a Fixed Time</strong> when shopping for a new loan and
              comparing 3-, 5-, or 7-year terms. Choose <strong>Repay With a Fixed Installment</strong>{" "}
              when you already know how much your monthly budget can handle and want to see your
              exact debt-free date.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related loan and debt tools</h3>
            <p>
              For full month-by-month amortization schedules, try our{" "}
              <Link href="/amortization-calculator.html">Amortization Calculator</Link> or{" "}
              <Link href="/loan-calculator.html">Loan Calculator</Link>. If you are juggling
              multiple balances, compare strategies in the{" "}
              <Link href="/debt-payoff-calculator.html">Debt Payoff Calculator</Link> or{" "}
              <Link href="/debt-consolidation-calculator.html">Debt Consolidation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why does compounding frequency affect my payment?</summary>
                <p>
                  More frequent compounding (such as daily or continuous) produces a slightly higher
                  Effective Annual Rate (EAR) than annual compounding at the same nominal rate,
                  increasing your periodic interest cost.
                </p>
              </details>
              <details>
                <summary>What happens to my final payment in Fixed Installment mode?</summary>
                <p>
                  Unless your balance divides evenly, your final installment is smaller than your
                  regular payment—covering only the remaining principal plus final-period interest.
                </p>
              </details>
              <details>
                <summary>Can I use this calculator for a 0% interest payment plan?</summary>
                <p>
                  Yes. Entering <code>0</code> for the interest rate divides your loan balance evenly
                  across the number of payments with $0 interest.
                </p>
              </details>
              <details>
                <summary>Does this calculator include lender origination fees?</summary>
                <p>
                  This tool models principal and interest on the loan balance. To include upfront
                  fees and discount points in your true borrowing cost, use our{" "}
                  <Link href="/apr-calculator.html">APR Calculator</Link>.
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
              <p>Browse loan, amortization, APR, and debt payoff calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your loan balance and rate inputs are calculated locally
          in this browser and are never sent to any server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
