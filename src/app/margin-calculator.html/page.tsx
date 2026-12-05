import type { Metadata } from "next";
import Link from "next/link";
import { MarginCalculator } from "@/components/margin-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Margin Calculator" },
  description:
    "Calculate gross profit margin percentage, markup percentage, gross profit, and selling price from cost, revenue, target margin, or target markup.",
  alternates: { canonical: "/margin-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Margin Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Gross profit margin, markup percentage, cost, and selling price calculator with three bidirectional solving modes.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MarginCalculatorPage() {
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
        <span aria-current="page">Margin Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Margin Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="margin-calculator.html"
        mobileRailAtContentBreak>
        <MarginCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Gross margin vs. markup formulas</h2>
            <p>
              Gross profit margin and markup both measure the difference between your selling price
              (revenue) and your cost of goods sold—but margin divides profit by{" "}
              <strong>revenue</strong>, whereas markup divides profit by <strong>cost</strong>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>From Cost &amp; Revenue</h3>
                  <p>
                    Compute gross profit <code>Profit = Revenue − Cost</code>, then divide by
                    revenue for margin and by cost for markup:
                  </p>
                  <code>Margin = (Profit ÷ Revenue) × 100 · Markup = (Profit ÷ Cost) × 100</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Selling Price from Target Margin</h3>
                  <p>
                    To hit a desired gross margin percentage <em>M</em> (where{" "}
                    <code>M &lt; 100%</code>) from unit cost <em>C</em>:
                  </p>
                  <code>Revenue = Cost ÷ (1 − M ÷ 100)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Selling Price from Target Markup</h3>
                  <p>
                    To apply a markup percentage <em>K</em> (where <code>K ≥ −100%</code>) on top of
                    unit cost <em>C</em>:
                  </p>
                  <code>Revenue = Cost × (1 + K ÷ 100)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$120.00 cost · $160.00 selling price</h2>
              <div className="example-equation">
                <span>Gross Profit = $40.00</span>
                <span>Markup = $40 ÷ $120 = 33.33%</span>
                <strong>Gross Margin = 25.00%</strong>
              </div>
              <p>
                A $40 profit on a $160 sale is a 25.00% gross margin, which requires a 33.33%
                markup over the $120 cost. Confusing the two would underprice the item at $150.00.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports cost and revenue up to $100,000,000; gross margin must be strictly less than 100% when solving from cost.</li>
                <li>When Cost is $0, Markup is undefined (shown as N/A) and Gross Margin is 100.00% for positive revenue.</li>
                <li>Calculates gross margin before operating overhead, shipping, payment fees, and income taxes.</li>
                <li>Calculations run locally in your browser; no pricing or cost data leaves your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="margin-calculator.html" />

        <section className="seo-guide" aria-labelledby="margin-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PRICING GUIDE</p>
            <h2 id="margin-guide-heading">Setting profitable retail and service prices</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why margin is always lower than markup (for positive profit)</h3>
            <p>
              Because selling price is larger than cost whenever you make a profit, dividing the
              same <strong>Gross Profit</strong> by Revenue yields a smaller percentage than
              dividing by Cost. For example, doubling your cost (a 100% markup) produces a 50% gross
              margin. A 25% markup produces a 20% gross margin.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Avoiding the common markup-vs-margin pricing mistake</h3>
            <p>
              If your business targets a 30% gross margin on a $100 product, adding 30% to cost
              ($130) only gives you a 23.08% margin. Use <strong>Cost &amp; Margin</strong> mode to
              divide <code>$100 ÷ (1 − 0.30)</code> and arrive at the true $142.86 selling price.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related pricing, discount, and tax tools</h3>
            <p>
              Planning a promotional markdown? Check how a sale affects final price in the{" "}
              <Link href="/discount-calculator.html">Discount Calculator</Link>. You can also add
              local checkout tax with the{" "}
              <Link href="/sales-tax-calculator.html">Sales Tax Calculator</Link>, or evaluate
              capital returns in the <Link href="/roi-calculator.html">ROI Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why can&apos;t gross margin be 100% or higher when cost is positive?</summary>
                <p>
                  Because <code>Margin = (Revenue − Cost) ÷ Revenue</code>, a 100% margin is only
                  possible if Cost is $0. If Cost is greater than $0, Revenue would have to be
                  infinite to reach 100% margin.
                </p>
              </details>
              <details>
                <summary>What happens if I sell an item below cost?</summary>
                <p>
                  If Revenue is less than Cost, Gross Profit, Gross Margin, and Markup all become
                  negative (for example, $160 cost and $120 revenue yields −$40.00 profit, −33.33%
                  margin, and −25.00% markup).
                </p>
              </details>
              <details>
                <summary>How do I convert markup to gross margin quickly?</summary>
                <p>
                  Use <code>Margin = Markup ÷ (1 + Markup)</code> (in decimal form). For instance, a
                  50% markup (0.50) equals <code>0.50 ÷ 1.50 = 33.33%</code> gross margin.
                </p>
              </details>
              <details>
                <summary>Is gross margin the same as net profit margin?</summary>
                <p>
                  No. Gross margin only subtracts direct Cost of Goods Sold (COGS) from revenue. Net
                  profit margin also deducts rent, payroll, marketing, interest, and taxes.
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
          <span aria-hidden="true">◎</span> Your cost and margin figures are calculated locally in
          this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
