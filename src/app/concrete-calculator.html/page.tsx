import type { Metadata } from "next";
import Link from "next/link";
import { ConcreteCalculator } from "@/components/concrete-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Concrete Calculator" },
  description:
    "Calculate concrete volume in cubic yards, cubic feet, and cubic meters for slabs, footings, columns, curbs, and stairs, plus 40 lb, 60 lb, and 80 lb bag counts.",
  alternates: { canonical: "/concrete-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Concrete Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Estimate concrete volume in cubic yards, cubic feet, and cubic meters for slabs, columns, curbs, and stairs with waste factor and pre-mixed bag counts.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ConcreteCalculatorPage() {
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
        <span aria-current="page">Concrete Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Concrete Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="concrete-calculator.html"
        mobileRailAtContentBreak>
        <ConcreteCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Concrete volume &amp; bag-count formulas</h2>
            <p>
              Every dimension is converted to feet using exact NIST SP 811 factors (1 ft = 0.3048 m,
              1 yd = 3 ft, 1 yd³ = 27 ft³), multiplied by quantity and your waste allowance, then
              divided by standard dry-mix bag yields.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Slabs, Footings &amp; Walls</h3>
                  <p>
                    Multiply length, width, and thickness (in feet) by the number of identical
                    pours:
                  </p>
                  <code>Volume (ft³) = Length × Width × Thickness × Quantity</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Columns, Holes &amp; Round Footings</h3>
                  <p>
                    Uses cylinder volume from radius (<em>diameter ÷ 2</em>) and depth:
                  </p>
                  <code>Volume (ft³) = π × (Diameter ÷ 2)² × Depth × Quantity</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Curbs, Stairs &amp; Pre-Mixed Bags</h3>
                  <p>
                    Curb &amp; gutter sums the curb and flag cross-sections; stairs sum the
                    triangular step risers plus any top platform. Total volume with waste is divided
                    by 0.30 ft³ (40 lb), 0.45 ft³ (60 lb), or 0.60 ft³ (80 lb) and rounded up:
                  </p>
                  <code>Total Volume = Base × (1 + Waste % ÷ 100) · Bags = ceil(ft³ ÷ yield)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>10 ft × 10 ft × 4 in slab · 10% waste</h2>
              <div className="example-equation">
                <span>10 × 10 × (4 ÷ 12) = 33.33 ft³</span>
                <span>+ 10% waste = 36.67 ft³</span>
                <strong>= 1.36 yd³ (62 × 80 lb bags)</strong>
              </div>
              <p>
                A 100 sq ft patio at 4 inches thick needs 1.23 cubic yards net, or 1.36 cubic yards
                with 10% waste—equal to 62 bags of 80 lb mix or 82 bags of 60 lb mix.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Bag counts round up to whole bags based on standard US dry-mix yields (0.30,
                  0.45, and 0.60 ft³ per 40, 60, and 80 lb bag).
                </li>
                <li>
                  Structural foundations, load-bearing footings, and reinforced slabs should be
                  verified by a licensed contractor or structural engineer.
                </li>
                <li>
                  Mix-in-place yields vary slightly with water ratio and subgrade unevenness, so
                  including a 5%–10% waste factor is standard practice.
                </li>
                <li>All project dimensions stay in your browser; nothing is stored or sent.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="concrete-calculator.html" />

        <section className="seo-guide" aria-labelledby="concrete-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CONCRETE ESTIMATING GUIDE</p>
            <h2 id="concrete-guide-heading">
              Planning cubic yards, bag counts, and waste allowance for your pour
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Ready-mix truck delivery vs. pre-mixed bags</h3>
            <p>
              In the United States, ready-mix concrete trucks sell by the{" "}
              <strong>cubic yard</strong> (27 cubic feet). Small projects under roughly 1 cubic
              yard—such as setting fence posts, pouring a small pad, or building short steps—are
              often more economical with 60 lb or 80 lb pre-mixed bags. Larger driveways, patios,
              and garage slabs above 1.5–2 cubic yards are usually faster and more uniform with
              ready-mix delivery. Measure surface area first with our{" "}
              <Link href="/square-footage-calculator.html">Square Footage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why a 5%–10% waste factor prevents short pours</h3>
            <p>
              Excavated trenches and compacted gravel subbases are rarely dead-level to the quarter
              inch. A 10% <strong>Waste Factor (%)</strong> covers minor grade dips, form deflection,
              and leftover concrete in wheelbarrows or chutes—helping you avoid an expensive
              second delivery or cold joint mid-slab.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How many 80 lb bags of concrete are in 1 cubic yard?</summary>
                <p>
                  Because 1 cubic yard equals 27 cubic feet and one 80 lb bag yields about 0.60
                  cubic feet, 1 cubic yard requires 27 ÷ 0.60 = <strong>45 bags</strong> (before
                  waste).
                </p>
              </details>
              <details>
                <summary>How thick should a residential concrete slab be?</summary>
                <p>
                  Standard residential patios and sidewalks are typically poured at 4 inches thick,
                  while driveways and garage floors carrying vehicles are often 4 to 6 inches thick
                  with thicker perimeter edges. Always check local building codes.
                </p>
              </details>
              <details>
                <summary>Can I mix feet and inches in the same calculation?</summary>
                <p>
                  Yes. Every dimension field has its own unit selector (feet, inches, yards, meters,
                  or centimeters), so you can enter length in feet and slab thickness in inches
                  without manual conversion.
                </p>
              </details>
              <details>
                <summary>How does the Stairs mode calculate concrete volume?</summary>
                <p>
                  It sums the rectangular cross-sections beneath each step from step 1 to step{" "}
                  <em>N</em> using <em>N × (N + 1) ÷ 2</em>, plus any optional top landing platform,
                  assuming a solid concrete pour.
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
              <p>Explore square footage, date, age, tip, and everyday calculators.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your project dimensions are calculated locally in this
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
