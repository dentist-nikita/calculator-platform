import type { Metadata } from "next";
import Link from "next/link";
import { OhmsLawCalculator } from "@/components/ohms-law-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Ohms Law Calculator" },
  description:
    "Solve for Voltage (V), Current (I), Resistance (R), and Power (P) from any two known DC circuit values with unit conversion.",
  alternates: { canonical: "/ohms-law-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Ohms Law Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate voltage, current, resistance, and electrical power from any two known values using Ohm's Law and Joule's Law.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function OhmsLawCalculatorPage() {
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
        <span aria-current="page">Ohms Law Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Ohms Law Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="ohms-law-calculator.html"
        mobileRailAtContentBreak>
        <OhmsLawCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Ohm&apos;s Law and Electrical Power Equations</h2>
            <p>
              In a linear DC circuit (or purely resistive AC RMS circuit), voltage (<em>V</em>),
              current (<em>I</em>), resistance (<em>R</em>), and power (<em>P</em>) are tightly
              coupled by Ohm&apos;s Law and Joule&apos;s Law, so knowing any two quantities uniquely
              determines the other two.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Ohm&apos;s Law (V, I, R)</h3>
                  <p>Voltage across a resistor equals current multiplied by resistance:</p>
                  <code>V = I × R · I = V ÷ R · R = V ÷ I</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Joule&apos;s Law (Electrical Power)</h3>
                  <p>Power in watts equals voltage multiplied by current:</p>
                  <code>P = V × I = I² × R = V² ÷ R</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Unit Normalization</h3>
                  <p>
                    Inputs in mV/kV, mA, kΩ/MΩ, or mW/kW are converted to base SI units (V, A, Ω,
                    W) before solving, then scaled back to your chosen display units.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>110 V · 0.2 A → Resistance &amp; Power</h2>
              <div className="example-equation">
                <span>R = V ÷ I = 110 V ÷ 0.2 A = 550 Ω</span>
                <span>P = V × I = 110 V × 0.2 A = 22 W</span>
                <strong>R = 550 Ω · P = 22 W</strong>
              </div>
              <p>
                Knowing the 22 W dissipation helps you choose a resistor with an adequate wattage
                rating.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Requires exactly 2 positive known values; leave the other 2 fields blank.</li>
                <li>Assumes steady-state DC or purely resistive AC (power factor = 1).</li>
                <li>Does not account for reactive impedance (inductance/capacitance) or thermal drift.</li>
                <li>For reference only; not a substitute for licensed electrical engineering.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="ohms-law-calculator.html" />

        <section className="seo-guide" aria-labelledby="ohms-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CIRCUIT REFERENCE GUIDE</p>
            <h2 id="ohms-guide-heading">Using the Ohm&apos;s Law wheel safely</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Choosing resistor wattage ratings</h3>
            <p>
              Always check the calculated power (<em>P</em>) before selecting a physical component.
              In practice, engineers derate resistors by at least 2× (for example, using a 0.5 W
              resistor when calculated dissipation is 0.25 W). Pair this tool with our{" "}
              <Link href="/resistor-calculator.html">Resistor Calculator</Link> or estimate utility
              costs with the <Link href="/electricity-calculator.html">Electricity Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why do I have to leave two fields blank?</summary>
                <p>
                  Voltage, current, resistance, and power form a two-degree-of-freedom system.
                  Providing three or four values can create an over-determined or contradictory
                  input, so entering any two solves the remaining two cleanly.
                </p>
              </details>
              <details>
                <summary>Does Ohm&apos;s Law work for AC circuits?</summary>
                <p>
                  For purely resistive AC loads (like incandescent heaters) using RMS voltage and
                  current, yes. Reactive loads with motors or capacitors require complex impedance
                  (Z) and power factor.
                </p>
              </details>
              <details>
                <summary>What happens if resistance is very close to zero?</summary>
                <p>
                  As resistance approaches zero under a fixed voltage, current and power rise
                  rapidly toward a short-circuit condition. Always include protective fusing in real
                  circuits.
                </p>
              </details>
              <details>
                <summary>How do I convert milliamps (mA) to amps (A)?</summary>
                <p>
                  Divide milliamps by 1,000 (for example, 250 mA = 0.25 A), or simply select{" "}
                  <strong>mA</strong> in the Current unit dropdown above.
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
              <p>Explore Resistor Color Codes, Electricity Cost, and Bandwidth tools.</p>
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
