import type { Metadata } from "next";
import Link from "next/link";
import { VatCalculator } from "@/components/vat-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "VAT Calculator" },
  description:
    "Add VAT to a net price or extract VAT from a tax-inclusive gross price instantly. Shows net amount, VAT tax, gross total, and tax share.",
  alternates: { canonical: "/vat-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "VAT Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Value-Added Tax (VAT) calculator to add VAT to net prices or remove VAT from gross prices.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function VatCalculatorPage() {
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
        <span aria-current="page">VAT Calculator</span>
      </nav>

      <h1 className="calculator-page__title">VAT Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="vat-calculator.html"
        mobileRailAtContentBreak>
        <VatCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How to add or remove Value-Added Tax (VAT)</h2>
            <p>
              Value-Added Tax is applied as a percentage of the net (pre-tax) price. Extracting VAT
              from a tax-inclusive gross total requires dividing by <code>1 + rate</code> rather
              than multiplying the gross figure by the VAT rate.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Adding VAT to Net Price</h3>
                  <p>
                    <code>VAT = Net × (Rate ÷ 100)</code> and{" "}
                    <code>Gross = Net × (1 + Rate ÷ 100)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Removing VAT from Gross Price</h3>
                  <p>
                    <code>Net = Gross ÷ (1 + Rate ÷ 100)</code> and{" "}
                    <code>VAT = Gross − Net</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$120.00 gross · 20% VAT</h2>
              <div className="example-equation">
                <span>$120.00 ÷ 1.20</span>
                <strong>= $100.00 net ($20.00 VAT)</strong>
              </div>
              <p>
                Subtracting 20% of $120 ($24) would understate the net price. Dividing by 1.20
                recovers the exact $100.00 pre-tax amount and $20.00 VAT.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports single-rate VAT from 0% to 100%.</li>
                <li>Invoices with mixed-rate items should be calculated per rate tier.</li>
                <li>Rounding to cents follows standard invoice display rules.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="vat-calculator.html" />

        <section className="seo-guide" aria-labelledby="vat-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">VAT &amp; PRICING GUIDE</p>
            <h2 id="vat-guide-heading">Understanding VAT-exclusive vs. VAT-inclusive pricing</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Checking margins and commissions alongside VAT</h3>
            <p>
              When pricing goods or services internationally, always separate VAT from revenue before
              computing sales commissions or asset depreciation. You can check payout structures
              with our <Link href="/commission-calculator.html">Commission Calculator</Link> or model
              business financing in the{" "}
              <Link href="/business-loan-calculator.html">Business Loan Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why isn&apos;t removing 20% VAT the same as subtracting 20%?</summary>
                <p>
                  Because 20% VAT is added onto 100% of the net price, making the gross price 120%.
                  The VAT portion is 20 ÷ 120 = 16.67% of the gross price, not 20%.
                </p>
              </details>
              <details>
                <summary>What is the difference between VAT and US sales tax?</summary>
                <p>
                  VAT is collected at each stage of production and distribution with input tax
                  credits, whereas US retail sales tax is collected once at the final consumer sale.
                  The forward and reverse math is identical for a single rate.
                </p>
              </details>
              <details>
                <summary>How do I calculate VAT-inclusive pricing for 0% or exempt goods?</summary>
                <p>
                  Enter <code>0</code> for the VAT rate. Both net and gross prices will remain equal
                  and the VAT amount will be $0.00.
                </p>
              </details>
              <details>
                <summary>Can I use this for GST or HST?</summary>
                <p>
                  Yes. Goods and Services Tax (GST) and Harmonized Sales Tax (HST) follow the exact
                  same net-to-gross and gross-to-net percentage formulas.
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
              <p>Explore Sales Tax, Margin, Commission, and Business Loan calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> VAT calculations run locally in your browser and are
          never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
