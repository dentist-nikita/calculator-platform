import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { RoofingCalculator } from "@/components/roofing-calculator";

export const metadata: Metadata = {
  title: { absolute: "Roofing Calculator" },
  description:
    "Calculate sloped roof area from house footprint and roof pitch (X/12 or degrees), plus roofing squares, shingle bundles, waste allowance, and estimated cost.",
  alternates: { canonical: "/roofing-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Roofing Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate sloped roof area, roofing squares, shingle bundles, and material cost from house footprint and pitch or known roof area.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function RoofingCalculatorPage() {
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
        <span aria-current="page">Roofing Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Roofing Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="roofing-calculator.html"
        mobileRailAtContentBreak>
        <RoofingCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Roof pitch factor, squares &amp; bundles</h2>
            <p>
              Because a sloped roof covers more surface area than the flat footprint beneath it,
              roofing estimators multiply the horizontal footprint (including eaves) by a
              trigonometric pitch factor, then add a waste allowance for valleys, hips, and starter
              courses.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Pitch Multiplier</h3>
                  <p>
                    For a pitch of <code>X/12</code> (rise over 12-inch run), the slope multiplier
                    is <code>√(1 + (X / 12)²)</code>, or equivalently <code>1 / cos(θ)</code>.
                  </p>
                  <code>Roof Area = Footprint Area × √(1 + (Rise / 12)²)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Roofing Squares &amp; Shingle Bundles</h3>
                  <p>
                    In US roofing, 1 &ldquo;square&rdquo; equals 100 square feet. Standard
                    architectural asphalt shingles require 3 bundles per square, rounded up to the
                    next whole bundle.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>2,000 sq ft Base · 6/12 Pitch · 10% Waste</h2>
              <div className="example-equation">
                <span>2,000 × 1.1180</span>
                <span>× 1.10 waste</span>
                <strong>= 2,459.7 sq ft (74 bundles)</strong>
              </div>
              <p>
                A 6/12 pitch has a multiplier of 1.1180, yielding 2,236.1 net sq ft. Adding 10%
                waste gives 2,459.7 sq ft (24.60 squares), or 74 bundles at 3 bundles/square.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Eaves overhang expands an equivalent square footprint by 2 × eaves per side.</li>
                <li>Complex roofs with dormers, hips, and valleys often require 15% waste.</li>
                <li>Confirm bundle coverage on your shingle manufacturer&apos;s packaging.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="roofing-calculator.html" />

        <section className="seo-guide" aria-labelledby="roofing-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ROOFING ESTIMATION GUIDE</p>
            <h2 id="roofing-guide-heading">Understanding roof pitch, roofing squares, and waste factors</h2>
          </div>

          <div className="seo-guide__section">
            <h3>What is a roofing square?</h3>
            <p>
              A roofing square is a 10 ft × 10 ft area equal to 100 square feet. Contractors and
              suppliers quote shingles, underlayment, and labor per square. Most 3-tab and
              architectural asphalt shingles ship at 3 bundles per square (33.3 sq ft per bundle),
              though heavyweight designer shingles may require 4 or 5 bundles per square.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related home &amp; building calculators</h3>
            <p>
              Working on an interior or yard project too? Estimate flooring with our{" "}
              <Link href="/tile-calculator.html">Tile Calculator</Link>, HVAC capacity with our{" "}
              <Link href="/btu-calculator.html">BTU Calculator</Link>, or driveway stone with our{" "}
              <Link href="/gravel-calculator.html">Gravel Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How much waste should I add for a roofing project?</summary>
                <p>
                  Add 10% for simple gable roofs, and 12%–15% for hip roofs, steep pitches, or roofs
                  with multiple dormers and valleys.
                </p>
              </details>
              <details>
                <summary>How do I convert roof pitch (X/12) to degrees?</summary>
                <p>
                  Angle = arctan(rise ÷ 12). For example, a 6/12 pitch is arctan(0.5) ≈ 26.6°, and a
                  12/12 pitch is 45°.
                </p>
              </details>
              <details>
                <summary>What if I already know my sloped roof area?</summary>
                <p>
                  Switch to &ldquo;From Known Roof Area&rdquo; at the top of the calculator to enter
                  your measured surface area directly.
                </p>
              </details>
              <details>
                <summary>Do ridge caps and starter strips count in bundle estimates?</summary>
                <p>
                  Standard bundle counts cover the main roof field; order dedicated ridge-cap and
                  starter-strip bundles separately based on linear feet of eaves and ridges.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related housing &amp; building tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ◷
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse date, time, housing, conversion, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All roofing estimates run locally in your browser and are
          never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
