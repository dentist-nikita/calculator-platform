import type { Metadata } from "next";
import Link from "next/link";
import { LeaseCalculator } from "@/components/lease-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Lease Calculator" },
  description:
    "Calculate monthly lease payments from asset value, residual value, and APR, or solve for the implied lease APR and money factor from a quoted monthly payment.",
  alternates: { canonical: "/lease-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Lease Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "General equipment and asset lease calculator solving for monthly payment or implied APR and money factor.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function LeaseCalculatorPage() {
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
        <span aria-current="page">Lease Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Lease Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="lease-calculator.html"
        mobileRailAtContentBreak>
        <LeaseCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How lease payments, residual value, and implied APR work</h2>
            <p>
              A lease finances the depreciation of an asset over the lease term plus the time value
              of tying up the lessor&apos;s capital. Use the two modes above to calculate a monthly
              payment or uncover the implied APR hidden inside a quoted lease offer.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Present-Value Lease Formula</h3>
                  <p>
                    <code>PMT = (Asset − Residual × (1 + r)^−n) × r ÷ (1 − (1 + r)^−n)</code>,
                    where <code>r = APR ÷ 1200</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Depreciation vs. Finance Charge</h3>
                  <p>
                    Total depreciation is <code>Asset Value − Residual Value</code>. Everything
                    paid above total depreciation represents the total lease finance charge.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Money Factor Conversion</h3>
                  <p>
                    <code>Money Factor ≈ APR ÷ 2400</code>. Solving for the implied APR lets you
                    compare a lease quote directly against a loan rate.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$20,000 asset · $8,000 residual · 36 mo · 6%</h2>
              <div className="example-equation">
                <span>($20,000 − $8,000 × 1.005^−36) × 0.005 ÷ (1 − 1.005^−36)</span>
                <strong>= $405.06 / mo ($2,582.28 interest)</strong>
              </div>
              <p>
                Over 36 months, total payments equal $14,582.28: $12,000 covers asset depreciation
                and $2,582.28 is the finance charge.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models base monthly lease payments before sales tax, acquisition, or disposition fees.</li>
                <li>Assumes residual value does not exceed the initial asset value.</li>
                <li>For vehicle-specific dealer fees and tax, compare with the Auto Lease Calculator.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="lease-calculator.html" />

        <section className="seo-guide" aria-labelledby="lease-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">LEASING DECISION GUIDE</p>
            <h2 id="lease-guide-heading">Leasing vs. buying equipment or vehicles</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Compare implied lease APR against loan financing</h3>
            <p>
              If a vendor quotes only a monthly lease payment and buyout price, switch to{" "}
              <strong>Find Implied Rate (APR)</strong> to reveal the effective interest rate. Then
              compare that rate against a term loan in the{" "}
              <Link href="/business-loan-calculator.html">Business Loan Calculator</Link> and check
              ownership write-offs in the{" "}
              <Link href="/depreciation-calculator.html">Depreciation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is residual value in a lease?</summary>
                <p>
                  Residual value is the estimated wholesale value of the asset at the end of the
                  lease term. A higher residual value means less depreciation to pay for during the
                  lease, resulting in lower monthly payments.
                </p>
              </details>
              <details>
                <summary>How do I convert a money factor to APR?</summary>
                <p>
                  Multiply the lease money factor by 2,400 to estimate the equivalent annual
                  percentage rate (APR). For example, a money factor of 0.0025 corresponds to
                  roughly 6.0% APR.
                </p>
              </details>
              <details>
                <summary>Why must monthly payment exceed depreciation per month?</summary>
                <p>
                  Even at 0% interest, a lease must at least cover the asset&apos;s depreciation{" "}
                  <code>(Asset − Residual) ÷ Months</code>. Any payment below that implies a
                  negative interest rate.
                </p>
              </details>
              <details>
                <summary>Can I use this for business equipment leases?</summary>
                <p>
                  Yes. Enter the equipment cost, expected end-of-term buyout/residual value, and
                  term in months or years to evaluate any commercial lease quote.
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
              <p>Compare Auto Lease, Business Loan, Depreciation, and Boat Loan tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Lease calculations are processed locally in your
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
