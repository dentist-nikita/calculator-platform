import type { Metadata } from "next";
import Link from "next/link";
import { VolumeCalculator } from "@/components/volume-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Volume Calculator" },
  description:
    "Calculate the volume of a sphere, cone, cube, cylinder, rectangular tank, or capsule in m³, ft³, liters, and US gallons using exact NIST SP 811 conversions.",
  alternates: { canonical: "/volume-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Volume Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute 3D volume for spheres, cones, cubes, cylinders, rectangular tanks, and capsules in cubic units, liters, and US gallons.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function VolumeCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/math">Math</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Volume Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Volume Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="volume-calculator.html"
        mobileRailAtContentBreak>
        <VolumeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>3D solid volume formulas &amp; liquid capacity conversions</h2>
            <p>
              Select a 3D solid and enter its dimensions in a consistent linear unit. Volume is
              computed in cubic units and converted to cubic meters, cubic feet, liters, and US
              liquid gallons.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Sphere, Cube &amp; Rectangular Tank</h3>
                  <p>Symmetric and box-shaped solids:</p>
                  <code>Sphere: (4/3)πr³ · Cube: a³ · Rectangular Tank: l·w·h</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Cylinder, Cone &amp; Capsule</h3>
                  <p>Circular-cross-section solids (capsule combines a cylinder and two hemispheres):</p>
                  <code>Cylinder: πr²h · Cone: (1/3)πr²h · Capsule: πr²h + (4/3)πr³</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Liters &amp; US Gallons</h3>
                  <p>Exact NIST SP 811 liquid capacity conversions:</p>
                  <code>1 m³ = 1,000 L · 1 US gal = 3.785411784 L</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Sphere with radius r = 3 m</h2>
              <div className="example-equation">
                <span>V = (4/3) × π × 3³ = 36π</span>
                <span>V ≈ 113.0973 m³</span>
                <strong>113,097.34 L · 29,877.15 US gal</strong>
              </div>
              <p>
                A sphere of radius 3 meters holds 113.0973 cubic meters, equivalent to 113,097.34
                liters or 29,877.15 US gallons.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>All dimensions must be positive finite numbers up to 1e9.</li>
                <li>Capsule height h is the cylindrical midsection length (excluding the two hemispherical caps).</li>
                <li>Uses US liquid gallon (231 in³ = 3.785411784 L), not UK imperial gallon.</li>
                <li>All calculations run locally in your browser; nothing is stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="volume-calculator.html" />

        <section className="seo-guide" aria-labelledby="volume-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">3D VOLUME GUIDE</p>
            <h2 id="volume-guide-heading">
              Tank capacity, scaling laws, and surface area relationships
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Volume vs. surface area</h3>
            <p>
              Volume measures internal 3D capacity (cubic units), whereas surface area measures
              exterior area (square units)—useful for paint, insulation, or sheet metal. Compute
              exterior area in our{" "}
              <Link href="/surface-area-calculator.html">Surface Area Calculator</Link>, or flat
              2D shapes in the <Link href="/area-calculator.html">Area Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is a cone&apos;s volume one-third of a cylinder&apos;s?</summary>
                <p>
                  A cone with base radius <code>r</code> and height <code>h</code> has exactly
                  one-third the volume of a cylinder with the same base and height:{" "}
                  <code>(1/3)πr²h</code> vs. <code>πr²h</code>.
                </p>
              </details>
              <details>
                <summary>How many US gallons are in a cubic foot?</summary>
                <p>
                  One cubic foot (1,728 in³) equals <code>1,728 ÷ 231 ≈ 7.48052</code> US liquid
                  gallons.
                </p>
              </details>
              <details>
                <summary>In a capsule, is height h the total length or cylinder length?</summary>
                <p>
                  Here, <code>h</code> is the cylindrical midsection length, so total end-to-end
                  capsule length is <code>h + 2r</code>.
                </p>
              </details>
              <details>
                <summary>How does doubling all dimensions affect volume?</summary>
                <p>
                  Because volume scales with the cube of linear size, doubling every dimension
                  multiplies the volume by <code>2³ = 8</code>.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
