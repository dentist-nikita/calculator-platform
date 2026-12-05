import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { VoltageDropCalculator } from "@/components/voltage-drop-calculator";

export const metadata: Metadata = {
  title: { absolute: "Voltage Drop Calculator" },
  description:
    "Calculate DC, single-phase AC, and three-phase AC voltage drop, percentage drop, and load voltage for copper and aluminum AWG conductors per NEC Chapter 9 Table 8.",
  alternates: { canonical: "/voltage-drop-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Voltage Drop Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Estimate electrical voltage drop in volts and percentage for DC, single-phase AC, and three-phase AC circuits using NEC Chapter 9 Table 8 conductor resistance.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function VoltageDropCalculatorPage() {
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
        <span aria-current="page">Voltage Drop Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Voltage Drop Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="voltage-drop-calculator.html"
        mobileRailAtContentBreak>
        <VoltageDropCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>NEC Chapter 9 Table 8 voltage drop formulas</h2>
            <p>
              Conductor resistance is taken from{" "}
              <strong>NEC Chapter 9, Table 8</strong> (uncoated copper and aluminum DC resistance at
              75°C in Ω per 1,000 ft). One-way lengths in meters are converted using the exact
              international foot (1 ft = 0.3048 m).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>DC &amp; Single-Phase AC Circuits</h3>
                  <p>
                    Current travels out on the hot/positive conductor and returns on the
                    neutral/negative conductor, doubling the one-way wire length:
                  </p>
                  <code>V_drop = (2 × Length_ft × Current_A × R_1000) ÷ 1,000</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Three-Phase AC Circuits</h3>
                  <p>
                    Balanced three-phase line-to-line voltage drop uses the √3 (≈ 1.732) phase
                    factor instead of 2:
                  </p>
                  <code>V_drop = (√3 × Length_ft × Current_A × R_1000) ÷ 1,000</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Percentage Drop &amp; Load Voltage</h3>
                  <p>
                    Percentage drop compares lost voltage to source voltage, and load voltage
                    subtracts the drop from the source:
                  </p>
                  <code>% Drop = (V_drop ÷ V_source) × 100 · V_load = V_source − V_drop</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>120V · 20A · 12 AWG Copper · 100 ft</h2>
              <div className="example-equation">
                <span>R_1000 (12 AWG Cu, 75°C) = 1.93 Ω/1,000 ft</span>
                <span>2 × 100 × 20 × 1.93 ÷ 1,000 = 7.72 V</span>
                <strong>= 6.43% drop (112.28 V at load)</strong>
              </div>
              <p>
                Because 6.43% exceeds the NEC 3% branch-circuit guideline, upsizing to{" "}
                <strong>8 AWG Copper</strong> (0.764 Ω/1,000 ft) lowers the drop to 3.06 V (2.55%).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  NEC 210.19(A) and 215.2(A) Informational Notes recommend ≤ <strong>3%</strong>{" "}
                  voltage drop on branch circuits and ≤ <strong>5%</strong> combined feeder + branch.
                </li>
                <li>
                  Uses resistive DC values at 75°C; inductive reactance (significant for large cables
                  in steel conduit), power factor, and ambient temperature derating are not modeled.
                </li>
                <li>
                  Always verify conductor ampacity (NEC Table 310.16), overcurrent protection, and
                  local electrical codes with a licensed electrician.
                </li>
                <li>All circuit values stay in your browser; nothing is stored or transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="voltage-drop-calculator.html" />

        <section className="seo-guide" aria-labelledby="vd-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ELECTRICAL WIRING GUIDE</p>
            <h2 id="vd-guide-heading">
              Sizing copper vs. aluminum conductors for long wire runs
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>NEC 3% branch vs. 5% total voltage drop guidance</h3>
            <p>
              Excessive voltage drop dims lighting, overheats motors, and can trip sensitive
              electronics. The National Electrical Code recommends keeping branch-circuit voltage
              drop at or below <strong>3%</strong> (3.6 V on a 120 V circuit, 7.2 V on 240 V) and
              combined feeder-plus-branch drop at or below <strong>5%</strong>. Use the wire-size
              comparison table inside the calculator to see the smallest AWG gauge that stays under
              3% for your exact run length.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Copper vs. aluminum conductors</h3>
            <p>
              Copper has lower electrical resistance than aluminum for the same AWG size, making it
              the standard for most indoor branch circuits. Aluminum is lighter and less expensive
              for long feeder runs (such as detached garages or subpanels), but typically requires
              stepping up one to two AWG sizes to match copper&apos;s voltage drop and ampacity.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Do I enter one-way distance or round-trip wire length?</summary>
                <p>
                  Enter the <strong>one-way distance</strong> from the panel or power source to the
                  load. The calculator automatically applies the <code>2×</code> round-trip factor for
                  DC and single-phase AC, or <code>√3</code> for three-phase AC.
                </p>
              </details>
              <details>
                <summary>Why is three-phase voltage drop lower than single-phase?</summary>
                <p>
                  In a balanced three-phase system, return currents cancel out across phases, so the
                  line-to-line voltage drop formula uses <code>√3 ≈ 1.732</code> instead of{" "}
                  <code>2</code>—reducing voltage drop by about 13.4% for the same current and wire
                  size.
                </p>
              </details>
              <details>
                <summary>Does low voltage drop guarantee the wire meets ampacity rules?</summary>
                <p>
                  No. Voltage drop is only one check. A conductor must also be rated for the
                  circuit&apos;s continuous load current and breaker size under NEC Table 310.16,
                  including conduit fill and temperature correction factors.
                </p>
              </details>
              <details>
                <summary>How can I reduce voltage drop on a long run?</summary>
                <p>
                  You can upsize to a thicker wire gauge (lower AWG number), switch from aluminum to
                  copper, increase system voltage (e.g., 240 V instead of 120 V for compatible
                  equipment), or shorten the physical cable route.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related technical &amp; everyday tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--amber" aria-hidden="true">❖</span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore stair, concrete, IP subnet, time zone, and everyday calculators.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your circuit parameters are calculated locally in this
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
