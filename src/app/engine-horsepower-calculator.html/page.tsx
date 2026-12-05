import type { Metadata } from "next";
import Link from "next/link";
import { EngineHorsepowerCalculator } from "@/components/engine-horsepower-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Engine Horsepower Calculator" },
  description:
    "Estimate wheel and crank horsepower from quarter-mile elapsed time (ET) or trap speed and total vehicle weight using empirical NHRA formulas.",
  alternates: { canonical: "/engine-horsepower-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Engine Horsepower Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Empirical quarter-mile ET and trap-speed engine horsepower estimator with wheel and crank HP outputs.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function EngineHorsepowerCalculatorPage() {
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
        <span aria-current="page">Engine Horsepower Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Engine Horsepower Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="engine-horsepower-calculator.html"
        mobileRailAtContentBreak>
        <EngineHorsepowerCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Empirical Quarter-Mile Horsepower Formulas</h2>
            <p>
              Dragstrip quarter-mile performance correlates closely with a vehicle&apos;s
              power-to-weight ratio. Classic empirical formulas popularized by Roger Huntington and
              used across NHRA bracket racing estimate wheel horsepower from either elapsed time
              (ET) or trap speed.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Elapsed Time (ET) Method</h3>
                  <p>
                    Using total race weight W (pounds, including driver) and quarter-mile ET
                    (seconds):
                  </p>
                  <code>WHP = W ÷ (ET ÷ 5.825)³</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Trap-Speed Method</h3>
                  <p>
                    Using total weight W (pounds) and finish-line trap speed V (mph), which is less
                    sensitive to launch traction:
                  </p>
                  <code>WHP = W × (V ÷ 234)³</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Wheel HP vs. Crank HP</h3>
                  <p>
                    Quarter-mile formulas estimate power delivered to the wheels (whp). Approximate
                    crank/flywheel HP is shown assuming typical 15% (manual) or 18% (automatic)
                    drivetrain losses.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>3,500 lb Vehicle · 13.5 s Quarter-Mile ET</h2>
              <div className="example-equation">
                <span>W = 3,500 lb, ET = 13.5 s</span>
                <span>(13.5 / 5.825)³ = 12.448</span>
                <strong>≈ 281 whp (~331 crank hp)</strong>
              </div>
              <p>
                A 3,500 lb car running a 13.5-second quarter-mile puts roughly 281 hp to the
                wheels.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Empirical estimates—not a substitute for a calibrated chassis or engine dyno.</li>
                <li>Include driver, fuel, and cargo in vehicle weight for best accuracy.</li>
                <li>Aerodynamic drag, altitude, and wheelspin can skew ET and trap speed.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="engine-horsepower-calculator.html" />

        <section className="seo-guide" aria-labelledby="engine-hp-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PERFORMANCE ESTIMATION GUIDE</p>
            <h2 id="engine-hp-guide-heading">
              ET vs. trap speed: which quarter-mile method is more accurate?
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why trap speed often reflects true power better than ET</h3>
            <p>
              Poor traction off the line can hurt your 60-foot time and add half a second to your
              elapsed time (ET) without reducing your engine&apos;s output. Trap speed at the end
              of the quarter mile is primarily governed by average horsepower and vehicle weight.
              For exact rotational power from torque and RPM, use the{" "}
              <Link href="/horsepower-calculator.html">Horsepower Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Should I include driver weight?</summary>
                <p>
                  Yes. The engine must accelerate the entire race weight—curb weight plus driver,
                  fuel, and any cargo.
                </p>
              </details>
              <details>
                <summary>Do these formulas calculate wheel HP or flywheel HP?</summary>
                <p>
                  They estimate wheel horsepower (whp) because they measure the vehicle&apos;s
                  actual acceleration after drivetrain losses. We also display estimated crank HP
                  assuming 15%–18% drivetrain loss.
                </p>
              </details>
              <details>
                <summary>Why do the ET and trap-speed methods give slightly different numbers?</summary>
                <p>
                  Both are empirical approximations. Wheelspin lowers the ET estimate, while high
                  aerodynamic drag at high speeds lowers the trap-speed estimate.
                </p>
              </details>
              <details>
                <summary>Can I enter weight in kilograms and speed in km/h?</summary>
                <p>
                  Yes. Select kg or US tons for weight and km/h or m/s for trap speed; the engine
                  converts to pounds and mph automatically.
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
              🏎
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
          <span aria-hidden="true">◎</span> All engine horsepower calculations run locally in your
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
