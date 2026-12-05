import type { Metadata } from "next";
import Link from "next/link";
import { BtuCalculator } from "@/components/btu-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "BTU Calculator" },
  description:
    "Estimate room air conditioner cooling BTU/hr and general heating or cooling BTU requirements based on floor area, ceiling height, insulation, sun exposure, and climate.",
  alternates: { canonical: "/btu-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "BTU Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate recommended room AC BTU/hr, cooling tonnage, and general heating/cooling BTU capacity.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function BtuCalculatorPage() {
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
        <span aria-current="page">BTU Calculator</span>
      </nav>

      <h1 className="calculator-page__title">BTU Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="btu-calculator.html"
        mobileRailAtContentBreak>
        <BtuCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Room AC &amp; general HVAC BTU sizing</h2>
            <p>
              A British Thermal Unit (BTU) is the heat required to raise 1 pound of water by 1 °F.
              In HVAC sizing, capacity is measured in BTU per hour (BTU/hr), where 12,000 BTU/hr
              equals 1 ton of cooling.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Room AC Sizing (ENERGY STAR Baseline)</h3>
                  <p>
                    Starts from 20 BTU/hr per square foot (scaled for ceilings taller than 8 ft),
                    then adjusts for sun exposure (±10%), insulation (−10% / +15%), climate (±10%),
                    extra occupants (+600 BTU/hr above 2), and kitchen heat (+4,000 BTU/hr).
                  </p>
                  <code>Base BTU = Area (sq ft) × 20 × max(1, Height ft ÷ 8)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>General Heating / Cooling Load</h3>
                  <p>
                    Multiplies room volume (Width × Length × Height in cubic feet) by the desired
                    temperature change (°F) and an envelope insulation factor (0.10 to 0.18
                    BTU/ft³·°F).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>300 sq ft Kitchen · 8 ft Ceiling · 4 People · Sunny</h2>
              <div className="example-equation">
                <span>6,000 × 1.10</span>
                <span>+ 1,200 + 4,000</span>
                <strong>= 11,800 BTU/hr (0.98 tons)</strong>
              </div>
              <p>
                A 300 sq ft baseline (6,000 BTU/hr) increases 10% for heavy sun (6,600), adds 1,200
                BTU/hr for 2 extra occupants, and adds 4,000 BTU/hr for kitchen appliances.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Provides planning estimates; whole-home systems require an ASHRAE Manual J load calculation.</li>
                <li>1 ton of refrigeration = 12,000 BTU/hr ≈ 3.517 kW thermal.</li>
                <li>Oversized AC units short-cycle and leave indoor air humid.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="btu-calculator.html" />

        <section className="seo-guide" aria-labelledby="btu-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HVAC SIZING GUIDE</p>
            <h2 id="btu-guide-heading">Choosing the right BTU capacity without oversizing</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why bigger is not always better for air conditioners</h3>
            <p>
              An oversized air conditioner cools the room air too quickly and shuts off before it
              can remove indoor humidity, leaving the space feeling clammy. Matching BTU/hr to your
              room&apos;s actual square footage, ceiling height, and sun exposure improves comfort
              and lowers electricity use.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related home &amp; building tools</h3>
            <p>
              Planning other home improvement projects? Estimate shingles with our{" "}
              <Link href="/roofing-calculator.html">Roofing Calculator</Link>, flooring with our{" "}
              <Link href="/tile-calculator.html">Tile Calculator</Link>, or landscaping materials
              with our <Link href="/mulch-calculator.html">Mulch Calculator</Link> and{" "}
              <Link href="/gravel-calculator.html">Gravel Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How many BTU per square foot do I need for AC?</summary>
                <p>
                  A standard rule of thumb for 8-foot ceilings is about 20 BTU/hr per square foot,
                  adjusted for shade, sun, insulation, ceiling height, and kitchen heat.
                </p>
              </details>
              <details>
                <summary>How do I convert BTU/hr to HVAC tons?</summary>
                <p>
                  Divide BTU/hr by 12,000. For example, a 24,000 BTU/hr system is a 2-ton unit, and
                  a 36,000 BTU/hr system is a 3-ton unit.
                </p>
              </details>
              <details>
                <summary>Does ceiling height change BTU requirements?</summary>
                <p>
                  Yes. Higher ceilings increase the volume of air to condition. Ceilings above 8
                  feet scale the baseline cooling load proportionally.
                </p>
              </details>
              <details>
                <summary>Is this a replacement for an ASHRAE Manual J calculation?</summary>
                <p>
                  No. Use this tool for room AC selection and quick estimates; consult a licensed
                  HVAC contractor for a full Manual J load calculation before sizing central systems.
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
          <span aria-hidden="true">◎</span> All HVAC sizing calculations run locally in your
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
