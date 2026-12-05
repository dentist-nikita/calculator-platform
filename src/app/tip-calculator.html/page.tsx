import type { Metadata } from "next";
import Link from "next/link";
import { TipCalculator } from "@/components/tip-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Tip Calculator" },
  description:
    "Calculate tip amount, total bill, and per-person split with quick tip percentage presets (10%, 15%, 18%, 20%, 25%) and optional pre-tax tipping.",
  alternates: { canonical: "/tip-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Tip Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Shared bill tip calculator with quick percentage presets, 1–100 person splitting, and optional sales tax exclusion.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TipCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/other-calculator.html">Other Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Tip Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Tip Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="tip-calculator.html"
        mobileRailAtContentBreak>

      <TipCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Tip &amp; bill-splitting formula</h2>
          <p>
            Multiply your bill (or pre-tax subtotal) by your chosen tip percentage, add the tip to
            the total bill, and divide evenly by the number of people sharing the check.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Standard Tip Calculation</h3>
                <p>
                  For a bill amount <em>B</em> and tip percentage <em>P</em>, the tip is{" "}
                  <em>B × (P ÷ 100)</em> and the total bill is <em>B + Tip</em>.
                </p>
                <code>Tip = Bill × (Tip % ÷ 100)</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Optional Pre-Tax Tipping</h3>
                <p>
                  In the US, gratuity is often calculated on the pre-tax subtotal rather than after
                  sales tax. Open the pre-tax option and enter the included tax to exclude it from
                  the tip base.
                </p>
                <code>Tip = (Bill − Tax) × (Tip % ÷ 100)</code>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Splitting Evenly</h3>
                <p>
                  Both tip per person and total per person are divided equally across 1 to 100
                  people and rounded to the nearest cent for display.
                </p>
                <code>Per Person = (Bill + Tip) ÷ Split Count</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$108 bill ($8 tax) · 20% pre-tax · 4 people</h2>
            <div className="example-equation">
              <span>$100 pre-tax × 20%</span>
              <span>= $20.00 tip</span>
              <strong>= $32.00 / person</strong>
            </div>
            <p>
              Total bill with tip is $128.00 ($108 + $20). Split 4 ways, each person pays $32.00
              ($27.00 share + $5.00 tip).
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Supports bill amounts from $0 to $1,000,000 and tip rates from 0% to 100%.</li>
              <li>Split count accepts whole numbers from 1 to 100 people.</li>
              <li>When pre-tax tipping is enabled, included sales tax cannot exceed the bill.</li>
              <li>All calculations run locally in your browser; no bill data leaves your device.</li>
            </ul>
          </section>
        </aside>
      </div>
      <PageAdRailMobileInline categoryId="other" currentPath="tip-calculator.html" />

      <section className="seo-guide" aria-labelledby="tip-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">TIPPING &amp; BILL-SPLITTING GUIDE</p>
          <h2 id="tip-guide-heading">US tipping conventions, pre-tax tipping, and group splits</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Standard US tipping percentages</h3>
          <p>
            Enter your <strong>Bill Amount ($)</strong> and pick a quick preset (10%, 15%, 18%, 20%,
            or 25%) or type any custom rate in <strong>Tip Percentage (%)</strong>. In the United
            States, 15% to 20% is the standard range for sit-down restaurant service, with 18%–20%
            common for attentive table service and 20%+ for exceptional service or large-party
            dining. Counter service, takeout, or delivery orders often use 10%–15% depending on
            effort and distance.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Pre-tax vs. post-tax tipping</h3>
          <p>
            Etiquette guides generally recommend calculating gratuity on the pre-tax food and
            beverage subtotal rather than on sales tax. If your <strong>Bill Amount ($)</strong>{" "}
            already includes tax, check the pre-tax option and enter the{" "}
            <strong>Included Sales Tax ($)</strong> from your receipt. The calculator subtracts
            that tax before applying your <strong>Tip Percentage (%)</strong>, then adds the tip
            back to the full bill so your final total is exact.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Splitting the check and related everyday tools</h3>
          <p>
            Set <strong>Split Between (People)</strong> from 1 to 100 to divide both the tip and
            the grand total evenly per diner. For general percentage increases or decreases, visit
            our <Link href="/percent-calculator.html">Percent Calculator</Link>. To check markdowns
            before dining or shopping, use the{" "}
            <Link href="/discount-calculator.html">Discount Calculator</Link>, or estimate state and
            local tax rates with our{" "}
            <Link href="/sales-tax-calculator.html">Sales Tax Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Should I tip on the pre-tax or post-tax bill?</summary>
              <p>
                Tipping on the pre-tax subtotal is the traditional US convention. Use the{" "}
                <strong>Included Sales Tax ($)</strong> option whenever your receipt lists tax
                separately and you want the tip percentage applied only to the subtotal.
              </p>
            </details>
            <details>
              <summary>What is a standard restaurant tip percentage in the US?</summary>
              <p>
                Most diners tip between 15% and 20% for standard table service, 20% to 25% for
                outstanding service, and 10% to 15% for takeout or counter-service orders.
              </p>
            </details>
            <details>
              <summary>How does splitting between people handle rounding?</summary>
              <p>
                Both tip per person and total per person are divided equally by{" "}
                <strong>Split Between (People)</strong> and rounded to the nearest cent ($0.01) for
                clean display.
              </p>
            </details>
            <details>
              <summary>Can I enter a custom tip percentage outside the presets?</summary>
              <p>
                Yes. While the preset buttons cover 10%, 15%, 18%, 20%, and 25%, you can type any
                custom value from 0% to 100% directly into <strong>Tip Percentage (%)</strong>.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-heading section-heading--simple">
          <div>
            <p className="eyebrow">KEEP EXPLORING</p>
            <h2 id="related-heading">Related everyday tools</h2>
          </div>
        </div>
        <div className="related-card">
          <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
            ◷
          </span>
          <div>
            <strong>Other Calculators</strong>
            <p>Browse date, time, GPA, tipping, conversion, and everyday utility tools.</p>
          </div>
          <Link href="/other-calculator.html" aria-label="Browse other calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your bill details are calculated locally in this browser
        and are never sent to a server.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
