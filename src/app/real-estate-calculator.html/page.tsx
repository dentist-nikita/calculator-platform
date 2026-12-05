import type { Metadata } from "next";
import Link from "next/link";
import { RealEstateCalculator } from "@/components/real-estate-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Real Estate Calculator" },
  description:
    "Calculate total monthly home ownership costs (PITI, HOA, and maintenance), loan amount, and cash needed at closing for a US real estate purchase.",
  alternates: { canonical: "/real-estate-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Real Estate Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US real estate purchase and ownership cost calculator estimating monthly PITI, HOA, maintenance reserve, and closing cash required.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RealEstateCalculatorPage() {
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
        <span aria-current="page">Real Estate Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Real Estate Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="real-estate-calculator.html"
        mobileRailAtContentBreak>
        <RealEstateCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How total real estate ownership costs are calculated</h2>
            <p>
              Buying real estate involves both upfront cash to close (down payment plus buyer closing
              costs) and ongoing monthly ownership expenses beyond the mortgage principal and interest.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Principal &amp; Interest (P&amp;I)</h3>
                  <p>
                    Loan amount <em>L = HomePrice × (1 − DownPayment%)</em> is amortized over{" "}
                    <em>n = Years × 12</em> months at monthly rate <em>r = APR ÷ 12</em>:
                  </p>
                  <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>PITI, HOA &amp; Maintenance Reserve</h3>
                  <p>
                    Monthly PITI adds property taxes and homeowners insurance to P&amp;I, while HOA
                    dues and an annual maintenance reserve (commonly 1% of home value per year) capture
                    true carrying cost.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Cash Needed at Closing</h3>
                  <p>
                    Total cash required at settlement equals your down payment plus estimated closing
                    costs (lender origination, title insurance, appraisal, and escrow prepaids).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$450,000 home · 20% down</h2>
              <div className="example-equation">
                <span>$360,000 loan · 6.5% · 30 yr</span>
                <span>1.2% tax · $1,800/yr ins · 1% maint</span>
                <strong>= $3,250.44 / mo</strong>
              </div>
              <p>
                Monthly P&amp;I is $2,275.44, taxes and insurance add $600/mo, and a 1% maintenance
                reserve adds $375/mo. Total cash needed at closing (20% down + 3% closing) is $103,500.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Private mortgage insurance (PMI) is not added automatically when down payment is below 20%.</li>
                <li>Assumes a fixed-rate fully amortizing mortgage for 1 to 50 years.</li>
                <li>Property tax rates and closing costs vary significantly by county and state.</li>
                <li>Calculations run locally in your browser; no personal data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="real-estate-calculator.html" />

        <section className="seo-guide" aria-labelledby="real-estate-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">BUYER&apos;S GUIDE</p>
            <h2 id="real-estate-guide-heading">Planning a home purchase, closing costs, and specialized tools</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing PITI vs. true ownership cost</h3>
            <p>
              Lenders qualify borrowers primarily on <strong>PITI</strong> (Principal, Interest, Taxes,
              and Insurance) plus HOA dues. However, homeowners also pay for routine upkeep, roof and
              HVAC replacement, and repairs—commonly budgeted at 1% of the home&apos;s value per year.
              Separating PITI from maintenance helps you compare owning against renting using our{" "}
              <Link href="/rent-calculator.html">Rent Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Specialized real estate calculators</h3>
            <p>
              For deeper analysis on specific parts of a real estate transaction, use our{" "}
              <Link href="/down-payment-calculator.html">Down Payment Calculator</Link> to size your
              upfront cash, the{" "}
              <Link href="/rental-property-calculator.html">Rental Property Calculator</Link> to model
              cap rate and IRR on investment properties, or the{" "}
              <Link href="/mortgage-payoff-calculator.html">Mortgage Payoff Calculator</Link> to test
              extra principal payments.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What does PITI stand for in real estate?</summary>
                <p>
                  PITI stands for Principal, Interest, Taxes, and Insurance—the four core components of
                  a typical monthly mortgage housing payment.
                </p>
              </details>
              <details>
                <summary>How much are typical buyer closing costs?</summary>
                <p>
                  Buyer closing costs typically range from 2% to 5% of the purchase price, covering
                  lender origination fees, appraisal, title search and insurance, recording fees, and
                  prepaid property taxes and homeowners insurance.
                </p>
              </details>
              <details>
                <summary>Why include a 1% annual maintenance reserve?</summary>
                <p>
                  Even in a newly purchased home, major systems like roofs, water heaters, and HVAC
                  units age every year. Setting aside roughly 1% of the property value annually smooths
                  out irregular repair bills.
                </p>
              </details>
              <details>
                <summary>Does this calculator include PMI for down payments under 20%?</summary>
                <p>
                  No. Conventional loans with less than 20% down usually require Private Mortgage
                  Insurance (roughly 0.3%–1.5% of the loan amount annually), which would increase the
                  monthly payment until you reach 20% equity.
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
              <p>Browse mortgage, rental property, home equity, and down payment calculators.</p>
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
