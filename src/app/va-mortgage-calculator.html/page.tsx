import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { VaMortgageCalculator } from "@/components/va-mortgage-calculator";

export const metadata: Metadata = {
  title: { absolute: "VA Mortgage Calculator" },
  description:
    "Estimate your monthly VA home loan payment including 0%+ down payment options, VA funding fee table, property taxes, homeowners insurance, and amortization schedule.",
  alternates: { canonical: "/va-mortgage-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "VA Mortgage Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "VA mortgage calculator with 0% down payment support, VA funding fee rates for first-time and subsequent use, disability exemption, and monthly escrow breakdown.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function VaMortgageCalculatorPage() {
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
        <span aria-current="page">VA Mortgage Calculator</span>
      </nav>

      <h1 className="calculator-page__title">VA Mortgage Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="va-mortgage-calculator.html"
        mobileRailAtContentBreak>
        <VaMortgageCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How VA mortgage payments and funding fees are calculated</h2>
            <p>
              VA-backed home loans allow eligible service members, veterans, and surviving spouses
              to purchase a primary residence with as little as 0% down and no monthly private
              mortgage insurance (PMI). Instead of PMI, most non-exempt borrowers pay a one-time{" "}
              <strong>VA Funding Fee</strong> that can be financed into the loan.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Base Loan &amp; VA Funding Fee</h3>
                  <p>
                    Your base loan equals <code>Home Price − Down Payment</code>. For purchase loans,
                    the VA funding fee is <code>2.15%</code> (first-time use) or <code>3.30%</code>{" "}
                    (subsequent use) with under 5% down, dropping to <code>1.50%</code> at 5%–9.99%
                    down and <code>1.25%</code> at 10%+ down. Exempt borrowers pay <code>0%</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Total Financed Principal</h3>
                  <p>
                    If you finance the funding fee,{" "}
                    <code>Total Loan = Base Loan + Funding Fee</code>. Paying the fee upfront keeps
                    the loan principal equal to the base loan and lowers your monthly payment.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Monthly P&amp;I and Escrow</h3>
                  <p>
                    Monthly principal and interest use standard fixed-rate amortization{" "}
                    <code>M = L·r(1+r)^n ÷ ((1+r)^n − 1)</code>, then add monthly property taxes,
                    homeowners insurance, HOA dues, and other housing costs.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$500,000 home · 0% down · 6.5% APR</h2>
              <div className="example-equation">
                <span>$500,000 base + 2.15% fee ($10,750)</span>
                <span>30 yr @ 6.5% + $700/mo escrow</span>
                <strong>= $3,928.29 / mo</strong>
              </div>
              <p>
                A first-time, non-exempt VA borrower financing the $10,750 funding fee carries a
                $510,750 total loan. Monthly principal and interest is $3,228.29, plus $500/mo in
                property taxes (1.2%) and $200/mo in homeowners insurance ($2,400/yr).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses VA purchase/construction funding fee tiers effective April 7, 2023.</li>
                <li>Assumes a fixed-rate mortgage with monthly compounding (1–50 year terms).</li>
                <li>Excludes lender origination fees, title charges, and VA appraisal fees.</li>
                <li>Verify your Certificate of Eligibility (COE) and exemption status at VA.gov.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="va-mortgage-calculator.html" />

        <section className="seo-guide" aria-labelledby="va-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">VA LOAN GUIDE</p>
            <h2 id="va-guide-heading">Understanding VA funding fees, exemptions, and down payments</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How down payment tiers lower your VA funding fee</h3>
            <p>
              Even though VA loans require 0% down, putting <strong>5%</strong> or{" "}
              <strong>10%</strong> down immediately reduces the funding fee rate to{" "}
              <strong>1.50%</strong> or <strong>1.25%</strong>—and eliminates the higher{" "}
              <strong>3.30%</strong> fee on subsequent VA loan uses. Compare both{" "}
              <strong>Financed into Loan</strong> and <strong>Paid Upfront at Closing</strong> to
              see how each choice affects your monthly cash flow and total interest.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing VA loans with conventional and FHA options</h3>
            <p>
              Because VA mortgages never charge monthly PMI, they often beat conventional and FHA
              loans for borrowers putting less than 20% down. You can compare your VA estimate
              against standard terms in our{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>, check qualifying
              ratios with the{" "}
              <Link href="/debt-ratio-calculator.html">Debt-to-Income Ratio Calculator</Link>, or
              estimate your budget in the{" "}
              <Link href="/house-affordability-calculator.html">House Affordability Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Who is exempt from paying the VA funding fee?</summary>
                <p>
                  Veterans receiving VA compensation for a service-connected disability, veterans
                  eligible for disability compensation who receive retirement or active-duty pay
                  instead, surviving spouses of veterans who died in service or from a
                  service-connected disability, and active-duty Purple Heart recipients are exempt.
                </p>
              </details>
              <details>
                <summary>What is the difference between first-time and subsequent VA loan use?</summary>
                <p>
                  If you put less than 5% down, the funding fee is <strong>2.15%</strong> for your
                  first VA purchase loan and <strong>3.30%</strong> for subsequent uses. If you put
                  5% or more down, first-time and subsequent rates are identical (1.50% at 5%–9.99%
                  down, 1.25% at 10%+ down).
                </p>
              </details>
              <details>
                <summary>Should I finance the VA funding fee or pay it at closing?</summary>
                <p>
                  Financing the fee preserves cash at closing and spreads the cost over your loan
                  term, though you pay interest on it. Paying upfront lowers your loan balance and
                  lifetime interest if you have extra cash available.
                </p>
              </details>
              <details>
                <summary>Do VA loans require monthly mortgage insurance (PMI)?</summary>
                <p>
                  No. VA loans do not require monthly PMI or annual MIP regardless of your down
                  payment size, which can save hundreds of dollars per month compared with FHA or
                  low-down-payment conventional loans.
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
              <p>Explore mortgage, refinance, amortization, house affordability, and DTI tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your VA loan inputs are calculated in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
