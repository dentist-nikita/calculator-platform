import type { Metadata } from "next";
import Link from "next/link";
import { ConversionCalculator } from "@/components/conversion-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Conversion Calculator" },
  description:
    "Convert length, weight/mass, temperature, area, and volume units instantly using exact NIST SP 811 and BIPM SI definitions.",
  alternates: { canonical: "/conversion-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Conversion Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Multi-category unit converter for length, weight/mass, temperature, area, and volume.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ConversionCalculatorPage() {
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
        <span aria-current="page">Conversion Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Conversion Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="conversion-calculator.html"
        mobileRailAtContentBreak>
        <ConversionCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Exact NIST &amp; BIPM unit conversion factors</h2>
            <p>
              Select a measurement category, enter a value, and pick your source and target units.
              Each category converts through an exact SI base unit to prevent cumulative rounding
              drift.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Length, Area &amp; Volume</h3>
                  <p>Anchored to the international foot and inch:</p>
                  <code>1 in = 0.0254 m · 1 ft = 0.3048 m · 1 US gal = 3.785411784 L</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Weight / Mass &amp; Temperature</h3>
                  <p>Anchored to the kilogram and Kelvin:</p>
                  <code>1 lb = 0.45359237 kg · K = °C + 273.15 · °F = (°C × 9/5) + 32</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Convert 10 miles to kilometers</h2>
              <div className="example-equation">
                <span>1 mile = 5,280 ft × 0.3048 m/ft = 1,609.344 m</span>
                <span>10 mi × 1.609344 km/mi</span>
                <strong>16.09344 km</strong>
              </div>
              <p>
                Because the international mile is defined via the exact 0.3048 m foot, 10 miles
                equals exactly 16.09344 kilometers.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Length, weight, area, and volume inputs must be 0 or greater.</li>
                <li>Temperatures below absolute zero (0 K / −273.15 °C) are rejected.</li>
                <li>Volume gallons, quarts, pints, and cups use US customary liquid definitions.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="conversion-calculator.html" />

        <section className="seo-guide" aria-labelledby="conv-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">UNIT CONVERSION GUIDE</p>
            <h2 id="conv-guide-heading">
              SI metric vs. US customary units and avoiding rounding errors
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Specialized calculators</h3>
            <p>
              Need to convert height in feet and inches? Use our{" "}
              <Link href="/height-calculator.html">Height Calculator</Link>. For compound physical
              rates, try the <Link href="/speed-calculator.html">Speed Calculator</Link> or{" "}
              <Link href="/density-calculator.html">Density Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why convert through an SI base unit?</summary>
                <p>
                  Converting from the source unit to a single SI base unit (meters, kilograms,
                  Kelvin, m², or m³) and then to the target unit guarantees consistency across all
                  unit pairs without maintaining N² separate conversion tables.
                </p>
              </details>
              <details>
                <summary>Are US gallons different from UK imperial gallons?</summary>
                <p>
                  Yes. A US liquid gallon is 231 cubic inches (3.785411784 L), whereas a UK imperial
                  gallon is 4.54609 L. This calculator uses US customary liquid units.
                </p>
              </details>
              <details>
                <summary>Why can&apos;t I enter negative lengths or weights?</summary>
                <p>
                  Physical length, mass, area, and volume are non-negative scalar quantities. Only
                  temperature scales (°C and °F) support negative readings down to absolute zero.
                </p>
              </details>
              <details>
                <summary>Is any input data sent over the network?</summary>
                <p>
                  No. All unit conversions are computed locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
