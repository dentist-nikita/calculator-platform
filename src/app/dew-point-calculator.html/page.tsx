import type { Metadata } from "next";
import Link from "next/link";
import { DewPointCalculator } from "@/components/dew-point-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Dew Point Calculator" },
  description:
    "Calculate dew point temperature or relative humidity using the Magnus-Tetens equation, plus vapor pressure and humidity comfort bands.",
  alternates: { canonical: "/dew-point-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Dew Point Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Magnus-Tetens dew point and relative humidity calculator with vapor pressure and comfort classification.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DewPointCalculatorPage() {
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
        <span aria-current="page">Dew Point Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Dew Point Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="dew-point-calculator.html"
        mobileRailAtContentBreak>
        <DewPointCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Magnus-Tetens Dew Point Formula</h2>
            <p>
              The dew point is the temperature to which air must be cooled at constant pressure for
              water vapor to condense into liquid dew or fog. Unlike relative humidity, dew point is
              a direct indicator of how muggy or dry the air feels.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Magnus-Tetens Approximation</h3>
                  <p>
                    Using Alduchov &amp; Eskridge (1996) constants a = 17.625 and b = 243.04 °C for
                    air temperature T (°C) and relative humidity RH (%):
                  </p>
                  <code>γ = ln(RH / 100) + (17.625 · T) / (243.04 + T); Td = 243.04 · γ / (17.625 − γ)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Vapor Pressure</h3>
                  <p>
                    Saturation vapor pressure e_s and actual vapor pressure e are reported in
                    hectopascals (hPa / mbar) for HVAC and meteorology workflows.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Two-Way Solve</h3>
                  <p>
                    Switch between <strong>Find Dew Point</strong> (from temperature + RH) and{" "}
                    <strong>Find Relative Humidity</strong> (from temperature + dew point).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>72 °F (22.2 °C) · 60% Relative Humidity</h2>
              <div className="example-equation">
                <span>T = 22.22 °C, RH = 60%</span>
                <span>γ = 0.9612</span>
                <strong>= 57.4 °F (14.1 °C)</strong>
              </div>
              <p>
                A dew point of 57.4 °F falls in the pleasant/comfortable range (50–59 °F).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Valid for air temperatures between −45 °C (−49 °F) and 60 °C (140 °F).</li>
                <li>Relative humidity must be greater than 0% and at most 100%.</li>
                <li>Dew point can never exceed the actual air temperature.</li>
                <li>Assumes standard atmospheric conditions over liquid water.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="dew-point-calculator.html" />

        <section className="seo-guide" aria-labelledby="dew-point-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HUMIDITY &amp; COMFORT GUIDE</p>
            <h2 id="dew-point-guide-heading">
              Why dew point is a better comfort metric than relative humidity
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Interpreting dew point comfort levels</h3>
            <p>
              Because relative humidity changes whenever the air temperature rises or falls, 80% RH
              at 50 °F feels crisp while 80% RH at 85 °F feels oppressive. Dew point stays steady
              as long as moisture content is unchanged: below 55 °F feels dry, 55–64 °F feels
              comfortable to slightly sticky, and 70 °F+ feels muggy. Combine this with the{" "}
              <Link href="/heat-index-calculator.html">Heat Index Calculator</Link> for summer
              safety or the <Link href="/wind-chill-calculator.html">Wind Chill Calculator</Link>{" "}
              for winter planning.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What happens when relative humidity reaches 100%?</summary>
                <p>
                  At 100% relative humidity, the dew point equals the air temperature, meaning the
                  air is fully saturated and water vapor begins condensing into fog, mist, or dew.
                </p>
              </details>
              <details>
                <summary>Can the dew point ever be higher than the air temperature?</summary>
                <p>
                  In equilibrium atmospheric conditions, no—if air cools below its dew point, excess
                  moisture condenses out until the dew point matches the air temperature.
                </p>
              </details>
              <details>
                <summary>What is a comfortable indoor dew point?</summary>
                <p>
                  Most people find indoor dew points between 45 °F and 55 °F (7 °C to 13 °C)
                  comfortable, which helps prevent both dry skin and mold growth.
                </p>
              </details>
              <details>
                <summary>Can I solve for relative humidity if I know the dew point?</summary>
                <p>
                  Yes. Select the <strong>Find Relative Humidity</strong> mode above and enter the
                  air temperature and dew point temperature.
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
              💧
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
          <span aria-hidden="true">◎</span> All dew point calculations run locally in your browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
