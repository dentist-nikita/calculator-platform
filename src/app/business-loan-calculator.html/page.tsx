import type { Metadata } from "next";
import Link from "next/link";
import { BusinessLoanCalculator } from "@/components/business-loan-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Business Loan Calculator" },
  description:
    "Calculate business loan payments across monthly, biweekly, or weekly schedules, measure origination and documentation fees, and find your true effective APR.",
  alternates: { canonical: "/business-loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Business Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Commercial and SBA business loan calculator modeling compounding frequency, payback schedules, upfront fees, net proceeds, and effective APR.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BusinessLoanCalculatorPage() {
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
        <span aria-current="page">Business Loan Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Business Loan Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="business-loan-calculator.html"
        mobileRailAtContentBreak>
        <BusinessLoanCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How business loan payments and effective APR are calculated</h2>
            <p>
              Commercial loans often quote a nominal interest rate alongside origination and
              documentation fees that reduce your net cash proceeds. Computing the effective APR
              reveals the true annualized cost of borrowing.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Compounding &amp; Payback Conversion</h3>
                  <p>
                    The nominal rate converts to an Effective Annual Rate{" "}
                    <code>EAR = (1 + r/c)^c − 1</code>, then to the exact periodic rate{" "}
                    <code>(1 + EAR)^(1/p) − 1</code> for your chosen payment schedule.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Upfront Fees &amp; Net Proceeds</h3>
                  <p>
                    Origination, documentation, and packaging fees are subtracted from the gross
                    loan amount to show your actual <strong>Net Proceeds</strong> available at
                    closing.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>True Effective APR</h3>
                  <p>
                    We solve for the internal rate of return that equates your net proceeds to the
                    stream of scheduled loan payments, giving an apples-to-apples APR across lenders.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$100,000 · 8.5% · 5 yr · $2,500 fees</h2>
              <div className="example-equation">
                <span>$100,000 − $2,500 fees = $97,500 net</span>
                <strong>= $2,051.65 / mo (9.63% APR)</strong>
              </div>
              <p>
                Although the stated note rate is 8.50%, deducting a 2% origination fee ($2,000) and
                $500 documentation fee raises the true effective APR to 9.63%.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes fixed interest rate and level periodic payments.</li>
                <li>Upfront fees are treated as deducted from loan proceeds at closing.</li>
                <li>SBA guaranty fees or prepayment penalties are not modeled separately.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="business-loan-calculator.html" />

        <section className="seo-guide" aria-labelledby="bl-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">COMMERCIAL BORROWING GUIDE</p>
            <h2 id="bl-guide-heading">Comparing business term loans, equipment leases, and taxes</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Evaluate total cost of capital before signing</h3>
            <p>
              When financing machinery or vehicles, compare a term loan against leasing in our{" "}
              <Link href="/lease-calculator.html">Lease Calculator</Link>, and model asset
              write-offs in the{" "}
              <Link href="/depreciation-calculator.html">Depreciation Calculator</Link>. For smaller
              unsecured financing, check the{" "}
              <Link href="/personal-loan-calculator.html">Personal Loan Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is the effective APR higher than the stated interest rate?</summary>
                <p>
                  Because you pay interest on the full $100,000 principal while receiving less than
                  $100,000 in net cash after origination and documentation fees are deducted.
                </p>
              </details>
              <details>
                <summary>Does biweekly payment frequency save interest?</summary>
                <p>
                  Paying more frequently (26 or 52 times per year) reduces the average principal
                  balance faster, slightly lowering total interest compared to monthly payments.
                </p>
              </details>
              <details>
                <summary>What is a typical SBA or commercial origination fee?</summary>
                <p>
                  Commercial term loans commonly charge 1% to 5% in origination or packaging fees,
                  plus $250–$1,000 in documentation and closing costs.
                </p>
              </details>
              <details>
                <summary>Can I model a 0% equipment financing offer?</summary>
                <p>
                  Yes—enter <code>0</code> for the interest rate. The calculator will divide
                  principal evenly across payments and still reflect any upfront fees in the
                  effective APR.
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
              <p>Compare Depreciation, Lease, Personal Loan, and VAT calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Business loan calculations happen locally in your
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
