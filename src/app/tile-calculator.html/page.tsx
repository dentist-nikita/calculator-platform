import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { TileCalculator } from "@/components/tile-calculator";

export const metadata: Metadata = {
  title: { absolute: "Tile Calculator" },
  description:
    "Calculate exact tile count, boxes needed, grout gap adjustment, waste allowance, and estimated project cost for floor, wall, and backsplash tiling.",
  alternates: { canonical: "/tile-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Tile Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Estimate floor and wall tiles, boxes, waste allowance, and cost with grout joint spacing.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function TileCalculatorPage() {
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
        <span aria-current="page">Tile Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Tile Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="tile-calculator.html"
        mobileRailAtContentBreak>
        <TileCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Tile area, grout spacing &amp; box rounding</h2>
            <p>
              To avoid running short mid-installation, tile counts must account for both the grout
              joint width between tiles and a waste allowance for perimeter cuts, outlets, and
              breakage.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Effective Tile Footprint</h3>
                  <p>
                    Each tile occupies its own length and width plus one grout joint along each
                    axis: <code>(Tile L + Gap) × (Tile W + Gap)</code>.
                  </p>
                  <code>Net Tiles = ⌈Total Area ÷ ((L + Gap) × (W + Gap))⌉</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Waste &amp; Whole-Box Rounding</h3>
                  <p>
                    The net count is multiplied by <code>(1 + Waste%)</code> and rounded up to whole
                    tiles, then divided by tiles per box and rounded up to whole boxes.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>12 ft × 10 ft Room · 12×12 in Tiles · 10% Waste</h2>
              <div className="example-equation">
                <span>120 sq ft</span>
                <span>× 1.10 waste</span>
                <strong>= 132 tiles (11 boxes of 12)</strong>
              </div>
              <p>
                A 120 sq ft floor uses 120 net 12×12 in tiles. Adding 10% waste gives 132 tiles,
                which equals 11 full boxes of 12 tiles.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Use 10% waste for straight grid layouts; 15% for diagonal or herringbone patterns.</li>
                <li>Actual nominal tile sizes (e.g. 12×12) may measure slightly smaller (11.75 in).</li>
                <li>Order all boxes from the same dye lot / caliber batch.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="tile-calculator.html" />

        <section className="seo-guide" aria-labelledby="tile-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TILING PLANNING GUIDE</p>
            <h2 id="tile-guide-heading">Sizing grout joints, waste allowances, and tile boxes</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How much tile waste should you order?</h3>
            <p>
              Standard rectangular rooms with straight-lay patterns typically need 10% extra tile.
              Rooms with alcoves, angled walls, or diagonal/herringbone layouts generate more
              off-cuts and generally require 15% waste. Keeping 2–3 spare tiles from the same lot
              also helps with future repairs.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related home &amp; building tools</h3>
            <p>
              Planning other renovations? Calculate shingles with our{" "}
              <Link href="/roofing-calculator.html">Roofing Calculator</Link>, HVAC capacity with
              our <Link href="/btu-calculator.html">BTU Calculator</Link>, or outdoor stone and bed
              materials with our <Link href="/gravel-calculator.html">Gravel Calculator</Link> and{" "}
              <Link href="/mulch-calculator.html">Mulch Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does grout gap significantly reduce the number of tiles needed?</summary>
                <p>
                  For large-format tiles (12×12 in or 24×24 in) with a 1/8-inch (0.125 in) joint,
                  grout reduces tile count by about 1%–2%. For small mosaic tiles, grout joints can
                  account for 5%–10% of the surface area.
                </p>
              </details>
              <details>
                <summary>What if I already know the total square footage?</summary>
                <p>
                  Click &ldquo;Total Area&rdquo; at the top of the calculator to enter square feet,
                  square meters, or square yards directly.
                </p>
              </details>
              <details>
                <summary>Can I mix metric tiles (cm) with imperial room dimensions (ft)?</summary>
                <p>
                  Yes. Every length field has its own unit selector, and all dimensions are
                  converted to a common unit before calculating.
                </p>
              </details>
              <details>
                <summary>How do I estimate cost per box vs. per square foot?</summary>
                <p>
                  Expand &ldquo;Grout gap, waste factor, box size &amp; cost&rdquo; and choose
                  &ldquo;/ box&rdquo;, &ldquo;/ tile&rdquo;, &ldquo;/ sq ft&rdquo;, or
                  &ldquo;/ sq m&rdquo; next to the optional price field.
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
          <span aria-hidden="true">◎</span> Your project dimensions stay in this browser and are
          never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
