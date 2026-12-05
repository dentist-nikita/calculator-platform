import type { Metadata } from "next";
import Link from "next/link";
import { HeatIndexCalculator } from "@/components/heat-index-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Heat Index Calculator" },
  description:
    "Calculate NWS Rothfusz Heat Index (apparent temperature) from air temperature and relative humidity or dew point, with heat safety risk bands.",
  alternates: { canonical: "/heat-index-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Heat Index Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "NWS Rothfusz Heat Index calculator supporting relative humidity and dew point inputs in °F, °C, and Kelvin.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HeatIndexCalculatorPage() {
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
        <span aria-current="page">Heat Index Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Heat Index Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="heat-index-calculator.html"
        mobileRailAtContentBreak>
        <HeatIndexCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>NWS Rothfusz Heat Index Equation</h2>
            <p>
              High humidity slows sweat evaporation, reducing the body&apos;s ability to cool
              itself. The Heat Index combines air temperature and atmospheric moisture to estimate
              the apparent temperature in shaded conditions.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Rothfusz Multiple Regression</h3>
                  <p>
                    The National Weather Service uses a 9-term polynomial regression (Rothfusz,
                    1990) over air temperature T (°F) and relative humidity R (%).
                  </p>
                  <code>HI = −42.379 + 2.049T + 10.143R − 0.2248TR − ...</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Dew Point Conversion</h3>
                  <p>
                    When you enter dew point instead of relative humidity, the calculator derives
                    effective RH using the Magnus-Tetens saturation vapor pressure ratio before
                    evaluating the Rothfusz equation.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>NWS Heat Caution Bands</h3>
                  <p>
                    Results map directly to NOAA/NWS risk levels: Caution (80–89 °F), Extreme
                    Caution (90–102 °F), Danger (103–124 °F), and Extreme Danger (≥ 125 °F).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>90 °F Air Temp · 65% Relative Humidity</h2>
              <div className="example-equation">
                <span>T = 90 °F, RH = 65%</span>
                <span>Dew Point ≈ 76.6 °F</span>
                <strong>= 102.7 °F (39.3 °C)</strong>
              </div>
              <p>
                At 90 °F and 65% humidity, the apparent temperature rises by nearly 13 °F into the
                Extreme Caution zone.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Valid for air temperatures ≥ 80 °F (26.7 °C) and RH ≥ 40%.</li>
                <li>Assumes shaded conditions with light wind (~5 mph).</li>
                <li>Exposure to full, direct sunshine can increase heat index values by up to 15 °F.</li>
                <li>Individual heat tolerance varies with hydration, clothing, and exertion.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="heat-index-calculator.html" />

        <section className="seo-guide" aria-labelledby="heat-index-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HEAT SAFETY &amp; METEOROLOGY GUIDE</p>
            <h2 id="heat-index-guide-heading">
              How humidity amplifies heat stress and how to use dew point
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Relative humidity vs. dew point for heat index</h3>
            <p>
              While relative humidity describes how saturated the air is at a given temperature, dew
              point measures absolute moisture content. You can switch between{" "}
              <strong>Relative Humidity (%)</strong> and <strong>Dew Point Temperature</strong>{" "}
              above, or explore moisture comfort levels directly in the{" "}
              <Link href="/dew-point-calculator.html">Dew Point Calculator</Link>. For winter cold
              stress, use the <Link href="/wind-chill-calculator.html">Wind Chill Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why does the Heat Index require at least 80 °F and 40% humidity?</summary>
                <p>
                  The Rothfusz regression was fitted specifically to hot, humid conditions (T ≥ 80 °F
                  and RH ≥ 40%). Outside that domain, evaporative cooling is not restricted enough
                  for the polynomial to remain accurate.
                </p>
              </details>
              <details>
                <summary>Does direct sunlight make it feel hotter than the Heat Index?</summary>
                <p>
                  Yes. NWS Heat Index values are calibrated for shady, light-wind conditions. Direct
                  sunlight can add up to 15 °F to the effective heat load.
                </p>
              </details>
              <details>
                <summary>What is the difference between Heat Index and Wet-Bulb Globe Temperature?</summary>
                <p>
                  Heat Index uses only air temperature and humidity in shade, whereas WBGT also
                  incorporates solar radiation, wind speed, and wet-bulb cooling.
                </p>
              </details>
              <details>
                <summary>Can I use Celsius or Kelvin inputs?</summary>
                <p>
                  Yes. Select °F, °C, or K for either air temperature or dew point; the engine
                  converts to °F internally for the NWS equation and displays both °F and °C.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related weather &amp; everyday tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ☀
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse weather, transportation, date, time, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All heat index calculations run locally in your browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
