import type { Metadata } from "next";
import Link from "next/link";
import { SleepCalculator } from "@/components/sleep-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Sleep Calculator" },
  description:
    "Calculate ideal bedtimes or wake-up times based on 90-minute sleep cycles and your fall-asleep latency.",
  alternates: { canonical: "/sleep-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Sleep Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate optimal bedtimes and wake-up times aligned with 90-minute NREM/REM sleep cycles.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SleepCalculatorPage() {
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
        <span aria-current="page">Sleep Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Sleep Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="sleep-calculator.html"
        mobileRailAtContentBreak>
        <SleepCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>90-minute sleep cycles and sleep latency</h2>
            <p>
              Human sleep progresses through repeating cycles of light sleep, deep slow-wave sleep,
              and REM sleep lasting roughly <strong>90 minutes</strong> on average. Waking up at
              the end of a cycle—rather than mid-deep-sleep—can reduce morning grogginess (sleep
              inertia).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Wake-Up Time Mode</h3>
                  <p>Subtracts 3–6 cycles (90 min each) plus your fall-asleep latency:</p>
                  <code>Bedtime = Wake Time − (Cycles × 90 min + Latency)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Bedtime Mode</h3>
                  <p>Adds fall-asleep latency plus 3–6 cycles to find wake-up targets:</p>
                  <code>Wake Time = Bedtime + Latency + (Cycles × 90 min)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Recommended Adult Duration</h3>
                  <p>
                    The CDC and American Academy of Sleep Medicine recommend{" "}
                    <strong>7 to 9 hours</strong> per night for adults—corresponding to 5 or 6 full
                    90-minute cycles.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Wake at 6:30 AM · 15 min latency</h2>
              <div className="example-equation">
                <span>5 cycles = 5 × 90 min = 7h 30m</span>
                <span>7h 30m + 15m latency = 7h 45m before 6:30 AM</span>
                <strong>Go to bed at 10:45 PM (or 9:15 PM for 6 cycles)</strong>
              </div>
              <p>
                Going to bed at 10:45 PM gives you ~15 minutes to fall asleep and 5 complete
                90-minute cycles by 6:30 AM.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses a 90-minute population average; individual cycles range from 70 to 120 minutes.</li>
                <li>Does not account for awakenings during the night or individual sleep disorders.</li>
                <li>Informational wellness tool—not medical advice.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="sleep-calculator.html" />

        <section className="seo-guide" aria-labelledby="sleep-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SLEEP HYGIENE GUIDE</p>
            <h2 id="sleep-guide-heading">Why consistent wake times matter most</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Aligning circadian rhythm with sleep cycles</h3>
            <p>
              Keeping a consistent wake-up time—even on weekends—anchors your circadian clock better
              than chasing exact cycle math alone. For other daily utilities, browse our{" "}
              <Link href="/other-calculator.html">Other Calculators</Link> directory.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How long is one human sleep cycle?</summary>
                <p>
                  Most adults average about 90 minutes per cycle (typically between 80 and 100
                  minutes), completing 4 to 6 cycles per night.
                </p>
              </details>
              <details>
                <summary>Why does the calculator add 15 minutes?</summary>
                <p>
                  Healthy adults typically take 10–20 minutes to fall asleep (sleep-onset latency).
                  You can adjust this value from 0 to 60 minutes.
                </p>
              </details>
              <details>
                <summary>Is 4 cycles (6 hours) enough sleep?</summary>
                <p>
                  For most adults, 6 hours is below the CDC/AASM recommended 7–9 hours (5–6 cycles).
                  Chronic short sleep impairs focus, mood, and metabolic health.
                </p>
              </details>
              <details>
                <summary>Is my sleep schedule stored anywhere?</summary>
                <p>
                  No. Everything is calculated locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related everyday utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              🌙
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore Golf Handicap, Bra Size, Shoe Size, and electronics tools.</p>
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
