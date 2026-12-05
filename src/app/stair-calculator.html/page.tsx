import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { StairCalculator } from "@/components/stair-calculator";

export const metadata: Metadata = {
  title: { absolute: "Stair Calculator" },
  description:
    "Calculate stair riser height, number of steps, total run, stringer length, and stair angle with an IRC R311.7.5 residential code guideline check.",
  alternates: { canonical: "/stair-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Stair Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Compute staircase riser height, tread count, total run, diagonal stringer length, slope angle, and IRC R311.7.5 residential guideline checks.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function StairCalculatorPage() {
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
        <span aria-current="page">Stair Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Stair Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="stair-calculator.html"
        mobileRailAtContentBreak>
        <StairCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Stair rise, run &amp; stringer formulas</h2>
            <p>
              All dimensions are converted to inches using exact NIST SP 811 factors (1 ft = 12 in,
              1 in = 2.54 cm) before computing equal step risers, total horizontal run, and diagonal
              stringer length.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Number of Risers &amp; Actual Riser Height</h3>
                  <p>
                    In Auto mode, total rise is divided by your target riser height and rounded to
                    the nearest whole number of risers so every step has an identical height:
                  </p>
                  <code>Risers = round(Total Rise ÷ Target Riser) · Riser Height = Total Rise ÷ Risers</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Treads &amp; Total Run</h3>
                  <p>
                    Because the top riser typically lands flush with the upper floor, standard stairs
                    have one fewer tread than risers (<em>N − 1</em>). Multiply tread count by tread
                    depth for total horizontal run:
                  </p>
                  <code>Total Run = (Risers − 1) × Tread Depth</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Stringer Length &amp; Stair Angle</h3>
                  <p>
                    Stringer length is the right-triangle hypotenuse of total rise and total run,
                    while stair pitch angle is the inverse tangent of riser divided by tread depth:
                  </p>
                  <code>Stringer = √(Total Rise² + Total Run²) · Angle = atan(Riser ÷ Tread)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>9 ft (108 in) floor-to-floor · 10.5 in tread</h2>
              <div className="example-equation">
                <span>108 in ÷ 7.25 in ≈ 14.9 → 15 risers</span>
                <span>108 ÷ 15 = 7.20 in riser · 14 treads</span>
                <strong>Total Run = 147 in · Stringer = 182.41 in</strong>
              </div>
              <p>
                A 108-inch rise splits cleanly into 15 equal risers of 7.20 inches (7 3/16&quot;)
                and 14 treads of 10.5 inches, giving a 34.4° pitch that passes IRC R311.7.5.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  IRC R311.7.5 residential guidelines specify a maximum riser height of{" "}
                  <strong>7.75 in</strong> (7 3/4&quot;) and a minimum tread depth of{" "}
                  <strong>10 in</strong>.
                </li>
                <li>
                  Local municipal building codes may enforce stricter limits, nosing projections,
                  handrail heights, or minimum headroom (typically 6 ft 8 in / 80 in).
                </li>
                <li>
                  This calculator is for layout estimation only and does not replace structural
                  stringer engineering or local building-inspector approval.
                </li>
                <li>All measurements stay in your browser; nothing is stored or transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="stair-calculator.html" />

        <section className="seo-guide" aria-labelledby="stair-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">STAIRWAY DESIGN GUIDE</p>
            <h2 id="stair-guide-heading">
              Balancing riser height, tread depth, and IRC residential code limits
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Understanding IRC R311.7.5 &amp; Blondel&apos;s comfort rule</h3>
            <p>
              Under the International Residential Code (IRC R311.7.5), residential stairs must keep
              every riser at or below <strong>7.75 inches</strong> and every tread at or above{" "}
              <strong>10 inches</strong>, with no more than 3/8 inch variation between the largest
              and smallest step. For natural walking rhythm, architects also check Blondel&apos;s
              rule (<em>2 × Riser + Tread</em>), which ideally lands between <strong>24 and 25 inches</strong>.
              Pouring concrete steps? Estimate bag counts with our{" "}
              <Link href="/concrete-calculator.html">Concrete Calculator</Link> or measure landing
              areas with the{" "}
              <Link href="/square-footage-calculator.html">Square Footage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Flush top landing vs. including the top tread</h3>
            <p>
              When framing a staircase from a lower floor to an upper deck or second-story rim
              joist, the final step up lands directly on the upper floor surface—meaning a 15-riser
              staircase needs only <strong>14 treads</strong>. If your top tread is mounted one riser
              below the upper floor or you are laying out a freestanding step unit, check &ldquo;Include
              top tread in total run&rdquo; to include all <em>N</em> treads.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the ideal riser height and tread depth for home stairs?</summary>
                <p>
                  Most residential carpenters aim for a riser height around{" "}
                  <strong>7 to 7.5 inches</strong> and a tread depth of{" "}
                  <strong>10 to 11 inches</strong>. A 7.25-inch riser with a 10.5-inch tread gives
                  a comfortable 34.6° slope and a 25-inch Blondel sum.
                </p>
              </details>
              <details>
                <summary>How is stair stringer length calculated?</summary>
                <p>
                  Stringer length is the diagonal hypotenuse of Total Rise and Total Run:{" "}
                  <code>√(Total Rise² + Total Run²)</code>. Always order slightly longer lumber
                  (such as a 16 ft 2×12 for a 15.2 ft stringer) to allow for plumb and seat cuts.
                </p>
              </details>
              <details>
                <summary>Does total rise include finished flooring thickness?</summary>
                <p>
                  Yes. Measure from the <strong>finished</strong> lower floor surface to the{" "}
                  <strong>finished</strong> upper floor surface so the bottom and top risers match
                  all intermediate steps within code tolerance.
                </p>
              </details>
              <details>
                <summary>Do commercial or public stairs follow the same 7.75 in / 10 in rule?</summary>
                <p>
                  No. Commercial stairs under the International Building Code (IBC) typically require
                  risers between 4 and 7 inches and treads at least 11 inches deep. Always verify
                  applicable local codes with your building department.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related building &amp; measurement tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--amber" aria-hidden="true">❖</span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore concrete, square footage, voltage drop, and everyday calculators.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your stair dimensions are calculated locally in this
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
