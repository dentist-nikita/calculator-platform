import type { Metadata } from "next";
import Link from "next/link";
import { FuelCostCalculator } from "@/components/fuel-cost-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Fuel Cost Calculator" },
  description:
    "Estimate trip fuel cost, total gallons or liters required, cost per mile or kilometer, and per-passenger split across MPG, L/100 km, and km/L.",
  alternates: { canonical: "/fuel-cost-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Fuel Cost Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Trip fuel cost and consumption calculator supporting miles/km, MPG, L/100 km, km/L, round trips, and passenger cost splitting.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function FuelCostCalculatorPage() {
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
        <span aria-current="page">Fuel Cost Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Fuel Cost Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="fuel-cost-calculator.html"
        mobileRailAtContentBreak>
        <FuelCostCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How trip fuel consumption &amp; cost are calculated</h2>
            <p>
              Whether you measure distance in miles or kilometers and fuel economy in MPG, L/100 km,
              or km/L, the calculator converts everything using exact NIST unit definitions before
              multiplying by your fuel price.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Effective Distance &amp; Unit Conversion</h3>
                  <p>
                    If <strong>Round Trip</strong> is checked, distance doubles. Miles and
                    kilometers convert via the exact international mile:{" "}
                    <code>1 mile = 1.609344 km</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Fuel Volume Required</h3>
                  <p>
                    For <strong>MPG</strong>, <code>Gallons = Miles ÷ MPG</code>. For{" "}
                    <strong>L/100 km</strong>, <code>Liters = (km ÷ 100) × Efficiency</code>. For{" "}
                    <strong>km/L</strong>, <code>Liters = km ÷ Efficiency</code>. Gallons and liters
                    convert via <code>1 US gal = 3.785411784 L</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Total Trip Cost &amp; Passenger Split</h3>
                  <p>
                    Multiply the fuel volume matching your price unit (gallons or liters) by the
                    fuel price, then divide by the number of passengers:
                  </p>
                  <code>Total Cost = Fuel × Price · Per Person = Total Cost ÷ Passengers</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>300 miles · 25 MPG · $3.50 / gal</h2>
              <div className="example-equation">
                <span>Fuel Needed = 12.00 gal (45.42 L)</span>
                <span>$0.14 / mile · $0.087 / km</span>
                <strong>Trip Cost = $42.00</strong>
              </div>
              <p>
                Enabling Round Trip doubles the trip to 600 miles (24.00 gallons, $84.00 total), and
                splitting across 4 passengers brings the cost to $21.00 per person.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses US liquid gallons (3.785411784 L), not Imperial gallons (4.54609 L).</li>
                <li>Supports distances up to 1,000,000 miles/km, efficiency up to 1,000, fuel prices up to $1,000, and 1–20 passengers.</li>
                <li>Assumes constant fuel efficiency; real-world MPG varies with highway speed, terrain, cargo weight, and A/C use.</li>
                <li>Calculations run locally in your browser; no trip details are sent to any server.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="fuel-cost-calculator.html" />

        <section className="seo-guide" aria-labelledby="fuel-cost-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ROAD TRIP GUIDE</p>
            <h2 id="fuel-cost-guide-heading">Estimating gas budgets and carpool splits accurately</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Mixing US and metric units seamlessly</h3>
            <p>
              Planning a cross-border drive between the US, Canada, or Mexico? You can enter{" "}
              <strong>Trip Distance</strong> in miles, <strong>Fuel Efficiency</strong> in L/100 km,
              and <strong>Fuel Price</strong> per liter—or any other combination. All unit
              conversions happen automatically behind the scenes using exact NIST constants.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>City vs. highway MPG for road trips</h3>
            <p>
              Your vehicle&apos;s window sticker lists separate city, highway, and combined MPG
              ratings. For interstate highway trips, use your highway MPG (or slightly below it if
              driving over 70 mph or carrying roof cargo); for daily commuting, use your combined or
              city MPG.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related travel, auto, and splitting tools</h3>
            <p>
              Evaluating the total cost of owning or financing a vehicle? Check monthly payments in
              the <Link href="/auto-loan-calculator.html">Auto Loan Calculator</Link>. For
              splitting restaurant stops along the way, use the{" "}
              <Link href="/tip-calculator.html">Tip Calculator</Link>, or plan trip dates and
              durations with the <Link href="/date-calculator.html">Date Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does this calculator use US gallons or UK Imperial gallons?</summary>
                <p>
                  It uses the standard US liquid gallon (3.785411784 liters) for both MPG and
                  price-per-gallon calculations.
                </p>
              </details>
              <details>
                <summary>How do I convert MPG to L/100 km?</summary>
                <p>
                  Divide 235.214583 by the US MPG value (for example, 25 MPG equals about 9.41 L/100
                  km). You can also just select your preferred unit directly in the calculator.
                </p>
              </details>
              <details>
                <summary>Where do I find Round Trip and Passenger Split options?</summary>
                <p>
                  Click the <strong>Round trip &amp; passenger split</strong> expandable section
                  below the main inputs to double the distance for a return trip or divide the fuel
                  bill among 1 to 20 riders.
                </p>
              </details>
              <details>
                <summary>Does fuel cost include tolls, parking, or vehicle depreciation?</summary>
                <p>
                  No. This tool estimates direct fuel expense only. For IRS-style total operating
                  cost, remember to budget separately for tolls, maintenance, tires, and
                  depreciation.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related everyday tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ◷
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse date, time, GPA, tipping, conversion, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your trip and fuel inputs are calculated locally in
          this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
