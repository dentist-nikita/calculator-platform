import type { Metadata } from "next";
import Link from "next/link";
import { RightTriangleCalculator } from "@/components/right-triangle-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Right Triangle Calculator" },
  description:
    "Solve a right triangle from any two known sides or angles for legs, hypotenuse, acute angles, area, perimeter, altitude, inradius, and circumradius.",
  alternates: { canonical: "/right-triangle-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Right Triangle Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Solve right triangle sides, angles, area, perimeter, and altitude from two known measurements.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RightTriangleCalculatorPage() {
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
        <span aria-current="page">Right Triangle Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Right Triangle Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="right-triangle-calculator.html"
        mobileRailAtContentBreak>
        <RightTriangleCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Right-triangle trigonometry &amp; geometry formulas</h2>
            <p>
              Because one angle is fixed at 90°, any two additional measurements (two sides, or one
              side and one acute angle) uniquely determine the entire right triangle.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Sides &amp; Pythagorean Theorem</h3>
                  <p>Legs a and b meet at 90° opposite hypotenuse c:</p>
                  <code>c = √(a² + b²) · a = c·sin(α) · b = c·cos(α)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Complementary Acute Angles</h3>
                  <p>The two acute angles always sum to 90° (π/2 radians):</p>
                  <code>α = arctan(a ÷ b) · β = 90° − α</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Area, Altitude &amp; Radii</h3>
                  <p>Derived from the legs and hypotenuse:</p>
                  <code>Area = ½ab · h = ab ÷ c · r = (a + b − c) ÷ 2 · R = c ÷ 2</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Hypotenuse c = 10, Angle α = 30°</h2>
              <div className="example-equation">
                <span>a = 10·sin(30°) = 5</span>
                <span>b = 10·cos(30°) ≈ 8.6603</span>
                <strong>β = 60° · Area ≈ 21.6506</strong>
              </div>
              <p>
                A 30-60-90 right triangle with hypotenuse 10 has legs 5 and 8.6603, perimeter
                23.6603, and circumradius 5.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Side lengths must be positive finite numbers up to 1e12.</li>
                <li>Acute angles must be strictly between 0° and 90° (0 and π/2 radians).</li>
                <li>Hypotenuse c must be strictly greater than either leg.</li>
                <li>Calculations run 100% locally in your browser; nothing is stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="right-triangle-calculator.html" />

        <section className="seo-guide" aria-labelledby="rt-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RIGHT TRIANGLE GUIDE</p>
            <h2 id="rt-guide-heading">
              Special right triangles, SOH-CAH-TOA, and related calculators
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Special right triangles: 30-60-90 and 45-45-90</h3>
            <p>
              Two classic right triangles appear frequently in carpentry, engineering, and
              trigonometry: a 45-45-90 triangle has equal legs and hypotenuse{" "}
              <code>a√2</code>, while a 30-60-90 triangle has sides in the ratio{" "}
              <code>1 : √3 : 2</code>. If you only need to solve a missing side from two known
              sides, you can also use our{" "}
              <Link href="/pythagorean-theorem-calculator.html">
                Pythagorean Theorem Calculator
              </Link>
              , or switch to the <Link href="/triangle-calculator.html">Triangle Calculator</Link>{" "}
              for oblique triangles.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why must the two acute angles sum to 90°?</summary>
                <p>
                  Interior angles of any triangle sum to 180°. Since the right angle is 90°, the
                  remaining two angles α and β must sum to <code>180° − 90° = 90°</code>.
                </p>
              </details>
              <details>
                <summary>What is the circumradius of a right triangle?</summary>
                <p>
                  By Thales&apos;s theorem, the hypotenuse of a right triangle is the diameter of its
                  circumscribed circle, so the circumradius is always exactly half the hypotenuse (
                  <code>R = c ÷ 2</code>).
                </p>
              </details>
              <details>
                <summary>How is the altitude h measured?</summary>
                <p>
                  The altitude <code>h = (a × b) ÷ c</code> is the perpendicular distance from the
                  90° vertex down to the hypotenuse.
                </p>
              </details>
              <details>
                <summary>Can I enter angles in radians?</summary>
                <p>
                  Yes. Toggle the angle unit selector between Degrees (°) and Radians (rad) at any
                  time.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
