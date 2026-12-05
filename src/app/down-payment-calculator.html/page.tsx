import type { Metadata } from "next";
import Link from "next/link";
import { DownPaymentCalculator } from "@/components/down-payment-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Down Payment Calculator" },
  description:
    "Calculate your affordable home price from upfront cash, total cash needed including closing costs, or your exact down payment percentage and estimated monthly mortgage P&I.",
  alternates: { canonical: "/down-payment-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Down Payment Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Three-mode US down payment calculator solving for affordable home price, upfront cash required with closing costs, or down payment percentage.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DownPaymentCalculatorPage() {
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
        <span aria-current="page">Down Payment Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Down Payment Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="down-payment-calculator.html"
        mobileRailAtContentBreak>
        <DownPaymentCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Three ways to plan your home down payment</h2>
            <p>
              Buying a home requires upfront cash for both your <strong>down payment</strong> and
              buyer <strong>closing costs</strong> (typically 2%–5% of the purchase price).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Solve from Upfront Cash</h3>
                  <p>
                    Divide your available cash by the sum of your target down payment % and closing
                    cost %:
                  </p>
                  <code>Home Price = Upfront Cash ÷ (Down Payment % + Closing Cost %)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Solve from Home Price</h3>
                  <p>
                    Add the down payment dollar amount and estimated closing costs to find total
                    cash needed at closing:
                  </p>
                  <code>Cash Needed = (Home Price × Down Payment %) + Closing Costs</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Find Down Payment %</h3>
                  <p>
                    Subtract closing costs from your available cash, then divide by the home price:
                  </p>
                  <code>Down Payment % = (Upfront Cash − Closing Costs) ÷ Home Price</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$100,000 cash · 20% down · 3% closing</h2>
              <div className="example-equation">
                <span>$100,000 ÷ (0.20 + 0.03)</span>
                <span>= $434,783 home price</span>
                <strong>$86,957 down + $13,043 closing</strong>
              </div>
              <p>
                With a $347,826 loan at 7.125% over 30 years, estimated monthly principal and
                interest is $2,343.37/mo with no PMI required.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Monthly P&amp;I estimate excludes property taxes, homeowners insurance, HOA dues, and PMI.</li>
                <li>Conventional loans below 20% down typically require Private Mortgage Insurance (PMI).</li>
                <li>FHA loans allow as little as 3.5% down; VA and USDA loans may allow 0% down for eligible buyers.</li>
                <li>Planning estimate only, not a formal lender pre-approval.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="down-payment-calculator.html" />

        <section className="seo-guide" aria-labelledby="dp-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HOME BUYING GUIDE</p>
            <h2 id="dp-guide-heading">Down payment tiers, PMI, and closing costs</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Do you always need 20% down?</h3>
            <p>
              No. While putting 20% down eliminates Private Mortgage Insurance (PMI) on conventional
              loans and lowers your monthly payment, many buyers put down 3%–10% on conventional
              loans or 3.5% on an FHA mortgage. To model FHA mortgage insurance, try our{" "}
              <Link href="/fha-loan-calculator.html">FHA Loan Calculator</Link> or check your
              income-based budget with our{" "}
              <Link href="/house-affordability-calculator.html">House Affordability Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What do buyer closing costs include?</summary>
                <p>
                  Closing costs typically range from 2% to 5% of the purchase price and cover
                  lender origination fees, appraisal, title insurance, escrow reserves, and prepaid
                  property taxes and homeowners insurance.
                </p>
              </details>
              <details>
                <summary>How does down payment size affect my monthly payment?</summary>
                <p>
                  A larger down payment reduces your starting loan principal, lowers monthly P&amp;I,
                  and can eliminate monthly PMI once you reach at least 20% down (80% LTV).
                </p>
              </details>
              <details>
                <summary>Should I spend all my savings on the down payment?</summary>
                <p>
                  Most financial planners recommend keeping 3 to 6 months of living expenses in an
                  emergency reserve after paying your down payment and closing costs.
                </p>
              </details>
              <details>
                <summary>Are my cash and home price numbers stored?</summary>
                <p>
                  No. All calculations run strictly in your browser and are never sent to any server.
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
              <p>Explore mortgage, FHA, VA, affordability, and closing-cost calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your down payment inputs are calculated locally in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
