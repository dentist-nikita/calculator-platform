import type { Metadata } from "next";
import Link from "next/link";
import { HorsepowerCalculator } from "@/components/horsepower-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Horsepower Calculator" },
  description:
    "Calculate mechanical horsepower, kilowatts, watts, metric PS, and BTU/hr from Torque × RPM or Force, Distance, and Time.",
  alternates: { canonical: "/horsepower-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Horsepower Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Mechanical and rotational horsepower calculator supporting Torque × RPM and Force × Distance / Time.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HorsepowerCalculatorPage() {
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
        <span aria-current="page">Horsepower Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Horsepower Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="horsepower-calculator.html"
        mobileRailAtContentBreak>
        <HorsepowerCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Mechanical &amp; Rotational Power Definitions</h2>
            <p>
              Power is the rate at which work is performed. James Watt defined one mechanical
              horsepower as 550 foot-pounds per second (approximately 745.7 watts).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Torque × RPM (Rotational Power)</h3>
                  <p>
                    For rotating shafts and engines, power equals torque multiplied by angular
                    velocity. In US customary units (lb-ft and RPM):
                  </p>
                  <code>HP = (Torque [lb-ft] × RPM) ÷ 5,252.11</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Force × Distance ÷ Time (Linear Work)</h3>
                  <p>
                    In linear mechanics, work equals force times distance, and power is work divided
                    by elapsed time:
                  </p>
                  <code>P (Watts) = (Force [N] × Distance [m]) ÷ Time [s]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Horsepower Variants</h3>
                  <p>
                    1 mechanical HP = 745.70 W, 1 metric HP (PS/CV) = 735.50 W, and 1 boiler HP =
                    9,809.5 W.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>350 lb-ft Torque at 5,252 RPM</h2>
              <div className="example-equation">
                <span>Torque = 350 lb-ft</span>
                <span>Speed = 5,252 RPM</span>
                <strong>= 350.00 hp (261.0 kW)</strong>
              </div>
              <p>
                Because 33,000 ÷ (2π) ≈ 5,252.11, torque in lb-ft and mechanical horsepower always
                cross at 5,252 RPM on a dyno chart.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Elapsed time in linear mode must be strictly positive (&gt; 0).</li>
                <li>Uses exact SI conversion: 1 mechanical hp = 745.69987158 W.</li>
                <li>Torque × RPM gives instantaneous shaft power at that RPM.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="horsepower-calculator.html" />

        <section className="seo-guide" aria-labelledby="hp-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">POWER &amp; TORQUE GUIDE</p>
            <h2 id="hp-guide-heading">
              Why torque and horsepower always cross at 5,252 RPM
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Mechanical HP vs. quarter-mile engine HP</h3>
            <p>
              This calculator computes exact physical power from torque, RPM, or linear force and
              speed. If you want to estimate a vehicle&apos;s wheel and crank horsepower from
              quarter-mile dragstrip elapsed time (ET) or trap speed, use our{" "}
              <Link href="/engine-horsepower-calculator.html">
                Engine Horsepower Calculator
              </Link>
              .
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Where does the constant 5252 come from?</summary>
                <p>
                  One mechanical horsepower is 33,000 ft·lbf/min. Dividing 33,000 by 2π radians per
                  revolution yields 5,252.113..., which is why HP = (Torque × RPM) / 5252.
                </p>
              </details>
              <details>
                <summary>What is the difference between mechanical HP and metric HP (PS)?</summary>
                <p>
                  Mechanical (imperial) horsepower is 745.70 watts, while metric horsepower (PS or
                  CV) is 735.50 watts—about 1.39% smaller.
                </p>
              </details>
              <details>
                <summary>Can I enter torque in Newton-meters (N·m)?</summary>
                <p>
                  Yes. Select N·m in the torque unit dropdown; the calculator converts N·m to watts
                  directly via P = τ × ω.
                </p>
              </details>
              <details>
                <summary>How many kilowatts are in 100 horsepower?</summary>
                <p>100 mechanical horsepower equals 74.57 kilowatts (kW).</p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related transportation &amp; physics tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ⚙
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
          <span aria-hidden="true">◎</span> All horsepower calculations run locally in your browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
