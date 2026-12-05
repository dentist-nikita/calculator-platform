import type { Metadata } from "next";
import Link from "next/link";
import { PaceCalculator } from "@/components/pace-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Pace Calculator" },
  description:
    "Calculate running or walking pace, finish time, or distance with quick race presets (5K, 10K, Half Marathon, Marathon), speed in mph/kph, and projected split times.",
  alternates: { canonical: "/pace-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pace Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Solve for running or walking pace, total time, or distance with race presets and projected split times.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PaceCalculatorPage() {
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
        <span aria-current="page">Pace Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Pace Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="pace-calculator.html"
        mobileRailAtContentBreak>
        <PaceCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Pace, time &amp; distance equations</h2>
            <p>
              Pace measures elapsed time per unit of distance (such as minutes per mile or minutes
              per kilometer), while speed measures distance covered per hour.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Calculate Pace</h3>
                  <p>
                    Convert elapsed <strong>Time</strong> to total seconds and divide by{" "}
                    <strong>Distance</strong> (in miles or kilometers):
                  </p>
                  <code>Pace (sec/unit) = Total Seconds ÷ Distance</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Calculate Finish Time</h3>
                  <p>
                    Multiply your target <strong>Pace</strong> by your race{" "}
                    <strong>Distance</strong> to project finish times for any event:
                  </p>
                  <code>Total Seconds = Pace (sec/unit) × Distance</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Calculate Distance &amp; Speed</h3>
                  <p>
                    Divide total workout <strong>Time</strong> by your <strong>Pace</strong> to
                    find distance covered, and convert to mph or km/h using exact NIST factors (1
                    mi = 1,609.344 m):
                  </p>
                  <code>Distance = Time ÷ Pace · Speed = Distance ÷ Hours</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>5K (5 km) in 25:00</h2>
              <div className="example-equation">
                <span>1,500 sec ÷ 5 km</span>
                <span>= 05:00 / km</span>
                <strong>= 08:03 / mile (7.46 mph)</strong>
              </div>
              <p>
                Holding that same pace projects a 10K in 50:00, a Half Marathon in 1:45:29, and a
                full Marathon in 3:30:59.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Projected race splits assume even pacing across the full distance and do not
                  model elevation, heat, wind, or late-race fatigue.
                </li>
                <li>
                  Time and pace accept <code>mm:ss</code> or <code>hh:mm:ss</code> format (seconds
                  and minutes under 60).
                </li>
                <li>
                  Exact distance definitions: 1 mile = 1,609.344 m, Half Marathon = 21,097.5 m,
                  Marathon = 42,195 m.
                </li>
                <li>All calculations run locally in your browser; nothing is stored or sent.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="pace-calculator.html" />

        <section className="seo-guide" aria-labelledby="pace-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RUNNING &amp; PACING GUIDE</p>
            <h2 id="pace-guide-heading">
              How to use pace, finish-time, and split projections in training
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Choosing between Pace, Time, and Distance modes</h3>
            <p>
              Use <strong>Calculate Pace</strong> after a time trial or race to see both your
              per-mile and per-kilometer splits. Switch to <strong>Calculate Time</strong> when
              planning a goal race—pick a preset like <strong>5K</strong>, <strong>10K</strong>,{" "}
              <strong>Half Marathon</strong>, or <strong>Marathon</strong> and enter your target
              pace. Use <strong>Calculate Distance</strong> when you ran for a fixed duration on a
              treadmill or track and want total mileage.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Even splits vs. negative splits on race day</h3>
            <p>
              The projected race split table assumes constant effort from start to finish. In
              longer events like the Half Marathon or Marathon, many coaches recommend starting
              5–10 seconds per mile slower than goal pace for the first few miles before settling
              into goal pace—known as a negative split—to preserve glycogen and avoid late-race
              fade.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Fueling your training mileage</h3>
            <p>
              Higher weekly mileage increases daily energy needs. Estimate your daily calorie burn
              with our <Link href="/tdee-calculator.html">TDEE Calculator</Link> or{" "}
              <Link href="/calorie-calculator.html">Calorie Calculator</Link>, and balance
              carbohydrates and protein for recovery on the{" "}
              <Link href="/macro-calculator.html">Macro Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I convert min/mile pace to min/km pace?</summary>
                <p>
                  Because 1 mile equals 1.609344 kilometers, divide your per-mile pace (in seconds)
                  by 1.609344 to get your per-kilometer pace. For example, an 8:00/mile (480 sec)
                  pace equals roughly 4:58/km.
                </p>
              </details>
              <details>
                <summary>How should I format Time and Pace inputs?</summary>
                <p>
                  Enter values as <code>mm:ss</code> (such as <code>08:00</code> or{" "}
                  <code>25:00</code>) or <code>hh:mm:ss</code> (such as <code>01:45:30</code>) for
                  longer runs.
                </p>
              </details>
              <details>
                <summary>What distances are used for Half Marathon and Marathon presets?</summary>
                <p>
                  The calculator uses official World Athletics road-race distances: 21,097.5 meters
                  (13.1094 miles) for the Half Marathon and 42,195 meters (26.2188 miles) for the
                  Marathon.
                </p>
              </details>
              <details>
                <summary>Why is my treadmill speed in mph different from my pace?</summary>
                <p>
                  Speed (mph) equals 60 divided by your pace in minutes per mile. For example, a
                  10:00/mile pace equals 6.0 mph, and an 8:00/mile pace equals 7.5 mph.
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
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">♥</span>
            <div>
              <strong>Fitness &amp; Health Calculators</strong>
              <p>Explore BMI, body fat, BMR, TDEE, calorie, and macro calculators.</p>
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
          <span aria-hidden="true">◎</span> Your workout times and distances are calculated locally
          in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
