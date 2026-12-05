import type { Metadata } from "next";
import Link from "next/link";
import { MileageCalculator } from "@/components/mileage-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mileage Calculator" },
  description:
    "Calculate trip driving time, IRS-style mileage reimbursement, and optional fuel cost from trip distance or odometer readings.",
  alternates: { canonical: "/mileage-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mileage Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Trip distance, driving time, IRS standard mileage reimbursement, and fuel cost calculator.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MileageCalculatorPage() {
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
        <span aria-current="page">Mileage Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Mileage Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="mileage-calculator.html"
        mobileRailAtContentBreak>
        <MileageCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Driving Time &amp; IRS-Style Mileage Reimbursement</h2>
            <p>
              Whether you are logging business travel for expense reimbursement or planning a road
              trip, this calculator computes your estimated driving time, IRS-style mileage
              deduction or reimbursement, and optional out-of-pocket fuel cost.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Estimated Driving Time</h3>
                  <p>
                    Divides trip distance (from direct entry or odometer difference) by your
                    expected average speed:
                  </p>
                  <code>Driving Time (hr) = Distance ÷ Average Speed</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>IRS-Style Mileage Reimbursement</h3>
                  <p>
                    Multiplies total trip miles by your per-mile rate (default $0.70/mile, the 2025
                    IRS standard business mileage rate):
                  </p>
                  <code>Reimbursement = Miles × Rate per Mile</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fuel Cost vs. Reimbursement</h3>
                  <p>
                    Expand the optional fuel section to compare out-of-pocket gas cost against your
                    reimbursement—the remainder offsets depreciation, insurance, and maintenance.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>215 Miles · 60 mph · $0.70/mi</h2>
              <div className="example-equation">
                <span>215 mi ÷ 60 mph = 3h 35m</span>
                <span>215 × $0.70</span>
                <strong>= $150.50 reimbursement</strong>
              </div>
              <p>
                At 28 MPG and $3.50/gal, fuel costs $26.88, leaving $123.62 toward vehicle wear and
                operating costs.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Driving time assumes steady average speed without rest stops or traffic delays.</li>
                <li>Default $0.70/mi rate is editable for company-specific or medical/charity rates.</li>
                <li>Not tax advice; verify current IRS standard mileage rates for your tax year.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="mileage-calculator.html" />

        <section className="seo-guide" aria-labelledby="mileage-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MILEAGE &amp; EXPENSE GUIDE</p>
            <h2 id="mileage-guide-heading">
              Tracking business mileage, odometer logs, and trip fuel costs
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Direct distance vs. odometer start/end logging</h3>
            <p>
              For tax and expense audits, logging starting and ending odometer readings provides a
              verifiable paper trail. Use the <strong>Odometer Start / End</strong> toggle above to
              compute exact trip distance automatically. To measure your vehicle&apos;s actual fuel
              efficiency from fill-ups, try our{" "}
              <Link href="/gas-mileage-calculator.html">Gas Mileage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What does the IRS standard mileage rate cover?</summary>
                <p>
                  It is designed to cover the average cost of operating a vehicle for business,
                  including fuel, maintenance, tires, insurance, and depreciation.
                </p>
              </details>
              <details>
                <summary>Can I enter trip distance in kilometers?</summary>
                <p>
                  Yes. Switch the distance unit to km; driving time uses km and km/h, while
                  reimbursement converts kilometers to miles automatically.
                </p>
              </details>
              <details>
                <summary>Can I change the per-mile reimbursement rate?</summary>
                <p>
                  Yes. Edit the Mileage Rate ($/mile) field to match your employer&apos;s policy or
                  any IRS rate.
                </p>
              </details>
              <details>
                <summary>Does this tool connect to external maps or store my trip?</summary>
                <p>
                  No. All calculations run 100% locally in your browser without sending locations or
                  odometer readings to any server.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related transportation &amp; expense tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              🛣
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
          <span aria-hidden="true">◎</span> All mileage calculations run locally in your browser and
          are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
