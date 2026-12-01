import type { Metadata } from "next";
import Link from "next/link";
import { TipCalculator } from "@/components/tip-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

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

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">OTHERS · EVERYDAY UTILITY</p>
          <h1>Tip Calculator</h1>
          <p>
            Quickly calculate tip amount, total bill, and equal per-person shares for restaurants,
            delivery, or group services.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">
          $
        </span>
      </header>
      <PageAdRailLayout categoryId="other" currentPath="tip-calculator.html">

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
