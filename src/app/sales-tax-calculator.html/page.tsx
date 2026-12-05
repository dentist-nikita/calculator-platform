import type { Metadata } from "next";
import Link from "next/link";
import { SalesTaxCalculator } from "@/components/sales-tax-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Sales Tax Calculator" },
  description:
    "Calculate after-tax total price, reverse pre-tax price from a gross receipt, or solve for the implied sales tax rate in seconds.",
  alternates: { canonical: "/sales-tax-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Sales Tax Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Three-mode sales tax calculator to find after-tax price, reverse before-tax price, or solve for the sales tax rate.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SalesTaxCalculatorPage() {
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
        <span aria-current="page">Sales Tax Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Sales Tax Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="sales-tax-calculator.html"
        mobileRailAtContentBreak>
        <SalesTaxCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Forward &amp; reverse sales tax formulas</h2>
            <p>
              US sales tax is an ad valorem percentage added at checkout to the pre-tax price.
              Depending on which two values you have, you can solve forward for the receipt total,
              work backward from a tax-included total, or verify the tax rate charged on a receipt.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Solve for After-Tax Price</h3>
                  <p>
                    Multiply the pre-tax price by the tax rate and add it to the subtotal:
                  </p>
                  <code>Tax = BeforeTax × (Rate ÷ 100), Total = BeforeTax + Tax</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Reverse: Solve for Before-Tax Price</h3>
                  <p>
                    Divide the tax-included total by <code>(1 + Rate ÷ 100)</code>—never simply
                    subtract the tax percentage from the gross total:
                  </p>
                  <code>BeforeTax = AfterTax ÷ (1 + Rate ÷ 100)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Solve for Sales Tax Rate</h3>
                  <p>
                    When you know both the pre-tax price and final receipt total:
                  </p>
                  <code>TaxRate (%) = [(AfterTax − BeforeTax) ÷ BeforeTax] × 100</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$100.00 item · 6.5% sales tax</h2>
              <div className="example-equation">
                <span>Sales Tax = $6.50</span>
                <span>Reverse: $106.50 ÷ 1.065 = $100.00</span>
                <strong>After-Tax = $106.50</strong>
              </div>
              <p>
                Notice why reverse tax cannot be found by subtracting 6.5% from $106.50 (which
                would wrongly give $99.58). Dividing by 1.065 recovers the exact $100.00 pre-tax
                price.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports prices from $0 to $100,000,000 and tax rates from 0% to 100%.</li>
                <li>In Tax Rate mode, Before-Tax Price must be greater than $0 and After-Tax Price must be at least Before-Tax Price.</li>
                <li>Combined US state, county, and city rates vary by jurisdiction and item category.</li>
                <li>Calculations run locally in your browser; no receipt amounts leave your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="sales-tax-calculator.html" />

        <section className="seo-guide" aria-labelledby="sales-tax-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SHOPPER &amp; SELLER GUIDE</p>
            <h2 id="sales-tax-guide-heading">Combined rates, reverse tax math, and discounts</h2>
          </div>

          <div className="seo-guide__section">
            <h3>State, county, and municipal combined rates</h3>
            <p>
              In the United States, your checkout <strong>Sales Tax Rate (%)</strong> is often the
              sum of a statewide base rate plus county, city, and special transit district taxes.
              Five states (Alaska, Delaware, Montana, New Hampshire, and Oregon) have no statewide
              sales tax, though some Alaska municipalities levy local sales taxes.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>How to back out sales tax from a total</h3>
            <p>
              For bookkeeping, expense reports, and tax-inclusive pricing, use{" "}
              <strong>Before-Tax Price</strong> mode. Dividing the gross total by{" "}
              <code>1 + (TaxRate ÷ 100)</code> accurately separates the net revenue from the tax
              collected.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related retail, margin, and tipping tools</h3>
            <p>
              Applying a store coupon before tax? Check your sale price and tax in the{" "}
              <Link href="/discount-calculator.html">Discount Calculator</Link>. For business
              markup and gross profit pricing, use the{" "}
              <Link href="/margin-calculator.html">Margin Calculator</Link>, or calculate restaurant
              gratuity on pre-tax vs. post-tax bills in the{" "}
              <Link href="/tip-calculator.html">Tip Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why does subtracting 8% from a tax-included total give the wrong pre-tax price?</summary>
                <p>
                  Because 8% was added to the smaller pre-tax base, taking 8% of the larger gross
                  total subtracts too much. Always divide the gross total by 1.08 instead.
                </p>
              </details>
              <details>
                <summary>Are discounts applied before or after sales tax?</summary>
                <p>
                  In most US states, store coupons and instant markdowns reduce the taxable price
                  before sales tax is calculated. Manufacturer rebates may still be taxed on the
                  pre-rebate price depending on state law.
                </p>
              </details>
              <details>
                <summary>Can I calculate sales tax for a 0% tax-exempt purchase?</summary>
                <p>
                  Yes. Enter 0 in Sales Tax Rate (%) to verify $0.00 tax and an after-tax price equal
                  to the before-tax price.
                </p>
              </details>
              <details>
                <summary>Why might a receipt total differ by $0.01?</summary>
                <p>
                  Merchants round individual line items or total tax to the nearest cent using
                  half-up or state-mandated rounding rules, which can occasionally cause a 1-cent
                  difference on multi-item receipts.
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
              <p>Browse loan, mortgage, amortization, investment, and tax calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your sales tax calculations run locally in this browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
