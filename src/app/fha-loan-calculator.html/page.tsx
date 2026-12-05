import type { Metadata } from "next";
import Link from "next/link";
import { FhaLoanCalculator } from "@/components/fha-loan-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "FHA Loan Calculator" },
  description:
    "Calculate your monthly FHA mortgage payment including 3.5%+ down payment, 1.75% Upfront MIP (financed or paid at closing), annual MIP, property tax, insurance, HOA, and full amortization schedule.",
  alternates: { canonical: "/fha-loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "FHA Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US FHA mortgage calculator with 3.5%+ down payment, 1.75% UFMIP financed option, HUD annual MIP, escrow costs, and amortization schedule.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function FhaLoanCalculatorPage() {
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
        <span aria-current="page">FHA Loan Calculator</span>
      </nav>

      <h1 className="calculator-page__title">FHA Loan Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="fha-loan-calculator.html"
        mobileRailAtContentBreak>
        <FhaLoanCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>FHA loan &amp; mortgage insurance formula</h2>
            <p>
              FHA-insured mortgages allow down payments as low as 3.5% in exchange for two forms
              of Mortgage Insurance Premium (MIP): a one-time Upfront MIP (UFMIP) and an ongoing
              Annual MIP billed monthly.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Base Loan &amp; Upfront MIP (1.75%)</h3>
                  <p>
                    Subtract your down payment from the home price to get the base loan. Most
                    borrowers finance the 1.75% UFMIP into the starting loan balance:
                  </p>
                  <code>Total Loan = Base Loan + (Base Loan × 1.75%)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Monthly Principal &amp; Interest (P&amp;I)</h3>
                  <p>
                    Amortize the Total Loan over <em>n = years × 12</em> months at monthly rate{" "}
                    <em>r = APR ÷ 12</em>:
                  </p>
                  <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Annual MIP &amp; Escrow</h3>
                  <p>
                    Monthly MIP equals <code>(Base Loan × Annual MIP %) ÷ 12</code>. Under HUD
                    Mortgagee Letter 2023-05, putting 10% or more down (LTV ≤ 90%) ends annual MIP
                    after 11 years; putting less than 10% down carries MIP for the full loan term.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$400,000 home · 3.5% down · 6.5% APR</h2>
              <div className="example-equation">
                <span>$386,000 base + $6,755 UFMIP</span>
                <span>$392,755 financed · 0.55% MIP</span>
                <strong>= $3,209.40 / mo total</strong>
              </div>
              <p>
                Monthly P&amp;I is $2,482.48, annual MIP adds $176.92/mo, and 1.2% property tax
                plus $1,800/yr insurance add $550.00/mo.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Follows HUD Mortgagee Letter 2023-05 MIP structure (1.75% UFMIP; 0.50%–0.55% standard annual MIP).</li>
                <li>Requires a minimum 3.5% down payment (standard FHA 580+ credit score tier).</li>
                <li>FHA county loan limits and closing costs (origination, title, appraisal) are not enforced automatically.</li>
                <li>Planning estimate only, not a lender Loan Estimate or financial advice.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="fha-loan-calculator.html" />

        <section className="seo-guide" aria-labelledby="fha-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FHA BORROWING GUIDE</p>
            <h2 id="fha-guide-heading">FHA MIP rules and comparing conventional loans</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When does FHA annual MIP drop off?</h3>
            <p>
              Unlike conventional PMI—which automatically cancels at 78%–80% LTV—FHA annual MIP
              depends on your starting down payment. With <strong>10% or more down</strong> (LTV ≤
              90%), annual MIP terminates after <strong>11 years</strong>. With{" "}
              <strong>less than 10% down</strong> (including the 3.5% minimum), annual MIP lasts
              for the <strong>entire loan term</strong> unless you refinance into a conventional
              mortgage.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing FHA vs. conventional mortgages</h3>
            <p>
              If you have strong credit and at least 5%–20% down, compare your total monthly cost
              against a conventional loan using our{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>, or check how much
              home fits your income with our{" "}
              <Link href="/house-affordability-calculator.html">House Affordability Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is my financed FHA loan higher than Home Price minus Down Payment?</summary>
                <p>
                  Because FHA charges a 1.75% Upfront Mortgage Insurance Premium (UFMIP) on the base
                  loan amount. Most borrowers finance this fee into the loan balance rather than
                  paying it in cash at closing.
                </p>
              </details>
              <details>
                <summary>What is the minimum down payment for an FHA loan?</summary>
                <p>
                  The standard FHA minimum down payment is 3.5% of the purchase price for borrowers
                  with a qualifying credit score of 580 or higher.
                </p>
              </details>
              <details>
                <summary>Does annual MIP decrease as I pay down my principal?</summary>
                <p>
                  This calculator models monthly MIP on the base loan amount for consistent
                  month-to-month budgeting; actual HUD annual MIP is recalculated yearly on the
                  average outstanding balance.
                </p>
              </details>
              <details>
                <summary>Are my home price and loan numbers stored anywhere?</summary>
                <p>
                  No. All FHA calculations run locally in your browser and are never transmitted to
                  any server.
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
              <p>Browse FHA, conventional mortgage, refinance, affordability, and loan calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your FHA loan inputs are calculated in this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
