import type { Metadata } from "next";
import Link from "next/link";
import { SlopeCalculator } from "@/components/slope-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Slope Calculator" },
  description:
    "Calculate slope (m), angle of inclination, Euclidean distance, midpoint, and slope-intercept line equation (y = mx + b) from two coordinate points.",
  alternates: { canonical: "/slope-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Slope Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute line slope, angle, distance, midpoint, and line equation from two points, including vertical-line handling.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SlopeCalculatorPage() {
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
        <span aria-current="page">Slope Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Slope Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="slope-calculator.html"
        mobileRailAtContentBreak>
        <SlopeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Two-point slope, angle &amp; line equation formulas</h2>
            <p>
              Given two distinct Cartesian points (x₁, y₁) and (x₂, y₂), the slope measures the
              rate of vertical change (rise) per unit of horizontal change (run).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Slope (m) &amp; Angle (θ)</h3>
                  <p>Divide the change in y by the change in x when Δx ≠ 0:</p>
                  <code>m = (y₂ − y₁) ÷ (x₂ − x₁) · θ = arctan(m)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Slope-Intercept Equation</h3>
                  <p>Solve for the y-intercept b using either point:</p>
                  <code>b = y₁ − m·x₁ · y = mx + b</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Distance &amp; Midpoint</h3>
                  <p>Segment length and center coordinate between the two points:</p>
                  <code>d = √(Δx² + Δy²) · Midpoint = ((x₁+x₂)/2, (y₁+y₂)/2)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Points (1, 2) and (4, 8)</h2>
              <div className="example-equation">
                <span>m = (8 − 2) ÷ (4 − 1) = 6 ÷ 3 = 2</span>
                <span>θ = arctan(2) ≈ 63.43°</span>
                <strong>Equation: y = 2x</strong>
              </div>
              <p>
                The line through (1, 2) and (4, 8) has slope 2, angle 63.43°, distance 6.7082,
                midpoint (2.5, 5), and equation y = 2x.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Requires two distinct Cartesian points; identical points are rejected.</li>
                <li>Vertical lines (x₁ = x₂) have undefined slope, 90° angle, and equation x = x₁.</li>
                <li>Horizontal lines (y₁ = y₂) have slope 0, 0° angle, and equation y = y₁.</li>
                <li>All calculations run locally in your browser; no inputs are stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="slope-calculator.html" />

        <section className="seo-guide" aria-labelledby="slope-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SLOPE &amp; LINEAR EQUATIONS GUIDE</p>
            <h2 id="slope-guide-heading">
              Interpreting positive, negative, zero, and undefined slopes
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>What slope tells you about a line</h3>
            <p>
              A positive slope rises from left to right, a negative slope falls from left to right,
              and a zero slope is flat (horizontal). When both points share the same x-coordinate,
              the run is zero—division by zero is undefined, producing a vertical line{" "}
              <code>x = c</code>. For 3D or geographic Earth distances, use our{" "}
              <Link href="/distance-calculator.html">Distance Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is the slope of a vertical line undefined?</summary>
                <p>
                  Because <code>x₂ − x₁ = 0</code>, the slope formula requires dividing by zero,
                  which is mathematically undefined. The line equation simplifies to{" "}
                  <code>x = x₁</code>.
                </p>
              </details>
              <details>
                <summary>What is the difference between slope and angle of inclination?</summary>
                <p>
                  Slope is the ratio <code>rise / run</code>, whereas the angle of inclination is{" "}
                  <code>arctan(m)</code> measured in degrees from the positive x-axis (from -90° to
                  +90°).
                </p>
              </details>
              <details>
                <summary>Does the order of Point 1 and Point 2 change the slope?</summary>
                <p>
                  No. Swapping Point 1 and Point 2 negates both Δy and Δx, so the negative signs
                  cancel and the slope remains identical.
                </p>
              </details>
              <details>
                <summary>How do I convert slope to percent grade?</summary>
                <p>
                  Multiply the slope by 100. For example, a slope of 0.08 (8 ft rise per 100 ft
                  run) equals an 8% grade.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
