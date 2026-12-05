import type { Metadata } from "next";
import Link from "next/link";
import { DiscountCalculator } from "@/components/discount-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Discount Calculator" },
  description:
    "Calculate the sale price, amount saved, effective discount percentage, and optional sales tax for percentage-off or fixed-dollar-off discounts.",
  alternates: { canonical: "/discount-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Discount Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Retail discount calculator supporting percentage-off and fixed-dollar-off markdowns with optional sales tax.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DiscountCalculatorPage() {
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
        <span aria-current="page">Discount Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Discount Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="discount-calculator.html"
        mobileRailAtContentBreak>
        <DiscountCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How sale price, savings, and sales tax are calculated</h2>
            <p>
              Whether a store advertises &ldquo;20% off&rdquo; or &ldquo;$30 off,&rdquo; you can
              immediately see your discounted price, total savings, effective percentage off, and
              optional checkout total after sales tax.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Percentage-Off Discount</h3>
                  <p>
                    Multiply the original price by the discount percentage to get your savings, then
                    subtract from the original price:
                  </p>
                  <code>Saved = Original × (Discount% ÷ 100) · Final = Original − Saved</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Fixed Dollar-Off Discount</h3>
                  <p>
                    Subtract the coupon dollar amount directly (up to the original price) and
                    compute the effective percentage saved:
                  </p>
                  <code>Final = Original − DollarOff · Effective% = (DollarOff ÷ Original) × 100</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Optional Post-Discount Sales Tax</h3>
                  <p>
                    When you enter a sales tax rate inside the optional section, tax is applied to
                    the discounted sale price:
                  </p>
                  <code>Total with Tax = Final × (1 + TaxRate ÷ 100)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$59.99 item · 15% off</h2>
              <div className="example-equation">
                <span>Amount Saved = $9.00</span>
                <span>0% optional sales tax</span>
                <strong>Sale Price = $50.99</strong>
              </div>
              <p>
                For a fixed-dollar coupon—such as $30.00 off a $120.00 item with 8% sales tax—the
                discounted price is $90.00 (25.00% effective discount), sales tax is $7.20, and the
                final register total is $97.20.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports original prices from $0 to $100,000,000, percentage discounts from 0% to 100%, and tax rates from 0% to 50%.</li>
                <li>Fixed-dollar discounts cannot exceed the original price (preventing negative prices).</li>
                <li>Assumes sales tax is calculated on the post-discount price, as in most US states.</li>
                <li>Calculations run locally in your browser; no shopping data leaves your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="discount-calculator.html" />

        <section className="seo-guide" aria-labelledby="discount-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SHOPPER&apos;S GUIDE</p>
            <h2 id="discount-guide-heading">Comparing percentage coupons vs. dollar-off promos</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When a fixed-dollar coupon beats a percentage discount</h3>
            <p>
              Switching between <strong>Percent off (%)</strong> and{" "}
              <strong>Fixed amount off ($)</strong> lets you compare competing promo codes. For
              example, &ldquo;$25 off&rdquo; on a $100 cart is a 25% effective discount—better than
              a 20% off coupon—whereas on a $200 cart, 20% off ($40 saved) beats $25 off.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>How stacked discounts work</h3>
            <p>
              When a retailer offers &ldquo;20% off, plus an extra 15% off,&rdquo; the two
              percentages do not add to 35%. The second 15% applies to the already-reduced 80%
              price, leaving <code>0.80 × 0.85 = 68%</code> of the original price (a 32% combined
              discount). Enter the first sale price as your new Original Price to check the stacked
              total.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related tax, margin, and percentage tools</h3>
            <p>
              To back out sales tax from an existing receipt or solve for a local tax rate, use our{" "}
              <Link href="/sales-tax-calculator.html">Sales Tax Calculator</Link>. Store owners
              checking how a markdown affects profitability can use the{" "}
              <Link href="/margin-calculator.html">Margin Calculator</Link>, and general
              percentage changes are covered in the{" "}
              <Link href="/percent-calculator.html">Percentage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does sales tax apply before or after a discount?</summary>
                <p>
                  For store-wide sales and retailer coupons, US sales tax almost always applies to
                  the lower discounted price. Manufacturer rebates may be taxed on the pre-rebate
                  price in certain states.
                </p>
              </details>
              <details>
                <summary>Why can&apos;t a fixed-dollar discount exceed the original price?</summary>
                <p>
                  Retail discounts reduce a price down to $0.00 at most; entering a fixed discount
                  larger than the original price triggers an inline validation message rather than
                  showing a negative price.
                </p>
              </details>
              <details>
                <summary>How do I calculate &ldquo;Buy One, Get One 50% Off&rdquo;?</summary>
                <p>
                  On two identically priced items, BOGO 50% off equals a 25% discount on the
                  combined price of both items (for example, two $40 items = $80 original with 25%
                  off = $60 total).
                </p>
              </details>
              <details>
                <summary>Can I leave the sales tax field at 0%?</summary>
                <p>
                  Yes. Sales tax defaults to 0% inside the collapsed optional section so you can
                  focus purely on the discounted price whenever you want.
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
          <span aria-hidden="true">◎</span> Your discount calculations run locally in this browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
