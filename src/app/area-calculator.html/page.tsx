import type { Metadata } from "next";
import Link from "next/link";
import { AreaCalculator } from "@/components/area-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Area Calculator" },
  description:
    "Calculate the area of a rectangle, triangle, trapezoid, circle, sector, ellipse, or parallelogram with instant conversions between m², ft², yd², and in².",
  alternates: { canonical: "/area-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Area Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute 2D surface area for rectangles, triangles, trapezoids, circles, sectors, ellipses, and parallelograms.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AreaCalculatorPage() {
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
        <span aria-current="page">Area Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Area Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="area-calculator.html"
        mobileRailAtContentBreak>
        <AreaCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>2D Euclidean area formulas &amp; unit conversions</h2>
            <p>
              Select a 2D shape and your linear measurement unit. The calculator computes area in
              your chosen unit squared and converts it using exact NIST SP 811 factors.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Polygons (Rectangle, Triangle, Trapezoid, Parallelogram)</h3>
                  <p>Multiply base and perpendicular height (or average of parallel bases):</p>
                  <code>Rectangle: l·w · Triangle: ½bh · Trapezoid: ½(b₁+b₂)h · Parallelogram: bh</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Curved Shapes (Circle, Sector, Ellipse)</h3>
                  <p>Use π and radii (or semi-major/semi-minor axes for ellipses):</p>
                  <code>Circle: πr² · Sector: ½r²θ (rad) · Ellipse: πab</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Unit Conversions</h3>
                  <p>Exact international foot and yard conversions:</p>
                  <code>1 ft = 0.3048 m · 1 in = 0.0254 m · 1 yd = 0.9144 m</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Rectangle 10 m × 5 m</h2>
              <div className="example-equation">
                <span>Area = 10 × 5 = 50 m²</span>
                <span>Perimeter = 2(10 + 5) = 30 m</span>
                <strong>50 m² ≈ 538.1955 ft²</strong>
              </div>
              <p>
                A 10 m by 5 m rectangle encloses 50 square meters (538.20 square feet or 59.80
                square yards).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>All linear dimensions must be positive finite numbers up to 1e12.</li>
                <li>Sector angle must be &gt; 0 and ≤ 360° (or ≤ 2π radians).</li>
                <li>All inputs for a given shape share the selected measurement unit.</li>
                <li>All calculations run locally in your browser; nothing is stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="area-calculator.html" />

        <section className="seo-guide" aria-labelledby="area-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">2D AREA GUIDE</p>
            <h2 id="area-guide-heading">
              Choosing the right shape formula and moving to 3D surface area or volume
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>From 2D area to 3D geometry</h3>
            <p>
              2D area measures flat surface coverage. If you are solving a triangle from three
              sides (SSS) instead of base and height, use our{" "}
              <Link href="/triangle-calculator.html">Triangle Calculator</Link>. For 3D exterior
              wrapping or painting, try the{" "}
              <Link href="/surface-area-calculator.html">Surface Area Calculator</Link>, or compute
              3D capacity in the <Link href="/volume-calculator.html">Volume Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between a trapezoid&apos;s bases and height?</summary>
                <p>
                  The two bases (<code>b₁</code> and <code>b₂</code>) are the parallel sides of the
                  trapezoid, and the height (<code>h</code>) is the perpendicular distance between
                  them—not the slanted side length.
                </p>
              </details>
              <details>
                <summary>How are semi-major and semi-minor axes defined on an ellipse?</summary>
                <p>
                  They are half of the longest and shortest diameters of the ellipse, analogous to
                  the radius of a circle. When <code>a = b = r</code>, <code>πab</code> reduces to{" "}
                  <code>πr²</code>.
                </p>
              </details>
              <details>
                <summary>How does a sector&apos;s central angle affect its area?</summary>
                <p>
                  A sector&apos;s area is proportional to its central angle: a 90° sector is{" "}
                  <code>90/360 = 1/4</code> of the full circle&apos;s area.
                </p>
              </details>
              <details>
                <summary>Why is height perpendicular in triangles and parallelograms?</summary>
                <p>
                  Only the perpendicular height forms a 90° angle with the base; slanted side
                  lengths overestimate area unless multiplied by <code>sin(θ)</code>.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
