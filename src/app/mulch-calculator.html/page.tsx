import type { Metadata } from "next";
import Link from "next/link";
import { MulchCalculator } from "@/components/mulch-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mulch Calculator" },
  description:
    "Calculate how many cubic yards, cubic feet, and 2-cu-ft bags of mulch you need based on bed area or dimensions and desired mulch depth, plus estimated cost.",
  alternates: { canonical: "/mulch-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mulch Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate mulch volume in cubic yards, cubic feet, cubic meters, and bags for garden and landscape beds.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function MulchCalculatorPage() {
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
        <span aria-current="page">Mulch Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Mulch Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="mulch-calculator.html"
        mobileRailAtContentBreak>
        <MulchCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Cubic yards, cubic feet &amp; bag counts</h2>
            <p>
              Bulk mulch is sold by the cubic yard (27 cubic feet), while bagged mulch is most
              commonly sold in 2-cubic-foot bags (13.5 bags per cubic yard). Multiply your bed
              area by the desired depth in feet, then divide by 27.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Volume in Cubic Yards</h3>
                  <p>
                    Convert depth in inches to feet (<code>inches ÷ 12</code>), multiply by square
                    footage to get cubic feet, and divide by 27.
                  </p>
                  <code>Cubic Yards = (Area sq ft × Depth in ÷ 12) ÷ 27</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Bagged Mulch Conversion</h3>
                  <p>
                    Total cubic feet is divided by your bag size (default 2 cu ft) and rounded up to
                    the nearest whole bag.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>324 sq ft Bed · 3 in Depth · 2 cu ft Bags</h2>
              <div className="example-equation">
                <span>324 × (3 / 12)</span>
                <span>= 81 cu ft ÷ 27</span>
                <strong>= 3.00 cu yd (41 bags)</strong>
              </div>
              <p>
                At 3 inches deep, 1 cubic yard covers 108 sq ft. Therefore, 324 sq ft requires 3.00
                cubic yards (81 cu ft), or 41 two-cubic-foot bags.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Recommended landscape mulch depth is 2–3 inches (4 inches max).</li>
                <li>Avoid piling mulch directly against tree trunks (&ldquo;mulch volcanoes&rdquo;).</li>
                <li>Bagged mulch is rounded up to whole bags; bulk is shown to 2 decimals.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="mulch-calculator.html" />

        <section className="seo-guide" aria-labelledby="mulch-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">LANDSCAPING &amp; MULCH GUIDE</p>
            <h2 id="mulch-guide-heading">How much area one cubic yard of mulch covers</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Coverage quick reference (1 cubic yard = 27 cu ft)</h3>
            <p>
              At <strong>2 inches deep</strong>, 1 cubic yard covers <strong>162 sq ft</strong>. At{" "}
              <strong>3 inches deep</strong>, 1 cubic yard covers <strong>108 sq ft</strong>. At{" "}
              <strong>4 inches deep</strong>, 1 cubic yard covers <strong>81 sq ft</strong>. Bulk
              delivery is usually more economical than bagged mulch once your project exceeds 2–3
              cubic yards (27–41 bags).
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related outdoor &amp; building tools</h3>
            <p>
              Installing stone paths or a gravel base? Use our{" "}
              <Link href="/gravel-calculator.html">Gravel Calculator</Link>. Working on interior or
              roofing projects? Try the <Link href="/tile-calculator.html">Tile Calculator</Link> or{" "}
              <Link href="/roofing-calculator.html">Roofing Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How many bags of mulch are in 1 cubic yard?</summary>
                <p>
                  Because 1 cubic yard equals 27 cubic feet, it takes 13.5 standard 2-cu-ft bags (or
                  9 three-cu-ft bags) to equal 1 cubic yard.
                </p>
              </details>
              <details>
                <summary>How deep should I spread mulch?</summary>
                <p>
                  Most horticulturists recommend 2 to 3 inches of organic mulch to suppress weeds
                  and retain soil moisture without suffocating plant roots.
                </p>
              </details>
              <details>
                <summary>Should I buy bulk mulch or bagged mulch?</summary>
                <p>
                  For small beds under 1–2 cubic yards, bags are cleaner and easier to transport. For
                  3+ cubic yards, bulk delivery typically saves 30%–50% per cubic yard.
                </p>
              </details>
              <details>
                <summary>Can I enter dimensions in feet or meters?</summary>
                <p>
                  Yes. Switch to &ldquo;Length × Width&rdquo; to enter bed dimensions in feet,
                  yards, inches, meters, or centimeters.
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
          <span aria-hidden="true">◎</span> All mulch volume calculations run locally in your
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
