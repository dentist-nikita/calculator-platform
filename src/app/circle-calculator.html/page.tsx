import type { Metadata } from "next";
import Link from "next/link";
import { CircleCalculator } from "@/components/circle-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Circle Calculator" },
  description:
    "Calculate the radius, diameter, circumference, and area of a circle from any one known measurement using exact Euclidean geometry formulas.",
  alternates: { canonical: "/circle-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Circle Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Solve radius, diameter, circumference, and area of a circle from any single known property.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CircleCalculatorPage() {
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
        <span aria-current="page">Circle Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Circle Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="circle-calculator.html"
        mobileRailAtContentBreak>
        <CircleCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Circle formulas from radius, diameter, circumference, or area</h2>
            <p>
              Every circle is uniquely determined by a single positive measurement. Once the radius
              is known, diameter, circumference, and area follow directly from π.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Diameter &amp; Radius</h3>
                  <p>Diameter is twice the radius, and radius is half the diameter:</p>
                  <code>D = 2r · r = D ÷ 2</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Circumference</h3>
                  <p>Circumference scales linearly with radius or diameter by π:</p>
                  <code>C = 2πr = πD · r = C ÷ (2π)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Area</h3>
                  <p>Area grows with the square of the radius:</p>
                  <code>A = πr² · r = √(A ÷ π)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Circle with radius r = 5 units</h2>
              <div className="example-equation">
                <span>D = 2 × 5 = 10</span>
                <span>C = 2π × 5 ≈ 31.4159</span>
                <strong>A = π × 5² ≈ 78.5398</strong>
              </div>
              <p>
                A circle of radius 5 has a diameter of 10, a circumference of 31.4159, and an area
                of 78.5398 square units.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Inputs must be finite positive numbers greater than 0 and at most 1e12.</li>
                <li>Uses IEEE 754 double-precision Math.PI (π ≈ 3.141592653589793).</li>
                <li>Linear outputs share your input unit; area is in square units.</li>
                <li>All calculations run locally in your browser; no inputs are stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="circle-calculator.html" />

        <section className="seo-guide" aria-labelledby="circle-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CIRCLE GEOMETRY GUIDE</p>
            <h2 id="circle-guide-heading">
              Understanding π, unit consistency, and related geometry tools
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Choosing the right starting measurement</h3>
            <p>
              In real-world projects—such as measuring pipes, wheels, or round tables—diameter or
              circumference is often easier to measure directly than radius. Select the parameter
              you measured in the mode picker above to avoid manual intermediate rounding. For
              partial circles (sectors) or ellipses, see our{" "}
              <Link href="/area-calculator.html">Area Calculator</Link>, or compute sphere and
              cylinder volumes in the <Link href="/volume-calculator.html">Volume Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I find the radius if I only know the area?</summary>
                <p>
                  Divide the area by π and take the square root: <code>r = √(A ÷ π)</code>. For
                  example, an area of 100 sq units gives a radius of approximately 5.6419 units.
                </p>
              </details>
              <details>
                <summary>What is the difference between circumference and area?</summary>
                <p>
                  Circumference is the linear distance around the outer edge of the circle (measured
                  in units like inches or meters), while area is the two-dimensional space enclosed
                  inside it (measured in square units).
                </p>
              </details>
              <details>
                <summary>Why does doubling the radius quadruple the area?</summary>
                <p>
                  Because area depends on <code>r²</code>. Replacing <code>r</code> with{" "}
                  <code>2r</code> yields <code>π(2r)² = 4πr²</code>, four times the original area.
                </p>
              </details>
              <details>
                <summary>What value of π does this calculator use?</summary>
                <p>
                  It uses full 64-bit IEEE 754 floating-point precision for π
                  (3.141592653589793) and rounds only for display.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
