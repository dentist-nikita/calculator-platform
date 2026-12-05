import type { Metadata } from "next";
import Link from "next/link";
import { AutoLeaseCalculator } from "@/components/auto-lease-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Auto Lease Calculator" },
  description:
    "Calculate your monthly auto lease payment, depreciation fee, finance charge (money factor or APR), sales tax, total lease cost, or maximum vehicle price from a target monthly payment.",
  alternates: { canonical: "/auto-lease-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Auto Lease Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US auto lease calculator computing monthly depreciation, rent charge from money factor or APR, sales tax, and total lease cost.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AutoLeaseCalculatorPage() {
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
        <span aria-current="page">Auto Lease Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Auto Lease Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="auto-lease-calculator.html"
        mobileRailAtContentBreak>
        <AutoLeaseCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How monthly auto lease payments are calculated</h2>
            <p>
              Unlike a car loan, an auto lease charges you only for the vehicle&apos;s{" "}
              <strong>depreciation</strong> during the lease term plus a{" "}
              <strong>finance (rent) charge</strong> and applicable sales tax.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Monthly Depreciation Fee</h3>
                  <p>
                    Subtract down payment and trade-in from the auto price to get the Adjusted Cap
                    Cost, then divide the value lost over the lease term <em>n</em>:
                  </p>
                  <code>Depreciation = (Adjusted Cap Cost − Residual Value) ÷ n</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Monthly Finance (Rent) Charge</h3>
                  <p>
                    Multiply the sum of Adjusted Cap Cost and Residual Value by the Money Factor (
                    <code>MF = APR ÷ 2400</code>):
                  </p>
                  <code>Finance Charge = (Adjusted Cap Cost + Residual Value) × MF</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Sales Tax &amp; Total Monthly Payment</h3>
                  <p>
                    In most US states, sales tax applies to the base monthly payment:
                  </p>
                  <code>Total Monthly = (Depreciation + Finance Charge) × (1 + Tax Rate)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$50,000 car · $24,000 residual · 36 mos</h2>
              <div className="example-equation">
                <span>$10,000 down · MF 0.00208 (4.99% APR)</span>
                <span>Dep: $444.44 + Fin: $133.12 = $577.56</span>
                <strong>+ 7% tax ($40.43) = $617.99 / mo</strong>
              </div>
              <p>
                Total lease payments equal $22,247.79, plus $10,000 down for a total 36-month
                out-of-pocket lease cost of $32,247.79.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models sales tax on monthly lease payments; some states tax total lease payments or full vehicle price upfront.</li>
                <li>Excludes acquisition fees, disposition fees, title/registration, and excess wear/mileage charges.</li>
                <li>Money factor conversion uses the standard industry identity <code>APR = MF × 2400</code>.</li>
                <li>Planning estimate only, not a dealer lease contract.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="auto-lease-calculator.html" />

        <section className="seo-guide" aria-labelledby="lease-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">AUTO LEASING GUIDE</p>
            <h2 id="lease-guide-heading">Understanding money factor, residual value, and leasing vs. buying</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How to check if a lease deal is competitive</h3>
            <p>
              Always negotiate the vehicle&apos;s selling price (capitalized cost) first, then verify
              the money factor by multiplying it by <code>2,400</code> to compare it with standard
              auto loan APRs. To compare leasing against financing a purchase, try our{" "}
              <Link href="/auto-loan-calculator.html">Auto Loan Calculator</Link> or{" "}
              <Link href="/cash-back-or-low-interest-calculator.html">
                Cash Back or Low Interest Calculator
              </Link>
              .
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a money factor in an auto lease?</summary>
                <p>
                  The money factor is the financing rate used in lease contracts. Multiply the money
                  factor by 2,400 to convert it into an approximate annual percentage rate (APR).
                </p>
              </details>
              <details>
                <summary>Should I put a large down payment on a lease?</summary>
                <p>
                  Most consumer advocates advise against large lease down payments because if the
                  vehicle is totaled or stolen early in the lease, upfront cap cost reductions are
                  generally not recovered from insurance.
                </p>
              </details>
              <details>
                <summary>How does residual value affect my monthly payment?</summary>
                <p>
                  A higher residual value means the vehicle retains more of its value over the lease
                  term, which reduces depreciation and lowers your monthly payment.
                </p>
              </details>
              <details>
                <summary>Are my lease numbers saved or shared?</summary>
                <p>
                  No. All calculations run locally in your browser and are never transmitted to any
                  server.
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
              <p>Browse auto loan, cash back vs. low interest, and loan calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your auto lease inputs are calculated in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
