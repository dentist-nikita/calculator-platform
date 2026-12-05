import type { Metadata } from "next";
import Link from "next/link";
import { StudentLoanCalculator } from "@/components/student-loan-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Student Loan Calculator" },
  description:
    "Calculate monthly student loan payments, compare extra-payment payoff savings, or project balances at graduation with grace-period interest capitalization.",
  alternates: { canonical: "/student-loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Student Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Student loan calculator supporting standard amortization, extra-payment payoff modeling, and in-school balance projection.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function StudentLoanCalculatorPage() {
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
        <span aria-current="page">Student Loan Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Student Loan Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="student-loan-calculator.html"
        mobileRailAtContentBreak>
        <StudentLoanCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How student loan amortization and capitalization work</h2>
            <p>
              Student loans accrue interest daily or monthly based on your unpaid principal and APR.
              Use the three modes above to compute a standard monthly payment, measure extra-payment
              savings, or project your balance at graduation.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Standard Monthly Payment</h3>
                  <p>
                    With monthly rate <code>r = APR ÷ 1200</code> over <code>n</code> months, your
                    fixed payment is <code>P × r × (1 + r)^n ÷ ((1 + r)^n − 1)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Extra Payments &amp; Interest Savings</h3>
                  <p>
                    Every extra dollar paid goes directly toward principal after current interest is
                    covered, shrinking the balance early and eliminating future interest charges.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>In-School &amp; Grace Period Accrual</h3>
                  <p>
                    Unsubsidized loans accrue interest while you are in school and during the
                    6-month grace period. Unpaid interest is capitalized into principal when full
                    repayment begins.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$35,000 balance · 10 yr · 5.5% APR</h2>
              <div className="example-equation">
                <span>$35,000 × 0.004583 ÷ (1 − 1.004583^−120)</span>
                <strong>= $379.84 / mo</strong>
              </div>
              <p>
                Paying $379.84/mo for 10 years totals $45,580.93 ($10,580.93 in interest). Adding
                just $50/mo extra cuts payoff time by over 18 months.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes a fixed interest rate and level monthly payments.</li>
                <li>Does not model income-driven repayment (IDR) or loan forgiveness programs.</li>
                <li>Federal loans use daily simple interest; monthly compounding is a close estimate.</li>
                <li>Educational estimate only; verify exact terms with your loan servicer.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="student-loan-calculator.html" />

        <section className="seo-guide" aria-labelledby="sl-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">STUDENT LOAN PLANNING GUIDE</p>
            <h2 id="sl-guide-heading">Managing student debt and reducing total interest</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Paying interest while in school prevents capitalization</h3>
            <p>
              On unsubsidized federal and private loans, interest accrues from the day funds are
              disbursed. Paying even a small amount of interest while enrolled keeps your starting
              repayment balance from growing. If you are still planning college funding, compare
              savings targets in our{" "}
              <Link href="/college-cost-calculator.html">College Cost Calculator</Link> or evaluate
              other borrowing options with the{" "}
              <Link href="/personal-loan-calculator.html">Personal Loan Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How much does an extra $50 or $100 per month save?</summary>
                <p>
                  Because extra payments reduce principal immediately, you avoid paying interest on
                  that principal for the rest of the loan term. On a $35,000 loan at 5.5% APR,
                  paying $50 extra per month saves over $1,600 in interest and shaves roughly 1.5
                  years off a 10-year schedule.
                </p>
              </details>
              <details>
                <summary>What is interest capitalization?</summary>
                <p>
                  Capitalization happens when unpaid interest that accrued during school, grace, or
                  deferment is added to your principal balance. Future interest is then calculated on
                  that higher combined balance.
                </p>
              </details>
              <details>
                <summary>Is there a prepayment penalty on student loans?</summary>
                <p>
                  Federal and private student loans in the United States do not charge prepayment
                  penalties, so you can pay extra principal at any time without fees.
                </p>
              </details>
              <details>
                <summary>Should I refinance or pay extra on my current loan?</summary>
                <p>
                  Refinancing can lower your APR if you have strong credit, but refinancing federal
                  loans into private loans forfeits federal protections such as income-driven
                  repayment and forbearance.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              $
            </span>
            <div>
              <strong>Financial Calculators</strong>
              <p>Explore College Cost, Loan, Debt Payoff, and Budget calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your student loan figures are calculated locally in
          this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
