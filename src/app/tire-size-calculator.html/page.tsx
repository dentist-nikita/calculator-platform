import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { TireSizeCalculator } from "@/components/tire-size-calculator";

export const metadata: Metadata = {
  title: { absolute: "Tire Size Calculator" },
  description:
    "Compare two P-metric tire sizes for overall diameter, sidewall height, circumference, revolutions per mile, and speedometer error.",
  alternates: { canonical: "/tire-size-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Tire Size Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "P-metric tire size comparison calculator computing diameter, sidewall, circumference, revs/mile, and speedometer error.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TireSizeCalculatorPage() {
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
        <span aria-current="page">Tire Size Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Tire Size Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="tire-size-calculator.html"
        mobileRailAtContentBreak>
        <TireSizeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Decoding P-Metric Tire Geometry</h2>
            <p>
              A standard P-metric tire code like <strong>265/70R17</strong> encodes section width
              (265 mm), aspect ratio (sidewall is 70% of width), and wheel rim diameter (17
              inches).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Sidewall &amp; Overall Diameter</h3>
                  <p>Convert section width from millimeters to inches (÷ 25.4), multiply by the aspect ratio, and add twice the sidewall to the rim diameter:</p>
                  <code>Diameter (in) = Rim + 2 × (Width [mm] × Aspect% ÷ 25.4)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Circumference &amp; Revolutions per Mile</h3>
                  <p>
                    Circumference equals π × Diameter, and revolutions per mile equals 63,360 inches
                    divided by circumference.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Speedometer Error</h3>
                  <p>
                    Larger tires cover more ground per revolution, making your actual road speed
                    higher than your speedometer reading by the diameter ratio D₂ ÷ D₁.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>265/70R17 vs. 285/70R17</h2>
              <div className="example-equation">
                <span>Tire 1: 31.61 in · Tire 2: 32.71 in</span>
                <span>Diff: +1.10 in (+3.49%)</span>
                <strong>60 mph reads → 62.1 mph actual</strong>
              </div>
              <p>
                Because +3.49% exceeds the ±3% guideline, check fender clearance and consider
                recalibrating the speedometer.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Computes nominal geometric dimensions; actual inflated diameter varies slightly by brand and tread depth.</li>
                <li>Keep overall diameter within ±3% of OEM spec unless recalibrating ABS/speedometer.</li>
                <li>Always verify rim width compatibility, load index, and speed rating before purchasing.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="tire-size-calculator.html" />

        <section className="seo-guide" aria-labelledby="tire-size-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TIRE FITMENT GUIDE</p>
            <h2 id="tire-size-guide-heading">
              The ±3% tire diameter rule and speedometer calibration
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why ±3% is the standard fitment guideline</h3>
            <p>
              Changing overall tire diameter by more than 3% can interfere with anti-lock braking
              (ABS), traction control, transmission shift points, and fender-well clearance. When
              plus-sizing wheels (e.g., moving from 17-inch to 19-inch rims), lower the aspect
              ratio so the overall diameter stays close to factory spec. Remember that larger tires
              also change odometer distance—keep that in mind when using the{" "}
              <Link href="/gas-mileage-calculator.html">Gas Mileage Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What does the &ldquo;70&rdquo; in 265/70R17 mean?</summary>
                <p>
                  It is the aspect ratio: the sidewall height is 70% of the tire&apos;s 265 mm
                  section width (185.5 mm, or about 7.30 inches).
                </p>
              </details>
              <details>
                <summary>How do larger tires affect my speedometer and odometer?</summary>
                <p>
                  If your new tires are 3.5% larger in diameter, your actual speed and distance
                  traveled are 3.5% higher than what your speedometer and odometer display.
                </p>
              </details>
              <details>
                <summary>Can I compare different wheel rim diameters?</summary>
                <p>
                  Yes. Enter any rim diameter from 10 to 30 inches for Tire 1 and Tire 2 to evaluate
                  plus-sizing or minus-sizing setups.
                </p>
              </details>
              <details>
                <summary>Does this account for tire tread wear?</summary>
                <p>
                  No, calculations use nominal new-tire dimensions. Worn tread reduces overall
                  diameter by roughly 0.4–0.5 inches over a tire&apos;s lifespan.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related automotive &amp; utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              🛞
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
          <span aria-hidden="true">◎</span> All tire size calculations run locally in your browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
