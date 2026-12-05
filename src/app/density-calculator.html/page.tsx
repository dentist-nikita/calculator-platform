import type { Metadata } from "next";
import Link from "next/link";
import { DensityCalculator } from "@/components/density-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Density Calculator" },
  description:
    "Solve for density (ρ = m / V), mass (m = ρ × V), or volume (V = m / ρ) across metric and US customary units.",
  alternates: { canonical: "/density-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Density Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Solve density, mass, or volume with automatic metric and US customary unit conversions.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DensityCalculatorPage() {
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
        <span aria-current="page">Density Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Density Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="density-calculator.html"
        mobileRailAtContentBreak>
        <DensityCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Density, mass, and volume relationship</h2>
            <p>
              Density (ρ) measures how much mass is packed into a given volume. Choose which
              variable to solve for and select any combination of metric or imperial units.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Three Rearranged Equations</h3>
                  <p>All inputs are normalized to SI units (kg and m³) before solving:</p>
                  <code>ρ = m ÷ V · m = ρ × V · V = m ÷ ρ</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Common Material Densities</h3>
                  <p>Reference values at room temperature:</p>
                  <code>Water: 1,000 kg/m³ · Aluminum: 2,700 kg/m³ · Copper: 8,960 kg/m³</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Copper block (8,960 kg in 1 m³)</h2>
              <div className="example-equation">
                <span>ρ = 8,960 kg ÷ 1 m³ = 8,960 kg/m³</span>
                <span>8,960 kg/m³ ÷ 1,000 = 8.96 g/cm³</span>
                <strong>8,960 kg/m³ (8.96 g/cm³)</strong>
              </div>
              <p>
                One cubic meter of pure copper has a mass of 8,960 kg, or 8.96 grams per cubic
                centimeter.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>All inputs must be strictly positive finite numbers up to 1e15.</li>
                <li>Assumes uniform material density throughout the object.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="density-calculator.html" />

        <section className="seo-guide" aria-labelledby="density-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DENSITY &amp; MATERIALS GUIDE</p>
            <h2 id="density-guide-heading">
              Converting between kg/m³, g/cm³, and lb/ft³
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related physics &amp; unit tools</h3>
            <p>
              Need to compute mass from force and gravity? Visit our{" "}
              <Link href="/mass-calculator.html">Mass Calculator</Link> or{" "}
              <Link href="/weight-calculator.html">Weight Calculator</Link>. For 3D geometric
              volume formulas, try the <Link href="/volume-calculator.html">Volume Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I convert g/cm³ to kg/m³?</summary>
                <p>
                  Multiply by 1,000. For example, water has a density of 1 g/cm³, which equals
                  1,000 kg/m³.
                </p>
              </details>
              <details>
                <summary>Why must volume and density be greater than zero?</summary>
                <p>
                  Division by zero is undefined in <code>ρ = m ÷ V</code> and{" "}
                  <code>V = m ÷ ρ</code>, and physical matter always occupies positive volume.
                </p>
              </details>
              <details>
                <summary>Does temperature affect material density?</summary>
                <p>
                  Yes. Most solids, liquids, and gases expand when heated, lowering their density.
                  Enter the density corresponding to your operating temperature.
                </p>
              </details>
              <details>
                <summary>Are my inputs saved anywhere?</summary>
                <p>
                  No. All calculations happen locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
