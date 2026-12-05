import type { Metadata } from "next";
import Link from "next/link";
import { GasMileageCalculator } from "@/components/gas-mileage-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Gas Mileage Calculator" },
  description:
    "Calculate gas mileage in MPG (US & Imperial), L/100km, and km/L from odometer readings or trip distance, plus fuel cost per mile.",
  alternates: { canonical: "/gas-mileage-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Gas Mileage Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Fuel economy calculator converting odometer distance and fuel volume into MPG, L/100km, km/L, and cost per mile.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function GasMileageCalculatorPage() {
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
        <span aria-current="page">Gas Mileage Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Gas Mileage Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="gas-mileage-calculator.html"
        mobileRailAtContentBreak>
        <GasMileageCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Measuring real-world fuel economy</h2>
            <p>
              The most accurate way to measure vehicle fuel economy is the full-tank fill-up method:
              reset your trip odometer or note your odometer reading when filling the tank, drive
              normally, and divide the distance traveled by the fuel needed to refill.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>US Miles Per Gallon (MPG)</h3>
                  <p>
                    Divide miles driven since your last fill-up by the US gallons added to return
                    the tank to full:
                  </p>
                  <code>MPG = (Current Odometer − Previous Odometer) ÷ Fuel Added (gal)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Metric L/100km &amp; km/L</h3>
                  <p>
                    Using exact international definitions (1 mi = 1.609344 km, 1 US gal = 3.785411784
                    L), L/100km equals 235.2146 ÷ MPG (US).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fuel Cost Per Mile</h3>
                  <p>
                    When you enter an optional price per gallon or liter, the calculator computes
                    total fill-up cost, cost per mile, and cost per 100 km.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>12,000 → 12,360 mi · 15 gal at $3.50/gal</h2>
              <div className="example-equation">
                <span>Distance = 360 mi</span>
                <span>Fuel = 15 gal</span>
                <strong>= 24.00 MPG ($0.146/mi)</strong>
              </div>
              <p>
                24.00 US MPG equals 9.80 L/100km (10.20 km/L) and $52.50 in total fuel cost.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes the tank is filled to the same shutoff level on both fill-ups.</li>
                <li>Current odometer must exceed previous odometer.</li>
                <li>Fuel volume must be strictly positive (&gt; 0).</li>
                <li>Tire size changes affect odometer accuracy; check with the Tire Size Calculator.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="gas-mileage-calculator.html" />

        <section className="seo-guide" aria-labelledby="gas-mileage-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FUEL ECONOMY GUIDE</p>
            <h2 id="gas-mileage-guide-heading">
              MPG vs. L/100km and tracking trip expenses
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why L/100km is an inverse scale compared to MPG</h3>
            <p>
              Higher MPG means better efficiency, whereas lower L/100km means less fuel burned per
              100 kilometers. Comparing L/100km avoids the &ldquo;MPG illusion&rdquo; where
              upgrading from 15 to 20 MPG saves far more fuel over 10,000 miles than upgrading from
              40 to 50 MPG. For business trip reimbursement or driving time estimates, see our{" "}
              <Link href="/mileage-calculator.html">Mileage Calculator</Link>; if you recently
              changed wheel or tire diameters, verify odometer error in the{" "}
              <Link href="/tire-size-calculator.html">Tire Size Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I convert MPG (US) to L/100km?</summary>
                <p>
                  Divide 235.214583 by your US MPG. For example, 30 US MPG equals 235.2146 ÷ 30 ≈
                  7.84 L/100km.
                </p>
              </details>
              <details>
                <summary>Why is Imperial MPG higher than US MPG?</summary>
                <p>
                  An Imperial gallon is 4.54609 liters, about 20% larger than a US gallon (3.78541
                  liters), so a vehicle travels ~20% farther per Imperial gallon.
                </p>
              </details>
              <details>
                <summary>Why does my dashboard MPG differ from my fill-up calculation?</summary>
                <p>
                  Dashboard trip computers estimate fuel flow from injector pulse widths, whereas
                  the full-tank odometer method measures actual fuel dispensed at the pump.
                </p>
              </details>
              <details>
                <summary>Is fuel price required?</summary>
                <p>
                  No. Leave the Fuel Price field blank if you only want fuel economy metrics (MPG,
                  L/100km, km/L).
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related transportation &amp; utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ⛽
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse transportation, weather, date, time, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All gas mileage calculations run locally in your
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
