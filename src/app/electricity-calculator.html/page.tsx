import type { Metadata } from "next";
import Link from "next/link";
import { ElectricityCalculator } from "@/components/electricity-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Electricity Calculator" },
  description:
    "Calculate daily, monthly, and annual electricity consumption (kWh) and utility cost from appliance wattage, hours per day, and $/kWh rate.",
  alternates: { canonical: "/electricity-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Electricity Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Estimate electricity usage in kilowatt-hours (kWh) and daily, monthly, and annual energy costs.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ElectricityCalculatorPage() {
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
        <span aria-current="page">Electricity Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Electricity Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="electricity-calculator.html"
        mobileRailAtContentBreak>
        <ElectricityCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Kilowatt-hour (kWh) energy and cost formula</h2>
            <p>
              Electric utilities bill residential and commercial customers by the{" "}
              <strong>kilowatt-hour (kWh)</strong>—the energy consumed by a 1,000-watt (1 kW)
              appliance running for 1 hour.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Daily Energy (kWh)</h3>
                  <p>Convert watts to kilowatts and multiply by daily operating hours:</p>
                  <code>Daily kWh = (Watts ÷ 1,000) × Hours per Day</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Monthly &amp; Annual Energy</h3>
                  <p>Scale daily kWh by billing days per month (default 30) and 365 days/year:</p>
                  <code>Monthly kWh = Daily kWh × Days/Month · Annual kWh = Daily kWh × 365</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Electricity Cost</h3>
                  <p>Multiply kWh by your utility&apos;s energy rate ($/kWh):</p>
                  <code>Cost ($) = Energy (kWh) × Rate ($/kWh)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>1,000 W · 4 hrs/day · $0.16/kWh</h2>
              <div className="example-equation">
                <span>Daily: (1,000 ÷ 1,000) × 4 = 4.00 kWh ($0.64/day)</span>
                <span>Monthly (30 days): 4.00 × 30 = 120 kWh</span>
                <strong>Monthly Cost = $19.20 · Annual = $233.60</strong>
              </div>
              <p>
                Running a 1,500 W space heater for 8 hours/day at $0.16/kWh costs $57.60/month.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes constant average power draw during active operating hours.</li>
                <li>Cycling appliances (refrigerators, HVAC) draw peak watts only part of the time.</li>
                <li>Excludes fixed utility customer charges, demand fees, and time-of-use tiers.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="electricity-calculator.html" />

        <section className="seo-guide" aria-labelledby="electricity-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HOME ENERGY GUIDE</p>
            <h2 id="electricity-guide-heading">Estimating real-world appliance costs</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Finding your appliance wattage and utility rate</h3>
            <p>
              Check the nameplate label on the back or bottom of an appliance for watts (W). If only
              volts and amps are listed, multiply them together using our{" "}
              <Link href="/ohms-law-calculator.html">Ohms Law Calculator</Link>. Your marginal rate
              per kWh is printed on your monthly electric bill (the US residential average is
              roughly $0.16/kWh per EIA data).
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a kilowatt-hour (kWh)?</summary>
                <p>
                  One kilowatt-hour equals 1,000 watts of power sustained for 1 hour (3.6
                  megajoules). For example, ten 100 W bulbs running for 1 hour use 1 kWh.
                </p>
              </details>
              <details>
                <summary>Why is my refrigerator&apos;s actual usage lower than its nameplate?</summary>
                <p>
                  A refrigerator&apos;s compressor cycles on and off based on thermostat demand. Its
                  average continuous draw is typically 30%–45% of its peak compressor wattage.
                </p>
              </details>
              <details>
                <summary>Does this include fixed monthly utility fees?</summary>
                <p>
                  No. This calculator estimates the variable energy charge (kWh × $/kWh). Most
                  utility bills also include a flat monthly meter/service charge and local taxes.
                </p>
              </details>
              <details>
                <summary>How can I convert kW to W?</summary>
                <p>
                  Multiply kilowatts by 1,000 (1.5 kW = 1,500 W), or switch the unit selector beside
                  the Power Draw input to <strong>kW</strong>.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related electronics &amp; utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              ⚡
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore Ohm&apos;s Law, Resistor Color Codes, and Bandwidth tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated locally in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
