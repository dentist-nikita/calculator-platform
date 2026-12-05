import type { Metadata } from "next";
import Link from "next/link";
import { TriangleCalculator } from "@/components/triangle-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Triangle Calculator" },
  description:
    "Solve SSS, SAS, ASA, and AAS triangles for all sides, angles, area, perimeter, altitudes, inradius, and circumradius with triangle inequality validation.",
  alternates: { canonical: "/triangle-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Triangle Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Solve SSS, SAS, ASA, and AAS triangles using the Law of Cosines, Law of Sines, and Heron's formula.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TriangleCalculatorPage() {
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
        <span aria-current="page">Triangle Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Triangle Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="triangle-calculator.html"
        mobileRailAtContentBreak>
        <TriangleCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Law of Cosines, Law of Sines &amp; Heron&apos;s formula</h2>
            <p>
              A Euclidean triangle is uniquely determined by three independent measurements (at
              least one side). Select SSS, SAS, ASA, or AAS to solve all remaining sides, angles,
              and geometric properties.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Law of Cosines (SSS &amp; SAS)</h3>
                  <p>Relates all three sides to one interior angle:</p>
                  <code>c² = a² + b² − 2ab·cos(C)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Law of Sines (ASA &amp; AAS)</h3>
                  <p>Relates each side to the sine of its opposite angle:</p>
                  <code>a ÷ sin(A) = b ÷ sin(B) = c ÷ sin(C)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Heron&apos;s Formula &amp; Radii</h3>
                  <p>Computes area from semiperimeter s = (a + b + c) ÷ 2:</p>
                  <code>K = √(s(s−a)(s−b)(s−c)) · r = K ÷ s · R = abc ÷ (4K)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>SSS triangle with sides 3, 4, and 5</h2>
              <div className="example-equation">
                <span>s = (3 + 4 + 5) ÷ 2 = 6</span>
                <span>K = √(6·3·2·1) = 6</span>
                <strong>Angles: 36.87°, 53.13°, 90°</strong>
              </div>
              <p>
                A 3-4-5 triangle has perimeter 12, area 6, inradius 1, circumradius 2.5, and
                interior angles 36.87°, 53.13°, and 90°.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Side lengths must satisfy the triangle inequality (a + b &gt; c, a + c &gt; b, b + c &gt; a).</li>
                <li>Interior angles must be positive and sum to less than 180° (π radians) for ASA/AAS.</li>
                <li>Ambiguous SSA cases are intentionally excluded to avoid two-solution confusion.</li>
                <li>All calculations run locally in your browser; no inputs are stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="triangle-calculator.html" />

        <section className="seo-guide" aria-labelledby="triangle-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TRIANGLE SOLVING GUIDE</p>
            <h2 id="triangle-guide-heading">
              Choosing SSS, SAS, ASA, or AAS and checking triangle feasibility
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Right triangles vs. general triangles</h3>
            <p>
              Every valid Euclidean triangle has interior angles summing to exactly 180° (π
              radians). If your triangle has a known 90° angle, our{" "}
              <Link href="/right-triangle-calculator.html">Right Triangle Calculator</Link> or{" "}
              <Link href="/pythagorean-theorem-calculator.html">
                Pythagorean Theorem Calculator
              </Link>{" "}
              lets you solve from just two inputs.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the triangle inequality theorem?</summary>
                <p>
                  The sum of the lengths of any two sides of a triangle must be strictly greater than
                  the length of the third side. If <code>a + b ≤ c</code>, the segments cannot
                  close into a triangle.
                </p>
              </details>
              <details>
                <summary>What is the difference between ASA and AAS?</summary>
                <p>
                  In ASA (Angle-Side-Angle), the known side lies directly between the two known
                  angles. In AAS (Angle-Angle-Side), the known side is opposite one of the known
                  angles rather than between them.
                </p>
              </details>
              <details>
                <summary>What are inradius and circumradius?</summary>
                <p>
                  The inradius (<code>r</code>) is the radius of the largest circle inscribed inside
                  the triangle; the circumradius (<code>R</code>) is the radius of the unique circle
                  passing through all three vertices.
                </p>
              </details>
              <details>
                <summary>Why is AAA not supported?</summary>
                <p>
                  Three angles alone determine a triangle&apos;s shape (similarity) but not its
                  size—infinitely many scaled triangles share the same three angles.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
