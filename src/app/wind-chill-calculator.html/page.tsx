import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { WindChillCalculator } from "@/components/wind-chill-calculator";

export const metadata: Metadata = {
  title: { absolute: "Wind Chill Calculator" },
  description:
    "Calculate NWS Wind Chill temperature in °F, °C, and Kelvin from air temperature and wind speed, with frostbite risk guidance and validity checks.",
  alternates: { canonical: "/wind-chill-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Wind Chill Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "National Weather Service (NWS) Wind Chill Temperature Index calculator supporting °F, °C, K and mph, km/h, m/s, knots.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function WindChillCalculatorPage() {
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
        <span aria-current="page">Wind Chill Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Wind Chill Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="wind-chill-calculator.html"
        mobileRailAtContentBreak>
        <WindChillCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>National Weather Service (NWS) Wind Chill Index</h2>
            <p>
              Wind accelerates heat loss from exposed skin by stripping away the thin insulating
              layer of warm air near the body. The NWS Wind Chill Temperature Index quantifies how
              cold the air actually feels on exposed skin.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>NWS 2001 Equation</h3>
                  <p>
                    Using air temperature T (°F) and 10-meter wind speed V (mph), the official
                    U.S. and Canadian NWS formula is:
                  </p>
                  <code>T_wc = 35.74 + 0.6215·T − 35.75·V^0.16 + 0.4275·T·V^0.16</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Strict Validity Domain</h3>
                  <p>
                    Wind chill is only defined when air temperature is at or below 50 °F (10 °C)
                    and wind speed is at least 3 mph (4.8 km/h). Outside this range, wind has a
                    minimal cooling effect compared with calm air.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Frostbite Risk Bands</h3>
                  <p>
                    NWS frostbite thresholds indicate how quickly exposed skin can freeze—ranging
                    from ~30 minutes below −19 °F down to ≤ 5 minutes at −55 °F or colder.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>30 °F Air Temp · 15 mph Wind</h2>
              <div className="example-equation">
                <span>T = 30 °F, V = 15 mph</span>
                <span>15^0.16 = 1.5426</span>
                <strong>= 19.0 °F (−7.2 °C)</strong>
              </div>
              <p>
                A 15 mph breeze makes 30 °F air feel 11 °F colder on exposed skin, though inanimate
                objects still cannot cool below the actual 30 °F air temperature.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Valid only for T ≤ 50 °F (10 °C) and V ≥ 3 mph (4.8 km/h).</li>
                <li>Assumes clear-sky / no direct sunlight warming on the skin.</li>
                <li>Wind speed is standardized at 33 ft (10 m) anemometer height, adjusted to face level (5 ft).</li>
                <li>Wind chill does not lower the freezing point of pipes or car radiators below air temperature.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="wind-chill-calculator.html" />

        <section className="seo-guide" aria-labelledby="wind-chill-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">WEATHER &amp; COLD SAFETY GUIDE</p>
            <h2 id="wind-chill-guide-heading">
              Understanding wind chill, frostbite timelines, and cold-weather planning
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why wind chill stops at 50 °F and 3 mph</h3>
            <p>
              The NWS formula is empirically calibrated to heat transfer from human facial tissue in
              cold, windy conditions. Above 50 °F (10 °C) or in near-calm air below 3 mph (4.8 km/h),
              convective cooling no longer follows the same curve, so meteorological agencies do not
              report a wind chill value. For warm, humid conditions, use the{" "}
              <Link href="/heat-index-calculator.html">Heat Index Calculator</Link> or check
              moisture levels with the{" "}
              <Link href="/dew-point-calculator.html">Dew Point Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can wind chill freeze water if the air temperature is above 32 °F?</summary>
                <p>
                  No. Wind chill only increases the rate at which an object cools toward the ambient
                  air temperature. Water cannot freeze if the surrounding air remains above 32 °F
                  (0 °C).
                </p>
              </details>
              <details>
                <summary>Why is wind speed required to be at least 3 mph?</summary>
                <p>
                  The 2001 NWS wind chill model assumes at least a light breeze (3 mph / 4.8 km/h)
                  representing walking speed. Below 3 mph, convective heat loss is negligible.
                </p>
              </details>
              <details>
                <summary>At what wind chill does frostbite become an immediate hazard?</summary>
                <p>
                  According to NWS guidelines, frostbite can occur in about 30 minutes at wind
                  chills below −18 °F, in 10 minutes below −35 °F, and in 5 minutes or less at
                  −55 °F and colder.
                </p>
              </details>
              <details>
                <summary>Does this calculator support Celsius and km/h?</summary>
                <p>
                  Yes. You can enter temperature in °F, °C, or Kelvin and wind speed in mph, km/h,
                  m/s, or knots; all conversions are handled automatically before applying the NWS
                  equation.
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
              ❄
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
          <span aria-hidden="true">◎</span> All wind chill calculations run locally in your browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
