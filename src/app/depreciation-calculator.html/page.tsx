import type { Metadata } from "next";
import Link from "next/link";
import { DepreciationCalculator } from "@/components/depreciation-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Depreciation Calculator" },
  description:
    "Calculate straight-line, declining balance (200% DDB / 150% DB), and sum-of-years-digits depreciation with half-year or mid-quarter conventions.",
  alternates: { canonical: "/depreciation-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Depreciation Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Asset depreciation schedule calculator supporting Straight-Line, Declining Balance, and Sum of Years' Digits methods.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DepreciationCalculatorPage() {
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
        <span aria-current="page">Depreciation Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Depreciation Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="depreciation-calculator.html"
        mobileRailAtContentBreak>
        <DepreciationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Comparing straight-line, declining balance, and SYD depreciation</h2>
            <p>
              Depreciation allocates the cost of a tangible asset (less its salvage value) over its
              useful life. Choosing a method determines whether expense is spread evenly or
              front-loaded into earlier years.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Straight-Line</h3>
                  <p>
                    <code>Annual Expense = (Cost − Salvage) ÷ Useful Life</code>. Produces equal
                    annual expenses across full years.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Declining Balance (DDB / 150% DB)</h3>
                  <p>
                    Applies <code>(Factor ÷ Useful Life)</code> to the beginning book value each
                    year, stopping once book value reaches salvage value.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Sum of Years&apos; Digits (SYD)</h3>
                  <p>
                    Multiplies the depreciable base by <code>(Remaining Life ÷ SYD)</code>, where{" "}
                    <code>SYD = N × (N + 1) ÷ 2</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$15,000 asset · $3,000 salvage · 5 yr</h2>
              <div className="example-equation">
                <span>($15,000 − $3,000) ÷ 5 years</span>
                <strong>= $2,400.00 / yr</strong>
              </div>
              <p>
                Under Straight-Line, the $12,000 depreciable base expenses $2,400/yr. Under 200%
                Declining Balance, Year 1 expense is $6,000 (40% of $15,000) and Year 2 is $3,600.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Book value is floored at salvage value across all methods.</li>
                <li>Half-year and mid-quarter conventions extend recovery into Year N+1.</li>
                <li>US tax MACRS schedules use IRS recovery tables rather than salvage value.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="depreciation-calculator.html" />

        <section className="seo-guide" aria-labelledby="dep-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ACCOUNTING &amp; TAX GUIDE</p>
            <h2 id="dep-guide-heading">Selecting a depreciation method and convention</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Matching asset financing with depreciation</h3>
            <p>
              Businesses financing equipment or vehicles often compare annual depreciation write-offs
              against loan interest and lease payments. Model your financing terms in the{" "}
              <Link href="/business-loan-calculator.html">Business Loan Calculator</Link> or{" "}
              <Link href="/lease-calculator.html">Lease Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does total depreciation differ between methods?</summary>
                <p>
                  No. Straight-line, declining balance, and SYD all depreciate the exact same total
                  amount (<code>Cost − Salvage Value</code>) over the asset&apos;s useful life—they
                  only change the timing of the expense.
                </p>
              </details>
              <details>
                <summary>What does 200% Declining Balance mean?</summary>
                <p>
                  200% (Double-Declining Balance) doubles the straight-line percentage rate. For a
                  5-year asset (20% straight-line rate), the DDB rate is 40% applied to the
                  remaining book value each year.
                </p>
              </details>
              <details>
                <summary>When is the half-year convention used?</summary>
                <p>
                  The half-year convention treats an asset as placed in service at the midpoint of
                  the year, recording 50% of a full year&apos;s depreciation in Year 1 and the
                  remaining 50% in the year after useful life ends.
                </p>
              </details>
              <details>
                <summary>Can salvage value be $0?</summary>
                <p>
                  Yes. If you expect the asset to have no resale or scrap value at the end of its
                  useful life, enter <code>0</code> for salvage value.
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
              <p>Compare Business Loan, Lease, VAT, and Commission tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Depreciation schedules are computed locally in your
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
