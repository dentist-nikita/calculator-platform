import type { Metadata } from "next";
import Link from "next/link";
import { BacCalculator } from "@/components/bac-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "BAC Calculator" },
  description:
    "Estimate Blood Alcohol Concentration (BAC%) and time to 0.00% using the Widmark formula from body weight, sex, standard drinks or alcohol grams, and hours elapsed.",
  alternates: { canonical: "/bac-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "BAC Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate Blood Alcohol Concentration (BAC%) and time to 0.00% using the Widmark formula. Estimate only — never use to determine fitness to drive.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BacCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/fitness-and-health-calculator.html">Fitness &amp; Health Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">BAC Calculator</span>
      </nav>

      <h1 className="calculator-page__title">BAC Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="bac-calculator.html"
        mobileRailAtContentBreak>
        <BacCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>The Widmark blood alcohol formula</h2>
            <p>
              Developed by Swedish chemist Erik Widmark, the Widmark equation estimates Blood
              Alcohol Concentration (BAC%) from pure ethanol consumed, body weight, sex-specific
              body water distribution (<em>r</em>), and average hepatic elimination over time.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>US Standard Drink Conversion</h3>
                  <p>
                    Per NIAAA, one US standard drink contains <strong>14 grams</strong> of pure
                    ethanol (roughly 12 oz of 5% beer, 5 oz of 12% wine, or 1.5 oz of 40% spirits).
                  </p>
                  <code>Alcohol (g) = Standard Drinks × 14</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Widmark Distribution &amp; Elimination</h3>
                  <p>
                    Using body weight in grams and Widmark factor <em>r</em> (0.68 male, 0.55
                    female), minus average elimination of 0.015% per hour:
                  </p>
                  <code>
                    BAC% = max(0, [Alcohol (g) ÷ (Weight (g) × r)] × 100 − 0.015 × Hours)
                  </code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Estimated Time to 0.00%</h3>
                  <p>
                    Divides the remaining estimated BAC% by the average 0.015%/hour clearance rate:
                  </p>
                  <code>Hours to 0.00% = Current Estimated BAC% ÷ 0.015</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Male · 170 lbs · 3 drinks · 2 hours</h2>
              <div className="example-equation">
                <span>42 g ÷ (77,111 g × 0.68) × 100 = 0.080% peak</span>
                <span>0.080% − (0.015 × 2 hrs)</span>
                <strong>Est. BAC = 0.050% · ~3.3 hrs to 0.00%</strong>
              </div>
              <p>
                Even below 0.08%, coordination and reaction time are already measurably impaired.
              </p>
            </section>

            <section className="notes-card">
              <h2>Critical safety disclaimer</h2>
              <ul>
                <li>
                  <strong>Estimate only — never use to determine fitness to drive:</strong> Impairment
                  begins well below 0.08%, and actual BAC can be significantly higher or lower than
                  a population formula predicts.
                </li>
                <li>
                  Food intake, drink pour size, body composition, liver health, and medications
                  dramatically alter absorption and elimination.
                </li>
                <li>
                  US legal limits: 0.08% in most states, 0.05% in Utah, and 0.00%–0.02% zero
                  tolerance for drivers under 21 or commercial drivers (0.04%).
                </li>
                <li>All inputs stay in your browser and are never transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="bac-calculator.html" />

        <section className="seo-guide" aria-labelledby="bac-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ALCOHOL SAFETY GUIDE</p>
            <h2 id="bac-guide-heading">Understanding Widmark assumptions and real-world limits</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why Widmark estimates differ from a breathalyzer or blood test</h3>
            <p>
              The Widmark formula assumes instantaneous absorption and a fixed{" "}
              <strong>0.015%/hr</strong> elimination rate. In reality, drinking on an empty stomach
              produces a sharper, faster peak, whereas drinking with a meal slows absorption.
              Likewise, craft beers (7–9% ABV), large wine pours, or mixed cocktails often contain
              1.5 to 2+ standard drinks per glass.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related health &amp; clinical tools</h3>
            <p>
              Explore your metabolic baseline with our{" "}
              <Link href="/bmr-calculator.html">BMR Calculator</Link>, check daily energy needs on
              the <Link href="/tdee-calculator.html">TDEE Calculator</Link>, or view kidney
              filtration estimates on the <Link href="/gfr-calculator.html">GFR Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can I use this BAC calculator to decide if I am safe to drive?</summary>
                <p>
                  <strong>No.</strong> Never use any online calculator to decide whether to drive.
                  Even small amounts of alcohol impair judgment and reaction time, and only a
                  calibrated breath or blood test measures actual BAC.
                </p>
              </details>
              <details>
                <summary>What counts as one US standard drink?</summary>
                <p>
                  One US standard drink equals 14 grams of pure ethanol: 12 fl oz of 5% beer, 5 fl
                  oz of 12% wine, or 1.5 fl oz of 80-proof (40%) distilled spirits.
                </p>
              </details>
              <details>
                <summary>Does coffee, water, or a cold shower lower BAC faster?</summary>
                <p>
                  No. Only time allows the liver to metabolize alcohol. Coffee may make you feel
                  more alert, but it does not reduce blood alcohol concentration or restore driving
                  coordination.
                </p>
              </details>
              <details>
                <summary>Why does sex change the estimated BAC?</summary>
                <p>
                  Because alcohol distributes primarily in body water, and women on average have a
                  lower percentage of body water per kilogram than men (Widmark <em>r</em> = 0.55 vs.
                  0.68), the same dose produces a higher concentration in blood.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related health &amp; fitness tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              ♥
            </span>
            <div>
              <strong>Fitness &amp; Health Calculators</strong>
              <p>Explore GFR, BMI, BMR, TDEE, calorie, and pregnancy calculators.</p>
            </div>
            <Link
              href="/fitness-and-health-calculator.html"
              aria-label="Browse fitness and health calculators"
            >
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
