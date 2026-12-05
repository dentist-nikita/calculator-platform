import type { Metadata } from "next";
import Link from "next/link";
import { SquareFootageCalculator } from "@/components/square-footage-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Square Footage Calculator" },
  description:
    "Calculate square footage, square yards, square meters, and acres for rectangles, circles, triangles, and multi-room floor plans, plus optional cost per sq ft.",
  alternates: { canonical: "/square-footage-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Square Footage Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Compute area in sq ft, sq yd, sq m, and acres for rectangles, circles, triangles, and multi-room layouts with optional material cost.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SquareFootageCalculatorPage() {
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
        <span aria-current="page">Square Footage Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Square Footage Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="square-footage-calculator.html"
        mobileRailAtContentBreak>
        <SquareFootageCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Area &amp; unit-conversion formulas</h2>
            <p>
              All dimensions are converted to feet using exact NIST SP 811 factors (1 ft = 0.3048 m,
              1 yd = 3 ft, 12 in = 1 ft), then area is expressed in sq ft, sq yd, sq m, and acres.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Rectangle &amp; Multi-Room</h3>
                  <p>
                    Multiply length by width (in feet) and quantity. Multi-Room sums up to 12
                    separate rectangular spaces:
                  </p>
                  <code>Area (ft²) = Length × Width × Quantity</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Circle &amp; Triangle</h3>
                  <p>
                    Circle uses half the diameter as radius; triangle uses half the base times
                    perpendicular height:
                  </p>
                  <code>Circle: π × (Diameter ÷ 2)² · Triangle: 0.5 × Base × Height</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Unit Conversions &amp; Material Cost</h3>
                  <p>
                    Divide sq ft by 9 for square yards, multiply by 0.09290304 for square meters,
                    divide by 43,560 for acres, and multiply by optional price per sq ft:
                  </p>
                  <code>Total Cost = Area (ft²) × Price per sq ft</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>20 ft × 15 ft room · $4.50 / sq ft</h2>
              <div className="example-equation">
                <span>20 ft × 15 ft = 300 ft²</span>
                <span>33.33 yd² · 27.87 m²</span>
                <strong>= $1,350.00 material cost</strong>
              </div>
              <p>
                A 20-by-15-foot living room covers 300 sq ft (33.33 sq yd or 27.87 sq m). At $4.50
                per sq ft for flooring, estimated material cost is $1,350.00 before waste.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Exact conversions: 1 yd² = 9 ft², 1 ft² = 0.09290304 m², 1 acre = 43,560 ft².
                </li>
                <li>
                  Multi-Room mode supports 1 to 12 rooms with mixed length units (feet, inches,
                  yards, or meters).
                </li>
                <li>
                  Flooring, tile, and turf orders typically need an extra 5%–10% waste allowance for
                  cuts and pattern matching.
                </li>
                <li>All measurements stay in your browser; nothing is transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="square-footage-calculator.html" />

        <section className="seo-guide" aria-labelledby="sqft-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SQUARE FOOTAGE GUIDE</p>
            <h2 id="sqft-guide-heading">
              Measuring irregular rooms, estimating flooring, and planning pours
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Breaking L-shaped or open floor plans into rectangles</h3>
            <p>
              Most real rooms are not a single simple rectangle. Switch to{" "}
              <strong>Multi-Room / Area</strong> mode to break an L-shaped living/dining area,
              hallway, or closet into separate rectangles and total them automatically—even if one
              alcove was measured in inches and the main room in feet.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Estimating material budgets and concrete slabs</h3>
            <p>
              Enter an optional <strong>Price per sq ft ($)</strong> to estimate flooring, carpet,
              paint, or sod budgets immediately. If your project involves pouring a patio, sidewalk,
              or foundation over that area, take your dimensions to our{" "}
              <Link href="/concrete-calculator.html">Concrete Calculator</Link> to add slab
              thickness and compute cubic yards and bag counts.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I convert square feet to square yards?</summary>
                <p>
                  Divide square feet by <strong>9</strong> (since 1 yard = 3 feet, 1 sq yd = 3 × 3 =
                  9 sq ft). For example, 300 sq ft equals 33.33 sq yd.
                </p>
              </details>
              <details>
                <summary>How many square feet are in an acre?</summary>
                <p>
                  One acre is exactly <strong>43,560 square feet</strong> (roughly a 208.7 ft ×
                  208.7 ft square).
                </p>
              </details>
              <details>
                <summary>Should I add extra square footage when buying flooring or tile?</summary>
                <p>
                  Yes. Most installers recommend ordering 5%–10% extra for straight layouts and
                  10%–15% extra for diagonal or patterned tile to cover edge cuts and breakage.
                </p>
              </details>
              <details>
                <summary>Can I mix feet and inches when measuring a room?</summary>
                <p>
                  Yes. Each dimension has its own unit selector (feet, inches, yards, or meters), or
                  you can enter fractional feet such as <code>12.5</code> for 12 ft 6 in.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related everyday &amp; building tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--amber" aria-hidden="true">❖</span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore concrete, date, age, tip, and everyday calculators.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your room dimensions and pricing are calculated locally
          in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
