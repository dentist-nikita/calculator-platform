import type { Metadata } from "next";
import Link from "next/link";
import { CommissionCalculator } from "@/components/commission-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Commission Calculator" },
  description:
    "Calculate flat-rate or progressive tiered sales commissions, base payouts, effective commission rate, and net proceeds after commission.",
  alternates: { canonical: "/commission-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Commission Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Sales and real estate commission calculator supporting flat percentages, base pay, and progressive marginal commission tiers.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CommissionCalculatorPage() {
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
        <span aria-current="page">Commission Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Commission Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="commission-calculator.html"
        mobileRailAtContentBreak>
        <CommissionCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How flat and tiered sales commissions are calculated</h2>
            <p>
              Commission plans range from a straightforward percentage of revenue to progressive
              accelerator tiers that reward higher sales volume. This tool supports both structures
              and shows your effective blended rate.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Simple Flat Rate</h3>
                  <p>
                    <code>Commission = Sales Price × (Rate ÷ 100)</code>. Net proceeds equal{" "}
                    <code>Sales Price − Commission</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Base + Progressive Tiers</h3>
                  <p>
                    Each tier applies its rate only to the slice of sales falling within that
                    tier&apos;s bracket—just like marginal income tax brackets—plus any fixed base
                    payout.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$200,000 sales · $1,000 base + 3% / 5% tiers</h2>
              <div className="example-equation">
                <span>$1,000 + (3% × $20k) + (5% × $180k)</span>
                <strong>= $10,600.00 (5.30% effective)</strong>
              </div>
              <p>
                In tiered mode, the first $20,000 earns 3% ($600) and the remaining $180,000 earns
                5% ($9,000), plus the $1,000 base for $10,600 total.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Tiered mode uses marginal brackets (non-retroactive) with non-decreasing caps.</li>
                <li>Calculates gross commission before payroll taxes or brokerage splits.</li>
                <li>Leave the final tier&apos;s upper bound blank to cover all remaining sales.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="commission-calculator.html" />

        <section className="seo-guide" aria-labelledby="comm-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">COMPENSATION &amp; SALES GUIDE</p>
            <h2 id="comm-guide-heading">Budgeting variable commission income and pricing</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Plan around variable payouts</h3>
            <p>
              If a large share of your income comes from commissions, plug your conservative annual
              estimate into the <Link href="/budget-calculator.html">Budget Calculator</Link> to
              ensure fixed housing and debt costs stay comfortable. For pricing goods before
              commission, check our <Link href="/vat-calculator.html">VAT Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between marginal and retroactive tiers?</summary>
                <p>
                  Marginal tiers apply a higher rate only to sales above each threshold, preventing
                  sudden payout cliffs. Retroactive tiers apply the highest reached rate to all
                  sales from dollar one.
                </p>
              </details>
              <details>
                <summary>How is effective commission rate calculated?</summary>
                <p>
                  <code>Effective Rate = (Total Commission ÷ Sales Price) × 100</code>. It blends
                  any base payout and tiered rates into a single comparable percentage.
                </p>
              </details>
              <details>
                <summary>Can I use this for real estate agent commissions?</summary>
                <p>
                  Yes. Enter the home sale price and total commission rate (for example, 5% or 6%
                  in Simple mode) to see the commission dollar amount and seller net proceeds.
                </p>
              </details>
              <details>
                <summary>What happens if sales equal $0?</summary>
                <p>
                  When sales equal $0, total commission and effective rate are $0.00 (unless a flat
                  base commission is enabled in tiered mode).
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
              <p>Compare VAT, Budget, Business Loan, and Depreciation calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Commission calculations run locally in your browser and
          are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
