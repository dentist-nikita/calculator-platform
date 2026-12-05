import type { Metadata } from "next";
import Link from "next/link";
import { MassCalculator } from "@/components/mass-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mass Calculator" },
  description:
    "Calculate object mass from density and volume (m = ρ × V) or from gravitational force and acceleration (m = F ÷ g) across metric and US units.",
  alternates: { canonical: "/mass-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mass Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Calculate mass from density × volume or force ÷ gravity with multi-unit output.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MassCalculatorPage() {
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
        <span aria-current="page">Mass Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Mass Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="mass-calculator.html"
        mobileRailAtContentBreak>
        <MassCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Two ways to determine mass</h2>
            <p>
              Mass measures the amount of matter in an object (in kilograms or pounds-mass). Choose
              whether you know the object&apos;s density and volume, or its gravitational weight
              force and local gravity.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>From Density &amp; Volume</h3>
                  <p>Multiply uniform material density by total volume:</p>
                  <code>m = ρ × V</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>From Force &amp; Gravity</h3>
                  <p>Divide weight force (Newtons or lbf) by gravitational acceleration:</p>
                  <code>m = F ÷ g (Earth standard g = 9.80665 m/s²)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Force of 980.665 N on Earth</h2>
              <div className="example-equation">
                <span>F = 980.665 N · g = 9.80665 m/s²</span>
                <span>m = 980.665 ÷ 9.80665</span>
                <strong>100 kg (220.4623 lb)</strong>
              </div>
              <p>
                An object experiencing 980.665 Newtons of gravitational force on Earth has a mass
                of exactly 100 kilograms.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Density, volume, force, and gravity must be positive finite numbers.</li>
                <li>Uses exact CGPM standard Earth gravity (9.80665 m/s²).</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="mass-calculator.html" />

        <section className="seo-guide" aria-labelledby="mass-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MASS VS. WEIGHT GUIDE</p>
            <h2 id="mass-guide-heading">
              Why mass stays constant while weight changes with gravity
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related calculators</h3>
            <p>
              To calculate gravitational force from mass, use our{" "}
              <Link href="/weight-calculator.html">Weight Calculator</Link>. To solve for density or
              volume instead, try the{" "}
              <Link href="/density-calculator.html">Density Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between mass and weight?</summary>
                <p>
                  Mass (measured in kg) is an intrinsic property of matter that never changes.
                  Weight (measured in Newtons) is the gravitational force acting on that mass.
                </p>
              </details>
              <details>
                <summary>How is pounds-force (lbf) related to Newtons?</summary>
                <p>
                  One pound-force equals the force exerted by standard Earth gravity (9.80665 m/s²)
                  on one avoirdupois pound (0.45359237 kg), which is 4.4482216 N.
                </p>
              </details>
              <details>
                <summary>Can gravity be customized?</summary>
                <p>
                  Yes. Choose Earth, Moon, Mars, or select Custom to enter any positive
                  gravitational acceleration in m/s².
                </p>
              </details>
              <details>
                <summary>Is any data sent to a server?</summary>
                <p>
                  No. All calculations are executed locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
