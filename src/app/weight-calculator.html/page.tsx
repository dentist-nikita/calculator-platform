import type { Metadata } from "next";
import Link from "next/link";
import { WeightCalculator } from "@/components/weight-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Weight Calculator" },
  description:
    "Calculate gravitational weight force (W = m × g) across Earth, Moon, Mars, Jupiter, or custom gravity, or convert between kg, lb, g, and oz.",
  alternates: { canonical: "/weight-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Weight Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Compute gravitational weight force W = m × g across planets and convert mass/weight units.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function WeightCalculatorPage() {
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
        <span aria-current="page">Weight Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Weight Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="weight-calculator.html"
        mobileRailAtContentBreak>
        <WeightCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Gravitational weight force &amp; unit conversion</h2>
            <p>
              In physics, weight is the gravitational force exerted on a mass. Choose Weight Force
              mode to compute Newtons and pounds-force across planetary gravities, or use Unit
              Converter mode for everyday scale conversions.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Weight Force Formula</h3>
                  <p>Multiply object mass (kg) by local gravitational acceleration (m/s²):</p>
                  <code>W = m × g (Earth: 9.80665 · Moon: 1.62 · Mars: 3.72076 m/s²)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Exact Mass / Scale Conversions</h3>
                  <p>Anchored to the exact NIST avoirdupois pound:</p>
                  <code>1 lb = 0.45359237 kg · 1 lb = 16 oz</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>70 kg person on Earth vs. Moon</h2>
              <div className="example-equation">
                <span>Earth: 70 kg × 9.80665 m/s² = 686.47 N (154.32 lbf)</span>
                <span>Moon: 70 kg × 1.62 m/s² = 113.40 N (25.49 lbf)</span>
                <strong>686.47 N on Earth · 113.40 N on Moon</strong>
              </div>
              <p>
                A 70 kg mass weighs about one-sixth as much on the Moon as on Earth because lunar
                surface gravity is ~1.62 m/s².
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Mass and gravity inputs must be 0 or greater (up to 1e15).</li>
                <li>Planetary values represent mean surface gravitational acceleration.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="weight-calculator.html" />

        <section className="seo-guide" aria-labelledby="weight-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">WEIGHT &amp; GRAVITY GUIDE</p>
            <h2 id="weight-guide-heading">
              Everyday scale weight vs. Newtonian gravitational force
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related calculators</h3>
            <p>
              To solve for mass from force or density, visit our{" "}
              <Link href="/mass-calculator.html">Mass Calculator</Link>. For broader unit
              conversions, try the{" "}
              <Link href="/conversion-calculator.html">Conversion Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why do bathroom scales show kilograms or pounds instead of Newtons?</summary>
                <p>
                  Bathroom scales measure downward force (in Newtons) and divide by standard Earth
                  gravity (9.80665 m/s²) to display mass in kg or lb.
                </p>
              </details>
              <details>
                <summary>What happens when gravity is 0 m/s²?</summary>
                <p>
                  In zero-gravity freefall, <code>W = m × 0 = 0 N</code>—the object is weightless
                  even though its mass remains unchanged.
                </p>
              </details>
              <details>
                <summary>How many Newtons are in 1 kilogram-force (kgf)?</summary>
                <p>
                  One kilogram-force equals exactly 9.80665 Newtons by CGPM definition.
                </p>
              </details>
              <details>
                <summary>Is any input stored?</summary>
                <p>
                  No. All calculations are performed locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
