import type { Metadata } from "next";
import Link from "next/link";
import { ResistorCalculator } from "@/components/resistor-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Resistor Calculator" },
  description:
    "Decode 4-band, 5-band, and 6-band IEC 60062 resistor color codes with tolerance and TCR, and calculate equivalent series and parallel resistance.",
  alternates: { canonical: "/resistor-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Resistor Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Decode 4-band, 5-band, and 6-band resistor color codes and calculate series and parallel equivalent resistance.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ResistorCalculatorPage() {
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
        <span aria-current="page">Resistor Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Resistor Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="resistor-calculator.html"
        mobileRailAtContentBreak>
        <ResistorCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>IEC 60062 color codes and resistor networks</h2>
            <p>
              Axial through-hole resistors use colored bands standardized by{" "}
              <strong>IEC 60062</strong> to encode nominal resistance in ohms (Ω), tolerance (±%),
              and—on 6-band precision parts—temperature coefficient of resistance (TCR in ppm/K).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>4-Band, 5-Band, and 6-Band Decoding</h3>
                  <p>
                    4-band resistors use 2 significant digits plus multiplier and tolerance; 5-band
                    and 6-band resistors use 3 significant digits for tighter precision:
                  </p>
                  <code>R = (d₁d₂[d₃]) × Multiplier ± Tolerance%</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Resistors in Series</h3>
                  <p>
                    Current flows sequentially through each resistor, so total resistance equals the
                    sum of individual values:
                  </p>
                  <code>R_series = R₁ + R₂ + … + Rₙ</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Resistors in Parallel</h3>
                  <p>
                    Voltage is shared across branches, so total conductance is the sum of branch
                    conductances:
                  </p>
                  <code>1 / R_parallel = 1/R₁ + 1/R₂ + … + 1/Rₙ</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Yellow · Violet · Red · Gold (4-Band)</h2>
              <div className="example-equation">
                <span>Digits: Yellow (4), Violet (7) → 47</span>
                <span>Multiplier: Red (×100 Ω) · Tolerance: Gold (±5%)</span>
                <strong>47 × 100 Ω = 4.7 kΩ ±5% (4.465–4.935 kΩ)</strong>
              </div>
              <p>
                A 4.7 kΩ resistor with ±5% tolerance may measure anywhere from 4,465 Ω to 4,935 Ω.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Follows IEC 60062 color-band assignments for 4-, 5-, and 6-band resistors.</li>
                <li>Series/parallel mode accepts 2 to 20 positive resistor values in ohms (Ω).</li>
                <li>Assumes ideal, linear ohmic resistors at nominal ambient temperature.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="resistor-calculator.html" />

        <section className="seo-guide" aria-labelledby="resistor-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CIRCUIT DESIGN GUIDE</p>
            <h2 id="resistor-guide-heading">Reading resistor bands and combining values</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How to tell which end of a resistor is Band 1</h3>
            <p>
              Hold the resistor so the tolerance band—usually <strong>Gold</strong>,{" "}
              <strong>Silver</strong>, or a slightly wider-spaced band—is on the right. Read the
              digits from left to right. If you are designing a circuit, verify voltage and current
              ratings with our <Link href="/ohms-law-calculator.html">Ohms Law Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between a 4-band and 5-band resistor?</summary>
                <p>
                  A 4-band resistor encodes two significant digits (typically ±5% or ±10%
                  tolerance), while a 5-band resistor encodes three significant digits for higher
                  precision (commonly ±1% or tighter).
                </p>
              </details>
              <details>
                <summary>What does the 6th band on a resistor mean?</summary>
                <p>
                  The 6th band specifies the temperature coefficient of resistance (TCR) in parts
                  per million per Kelvin (ppm/K), showing how much resistance drifts with
                  temperature.
                </p>
              </details>
              <details>
                <summary>Why is parallel resistance always smaller than the smallest resistor?</summary>
                <p>
                  Adding a parallel branch gives current an extra path to flow, increasing total
                  conductance and lowering overall equivalent resistance below any single branch.
                </p>
              </details>
              <details>
                <summary>Can Gold or Silver be used as a digit band?</summary>
                <p>
                  No. Under IEC 60062, Gold (×0.1, ±5%) and Silver (×0.01, ±10%) are only used as
                  multiplier or tolerance bands, never as significant digit bands.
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
              <p>Explore Ohm&apos;s Law, electricity cost, bandwidth, and everyday utility tools.</p>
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
