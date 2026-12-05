import type { Metadata } from "next";
import Link from "next/link";
import { SurfaceAreaCalculator } from "@/components/surface-area-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Surface Area Calculator" },
  description:
    "Calculate total and lateral surface area for a sphere, cone, cube, cylinder, or rectangular prism with instant m², ft², in², and cm² conversions.",
  alternates: { canonical: "/surface-area-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Surface Area Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute total and lateral surface area for spheres, cones, cubes, cylinders, and rectangular prisms.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SurfaceAreaCalculatorPage() {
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
        <span aria-current="page">Surface Area Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Surface Area Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="surface-area-calculator.html"
        mobileRailAtContentBreak>
        <SurfaceAreaCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>3D total &amp; lateral surface area formulas</h2>
            <p>
              Surface area is the sum of all exterior faces and curved surfaces of a 3D solid.
              For cones and cylinders, both total surface area and lateral (side-only) surface area
              are reported.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Sphere, Cube &amp; Rectangular Prism</h3>
                  <p>Closed solids without separate lateral vs. base distinctions:</p>
                  <code>Sphere: 4πr² · Cube: 6a² · Prism: 2(lw + lh + wh)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Cone &amp; Cylinder</h3>
                  <p>Sum of circular base area(s) and curved lateral surface:</p>
                  <code>Cone: πr² + πr√(r²+h²) · Cylinder: 2πr² + 2πrh</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Unit Conversions</h3>
                  <p>Exact NIST SP 811 squared length conversions:</p>
                  <code>1 ft² = 0.09290304 m² · 1 in² = 0.00064516 m²</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Cone with r = 3 m, h = 4 m</h2>
              <div className="example-equation">
                <span>Slant height l = √(3² + 4²) = 5 m</span>
                <span>Base = 9π · Lateral = 15π</span>
                <strong>Total SA = 24π ≈ 75.3982 m²</strong>
              </div>
              <p>
                A cone with base radius 3 m and height 4 m has a slant height of 5 m and a total
                surface area of 75.3982 m² (811.58 ft²).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>All dimensions must be positive finite numbers up to 1e12.</li>
                <li>Cylinder and cone totals assume closed solids (including circular bases).</li>
                <li>All inputs for a shape share the selected linear measurement unit.</li>
                <li>All calculations run locally in your browser; nothing is stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="surface-area-calculator.html" />

        <section className="seo-guide" aria-labelledby="sa-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SURFACE AREA GUIDE</p>
            <h2 id="sa-guide-heading">
              Lateral vs. total surface area and related 3D geometry tools
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>When you need lateral area vs. total area</h3>
            <p>
              If you are wrapping a label around a can or painting a cylindrical tank&apos;s side
              wall, you only need the <strong>lateral surface area</strong> (<code>2πrh</code> for a
              cylinder, <code>πrl</code> for a cone). If you need internal capacity instead of
              exterior wrapping, use our{" "}
              <Link href="/volume-calculator.html">Volume Calculator</Link>, or compute flat 2D
              regions in the <Link href="/area-calculator.html">Area Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is slant height on a cone?</summary>
                <p>
                  Slant height <code>l = √(r² + h²)</code> is the straight-line distance along the
                  cone&apos;s side from the base edge to the apex, calculated via the Pythagorean
                  theorem.
                </p>
              </details>
              <details>
                <summary>Why is a sphere&apos;s surface area 4πr²?</summary>
                <p>
                  Archimedes proved that a sphere&apos;s surface area equals the lateral surface
                  area of its circumscribing cylinder (<code>2πr × 2r = 4πr²</code>)—exactly four
                  times the area of its great circle.
                </p>
              </details>
              <details>
                <summary>How do I get open-top cylinder surface area?</summary>
                <p>
                  For a cylinder open at one end, subtract one base area (<code>πr²</code>), or add
                  half of the base area to the lateral area shown in the result caption.
                </p>
              </details>
              <details>
                <summary>How does scaling dimensions affect surface area?</summary>
                <p>
                  Surface area scales with the square of linear dimensions: doubling all sides of a
                  cube or prism multiplies its surface area by <code>2² = 4</code>.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
