import type { Metadata } from "next";
import Link from "next/link";
import { PythagoreanTheoremCalculator } from "@/components/pythagorean-theorem-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Pythagorean Theorem Calculator" },
  description:
    "Solve for leg a, leg b, or hypotenuse c of a right triangle using the Pythagorean theorem, plus area, perimeter, altitude, and interior angles.",
  alternates: { canonical: "/pythagorean-theorem-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pythagorean Theorem Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Calculate an unknown leg or hypotenuse of a right triangle using a² + b² = c², with area, perimeter, and angles.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PythagoreanTheoremCalculatorPage() {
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
        <span aria-current="page">Pythagorean Theorem Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Pythagorean Theorem Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="pythagorean-theorem-calculator.html"
        mobileRailAtContentBreak>
        <PythagoreanTheoremCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Right-triangle side &amp; property formulas</h2>
            <p>
              In any Euclidean right triangle, the square of the hypotenuse (c, opposite the 90°
              angle) equals the sum of the squares of the two legs (a and b).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Solve for Hypotenuse (c)</h3>
                  <p>When both legs a and b are known:</p>
                  <code>c = √(a² + b²)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Solve for a Leg (a or b)</h3>
                  <p>When the hypotenuse c and one leg are known (requires c &gt; known leg):</p>
                  <code>a = √(c² − b²) · b = √(c² − a²)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Area, Altitude &amp; Angles</h3>
                  <p>Derived directly from the three sides:</p>
                  <code>Area = ½ab · h = ab ÷ c · α = arctan(a ÷ b)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>3-4-5 right triangle (a = 3, b = 4)</h2>
              <div className="example-equation">
                <span>c = √(3² + 4²) = √25 = 5</span>
                <span>Area = ½(3)(4) = 6</span>
                <strong>Perimeter = 3 + 4 + 5 = 12</strong>
              </div>
              <p>
                With legs 3 and 4, the hypotenuse is exactly 5, area is 6 square units, perimeter is
                12 units, and angles are 36.87° and 53.13°.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Applies strictly to Euclidean right triangles (one 90° angle).</li>
                <li>All side lengths must be positive finite numbers up to 1e12.</li>
                <li>When solving for a leg, the hypotenuse c must be strictly greater than the known leg.</li>
                <li>Calculations run 100% locally in your browser; nothing is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="pythagorean-theorem-calculator.html" />

        <section className="seo-guide" aria-labelledby="pyth-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PYTHAGOREAN THEOREM GUIDE</p>
            <h2 id="pyth-guide-heading">
              Practical uses, Pythagorean triples, and related triangle tools
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>When to use this tool vs. the Right Triangle or Triangle Calculator</h3>
            <p>
              Use this calculator when you know two side lengths of a right triangle and want the
              third side immediately. If you instead know one side and an acute angle (or area/altitude),
              use the <Link href="/right-triangle-calculator.html">Right Triangle Calculator</Link>.
              For general non-right triangles, use the{" "}
              <Link href="/triangle-calculator.html">Triangle Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a Pythagorean triple?</summary>
                <p>
                  A Pythagorean triple is a set of three positive integers (a, b, c) that satisfy{" "}
                  <code>a² + b² = c²</code>, such as (3, 4, 5), (5, 12, 13), (8, 15, 17), and (7,
                  24, 25).
                </p>
              </details>
              <details>
                <summary>Why must the hypotenuse c be longer than either leg?</summary>
                <p>
                  Because <code>c² = a² + b²</code> and both legs are positive,{" "}
                  <code>c² &gt; a²</code> and <code>c² &gt; b²</code>, so c must always be the
                  longest side of a right triangle.
                </p>
              </details>
              <details>
                <summary>Does the Pythagorean theorem work in 3D or on coordinates?</summary>
                <p>
                  Yes—in 2D and 3D coordinate geometry, Euclidean distance is a direct extension of
                  the Pythagorean theorem. Try our{" "}
                  <Link href="/distance-calculator.html">Distance Calculator</Link> for coordinate
                  pairs.
                </p>
              </details>
              <details>
                <summary>How is the altitude to the hypotenuse calculated?</summary>
                <p>
                  Since area equals both <code>½ab</code> and <code>½ch</code>, the perpendicular
                  altitude from the right angle to the hypotenuse is <code>h = (a × b) ÷ c</code>.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
