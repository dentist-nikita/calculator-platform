import type { Metadata } from "next";
import Link from "next/link";
import { GravelCalculator } from "@/components/gravel-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Gravel Calculator" },
  description:
    "Calculate gravel, crushed stone, pea gravel, or sand volume in cubic yards and weight in US short tons, metric tonnes, and 50-lb bags for driveways and patios.",
  alternates: { canonical: "/gravel-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Gravel Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate gravel volume (cubic yards, cubic feet, cubic meters) and weight (short tons, pounds, bags) for rectangular, circular, or custom areas.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function GravelCalculatorPage() {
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
        <span aria-current="page">Gravel Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Gravel Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="gravel-calculator.html"
        mobileRailAtContentBreak>
        <GravelCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Aggregate volume &amp; tonnage</h2>
            <p>
              Bulk gravel and crushed stone are ordered by volume (cubic yards) or by weight (US
              short tons = 2,000 lb). Because aggregate settles when compacted, adding a 5%–10%
              compaction allowance helps ensure full coverage.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Volume with Compaction Allowance</h3>
                  <p>
                    Area (rectangular, circular <code>πr²</code>, or direct) is multiplied by depth
                    and <code>(1 + Waste%)</code>, then divided by 27 for cubic yards.
                  </p>
                  <code>Cubic Yards = (Area sq ft × Depth ft × (1 + Waste)) ÷ 27</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Weight Conversion by Material Density</h3>
                  <p>
                    Typical dry gravel weighs ~100 lb/ft³ (2,700 lb/cu yd or 1.35 tons/cu yd);
                    crushed stone is slightly denser at ~105 lb/ft³.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>20 ft × 10 ft Driveway · 3 in Depth · 0% Waste</h2>
              <div className="example-equation">
                <span>200 × 0.25 ft</span>
                <span>= 50 cu ft × 100 lb/ft³</span>
                <strong>= 1.85 cu yd (2.50 tons)</strong>
              </div>
              <p>
                50 cubic feet equals 1.85 cubic yards. At 100 lb/ft³, that weighs 5,000 lb, or 2.50
                US short tons (100 fifty-pound bags).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>1 US short ton = 2,000 lb; 1 metric tonne = 1,000 kg (2,204.62 lb).</li>
                <li>Moisture content and stone gradation can shift actual density by ±10%.</li>
                <li>Driveways typically need 4–6 inches of compacted base; walkways 2–3 inches.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="gravel-calculator.html" />

        <section className="seo-guide" aria-labelledby="gravel-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">AGGREGATE &amp; DRIVEWAY GUIDE</p>
            <h2 id="gravel-guide-heading">Converting cubic yards of gravel to tons and choosing depth</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How many tons are in a cubic yard of gravel?</h3>
            <p>
              Standard gravel weighs roughly <strong>1.35 to 1.45 US short tons per cubic yard</strong>{" "}
              (2,700–2,900 lb). Pea gravel is slightly lighter (~1.32 tons/cu yd), while dense
              crushed limestone or granite base can reach ~1.42 tons/cu yd.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related landscaping &amp; building tools</h3>
            <p>
              Estimating garden beds? Use our{" "}
              <Link href="/mulch-calculator.html">Mulch Calculator</Link>. Working on a patio or
              roof? Try the <Link href="/tile-calculator.html">Tile Calculator</Link> or{" "}
              <Link href="/roofing-calculator.html">Roofing Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How deep should gravel be for a driveway vs. a walkway?</summary>
                <p>
                  Walkways and patios typically use 2–3 inches of gravel over landscape fabric.
                  Driveways generally require 4–6 inches (often laid in two compacted layers).
                </p>
              </details>
              <details>
                <summary>Why add 5% to 10% for waste and compaction?</summary>
                <p>
                  Loose aggregate settles when tamped or driven over, and uneven subgrades consume
                  extra stone. A 5%–10% allowance prevents coming up short on delivery day.
                </p>
              </details>
              <details>
                <summary>Can I calculate gravel for a circular fire pit or patio?</summary>
                <p>
                  Yes. Select &ldquo;Circular Area&rdquo; at the top of the calculator and enter the
                  full diameter.
                </p>
              </details>
              <details>
                <summary>How many 50-lb bags of gravel equal 1 cubic yard?</summary>
                <p>
                  At 100 lb/ft³, 1 cubic yard (27 cu ft) weighs 2,700 lb, which equals{" "}
                  <strong>54 fifty-pound bags</strong>.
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
          <span aria-hidden="true">◎</span> All gravel volume and tonnage calculations run locally
          in your browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
