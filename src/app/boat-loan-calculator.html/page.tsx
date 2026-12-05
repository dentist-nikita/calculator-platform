import type { Metadata } from "next";
import Link from "next/link";
import { BoatLoanCalculator } from "@/components/boat-loan-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Boat Loan Calculator" },
  description:
    "Calculate monthly boat loan payments or solve for your affordable boat price with down payment, trade-in credit, sales tax, registration fees, and amortization.",
  alternates: { canonical: "/boat-loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Boat Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Marine financing calculator for monthly boat payments, affordable boat price, sales tax, upfront cash due, and annual amortization.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BoatLoanCalculatorPage() {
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
        <span aria-current="page">Boat Loan Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Boat Loan Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="boat-loan-calculator.html"
        mobileRailAtContentBreak>
        <BoatLoanCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How boat loan payments, taxes, and upfront cash work</h2>
            <p>
              Marine loans typically feature longer terms (10 to 20 years) than auto loans, which
              keeps monthly payments lower while increasing total interest paid. This tool models
              both payment sizing and target-payment affordability.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Net Financed Principal</h3>
                  <p>
                    <code>Loan Amount = Boat Price − Down Payment − Trade-In</code> (plus sales tax
                    and title fees if rolled into the loan).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Sales Tax &amp; Trade-In Credit</h3>
                  <p>
                    In most states, sales tax applies to the net price after trade-in:{" "}
                    <code>max(0, Price − Trade-In) × Tax Rate</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fixed Monthly Amortization</h3>
                  <p>
                    Monthly P&amp;I is computed over <code>n</code> months at{" "}
                    <code>r = APR ÷ 1200</code>, with a full annual balance schedule below.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$35,000 boat · $7,000 down · 7% · 10 yr</h2>
              <div className="example-equation">
                <span>$28,000 financed · $2,450 tax + $2,000 fees</span>
                <strong>= $325.10 / mo ($11,450 upfront)</strong>
              </div>
              <p>
                With 20% down ($7,000) and $4,450 in tax and fees paid at closing, the $28,000 loan
                costs $325.10/mo over 10 years with $11,012.46 in total interest.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes fixed interest rate and level monthly payments.</li>
                <li>Does not include ongoing slip/mooring, insurance, winterization, or maintenance.</li>
                <li>Check state marine tax caps (some states cap boat sales tax).</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="boat-loan-calculator.html" />

        <section className="seo-guide" aria-labelledby="boat-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MARINE FINANCING GUIDE</p>
            <h2 id="boat-guide-heading">Planning total boat ownership costs</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Factor in ongoing ownership beyond the loan payment</h3>
            <p>
              Marine lenders typically look for 10%–20% down and strong debt-to-income ratios. Fit
              your monthly boat payment alongside slip fees and insurance in our{" "}
              <Link href="/budget-calculator.html">Budget Calculator</Link>, or compare unsecured
              financing with the{" "}
              <Link href="/personal-loan-calculator.html">Personal Loan Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How long can you finance a boat?</summary>
                <p>
                  Depending on loan size and boat age, marine lenders commonly offer 10- to 15-year
                  terms for $25,000–$100,000 boats and up to 20 years for larger vessels.
                </p>
              </details>
              <details>
                <summary>Should I roll sales tax and title fees into the loan?</summary>
                <p>
                  Paying tax and registration upfront reduces your financed principal and saves
                  interest, while rolling them in lowers cash needed at closing.
                </p>
              </details>
              <details>
                <summary>How much down payment do marine lenders require?</summary>
                <p>
                  Most marine lenders require 10% to 20% down, though some credit unions offer lower
                  down payments for well-qualified buyers on newer boats.
                </p>
              </details>
              <details>
                <summary>How does the Target Payment mode work?</summary>
                <p>
                  Enter the monthly payment you are comfortable with, and the calculator solves
                  backward for the maximum boat price you can afford given your rate, term, and down
                  payment.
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
              <p>Compare Auto Loan, Personal Loan, Lease, and Budget calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Boat loan calculations run locally in your browser and
          are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
