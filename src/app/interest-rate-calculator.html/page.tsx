import type { Metadata } from "next";
import Link from "next/link";
import { InterestRateCalculator } from "@/components/interest-rate-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Interest Rate Calculator" },
  description:
    "Solve the implied annual interest rate (APR), effective annual yield (APY), and total interest cost from a loan amount, term, and fixed monthly payment.",
  alternates: { canonical: "/interest-rate-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Interest Rate Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Solve the implied APR and total interest cost of an amortized loan given principal, term, and monthly payment.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function InterestRateCalculatorPage() {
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
        <span aria-current="page">Interest Rate Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Interest Rate Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="interest-rate-calculator.html"
        mobileRailAtContentBreak>
        <InterestRateCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Solving for the implied loan interest rate</h2>
            <p>
              Because the standard fixed-rate loan payment equation cannot be rearranged into a
              closed-form algebraic formula for the interest rate, this calculator uses high-precision
              numerical root-finding to solve for the exact monthly rate <em>r</em>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Amortized Loan Equation</h3>
                  <p>
                    For loan principal <em>P</em>, monthly payment <em>M</em>, and total months{" "}
                    <em>N</em>:
                  </p>
                  <code>P = M × [1 − (1 + r)^−N] ÷ r</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Nominal APR &amp; Effective APY</h3>
                  <p>Once the monthly rate <em>r</em> is found:</p>
                  <code>APR = 12 × r · APY = (1 + r)^12 − 1</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Total Interest Paid</h3>
                  <p>Over the full term, total interest equals total payments minus principal:</p>
                  <code>Total Interest = (M × N) − P</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$32,000 loan · $960/mo · 3 years</h2>
              <div className="example-equation">
                <span>P = $32,000 · N = 36 mo</span>
                <span>M = $960.00/mo</span>
                <strong>APR = 5.069% (Total interest $2,560.00)</strong>
              </div>
              <p>
                Paying $960 per month for 36 months totals $34,560.00, which is $2,560.00 above the
                $32,000 principal—corresponding to a 5.069% nominal APR.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes a fixed monthly payment with monthly compounding and no fees.</li>
                <li>Total payments (M × N) must be at least equal to the loan principal P.</li>
                <li>If upfront origination fees apply, use the APR Calculator for fee-adjusted APR.</li>
                <li>Calculations run locally in your browser; no inputs are transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="interest-rate-calculator.html" />

        <section className="seo-guide" aria-labelledby="ir-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DOMAIN GUIDE &amp; FAQ</p>
            <h2 id="ir-guide-heading">Checking dealer and lender payment quotes</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why reverse-solve the interest rate?</h3>
            <p>
              Auto dealers and retail financing offers often quote a monthly payment and term
              without highlighting the underlying interest rate. Plugging the loan amount, term, and
              quoted monthly payment into this calculator immediately reveals the true nominal APR.
            </p>
            <p>
              If your loan includes origination fees or discount points, compare results with our{" "}
              <Link href="/apr-calculator.html">APR Calculator</Link>. To build a full payment
              schedule, use the{" "}
              <Link href="/amortization-calculator.html">Amortization Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why does the calculator say total payments are less than the loan amount?</summary>
                <p>
                  If monthly payment × total months is smaller than the principal, you would not even
                  repay the borrowed amount, so no non-negative interest rate exists.
                </p>
              </details>
              <details>
                <summary>What is the difference between the APR and APY shown?</summary>
                <p>
                  APR (12 × monthly rate) is the quoted nominal annual rate used on loan disclosures.
                  APY ((1 + monthly rate)^12 − 1) reflects monthly compounding over a full year.
                </p>
              </details>
              <details>
                <summary>Does this include sales tax, title, or origination fees?</summary>
                <p>
                  Only if those costs are rolled into the Loan Amount you enter. Upfront fees paid
                  at closing are not subtracted unless you use the APR Calculator.
                </p>
              </details>
              <details>
                <summary>Can I enter a 0% interest loan?</summary>
                <p>
                  Yes. If monthly payment × months equals the loan amount, the calculator reports an
                  exact 0.000% APR and $0.00 total interest.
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
              <p>Browse TVM, APR, amortization, and loan calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
