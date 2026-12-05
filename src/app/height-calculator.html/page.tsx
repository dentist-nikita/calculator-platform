import type { Metadata } from "next";
import Link from "next/link";
import { HeightCalculator } from "@/components/height-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Height Calculator" },
  description:
    "Convert height between feet/inches and centimeters/meters using exact NIST constants, or estimate a child's adult height using the Tanner mid-parental formula.",
  alternates: { canonical: "/height-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Height Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Height unit converter (ft/in to cm/m) and mid-parental child adult height estimator.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HeightCalculatorPage() {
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
        <span aria-current="page">Height Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Height Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="height-calculator.html"
        mobileRailAtContentBreak>
        <HeightCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Exact height conversions &amp; mid-parental height model</h2>
            <p>
              Switch between US customary feet/inches and metric centimeters/meters, or estimate a
              child&apos;s expected adult height from parental heights.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>US to Metric &amp; Metric to US</h3>
                  <p>By international NIST/BIPM definition, one inch equals exactly 2.54 cm:</p>
                  <code>cm = (feet × 12 + inches) × 2.54 · m = cm ÷ 100</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Tanner Mid-Parental Height Formula</h3>
                  <p>
                    Estimates genetic target adult height from biological parents&apos; heights:
                  </p>
                  <code>
                    Boy: (Mother_cm + Father_cm + 13) ÷ 2 · Girl: (Mother_cm + Father_cm − 13) ÷ 2
                  </code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>5 ft 10 in to cm &amp; Boy Target Height</h2>
              <div className="example-equation">
                <span>5 ft 10 in = 70 in × 2.54 = 177.8 cm (1.778 m)</span>
                <span>Parents 165 cm &amp; 178 cm → (165 + 178 + 13) ÷ 2</span>
                <strong>178.0 cm (5 ft 10.1 in) ± 8.5 cm</strong>
              </div>
              <p>
                A 5 ft 10 in height equals exactly 177.8 cm. For parents at 165 cm and 178 cm, the
                Tanner mid-parental target for a boy is 178.0 cm.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Converter supports heights above 0 up to 300 cm (approx. 9 ft 10 in).</li>
                <li>
                  Mid-parental height is a statistical estimate (±8.5 cm / ±3.3 in) and not a
                  medical diagnosis.
                </li>
                <li>All calculations run locally in your browser; no personal data is stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="height-calculator.html" />

        <section className="seo-guide" aria-labelledby="height-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HEIGHT CONVERSION &amp; GROWTH GUIDE</p>
            <h2 id="height-guide-heading">
              Understanding exact length factors and mid-parental height estimates
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related measurement tools</h3>
            <p>
              For general length, area, weight, and volume conversions, try our{" "}
              <Link href="/conversion-calculator.html">Conversion Calculator</Link>. If you are
              tracking body composition alongside height, visit the{" "}
              <Link href="/bmi-calculator.html">BMI Calculator</Link> or{" "}
              <Link href="/ideal-weight-calculator.html">Ideal Weight Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Is 1 inch equal to exactly 2.54 centimeters?</summary>
                <p>
                  Yes. Since the 1959 International Yard and Pound Agreement, 1 international inch
                  is defined as exactly 2.54 centimeters, making 1 foot equal to exactly 30.48 cm.
                </p>
              </details>
              <details>
                <summary>How accurate is the mid-parental height formula?</summary>
                <p>
                  The Tanner mid-parental formula provides a statistical genetic target; roughly
                  95% of healthy children reach an adult height within ±8.5 cm (±3.3 in) of the
                  predicted value.
                </p>
              </details>
              <details>
                <summary>Why does the formula add or subtract 13 cm?</summary>
                <p>
                  The 13 cm (~5.1 in) adjustment accounts for the average adult height difference
                  between biological males and females when averaging parental heights.
                </p>
              </details>
              <details>
                <summary>Does this calculator store my family&apos;s height data?</summary>
                <p>
                  No. Every calculation runs 100% locally in your browser, and nothing is sent to a
                  server.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
