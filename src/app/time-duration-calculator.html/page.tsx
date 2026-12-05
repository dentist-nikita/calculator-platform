import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { TimeDurationCalculator } from "@/components/time-duration-calculator";

export const metadata: Metadata = {
  title: { absolute: "Time Duration Calculator" },
  description:
    "Find the exact elapsed duration in days, hours, minutes, and seconds between two clock times or two calendar dates and times.",
  alternates: { canonical: "/time-duration-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Time Duration Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Exact elapsed time duration calculator with seconds precision for two clock times or two date-time timestamps.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function TimeDurationCalculatorPage() {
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
        <span aria-current="page">Time Duration Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Time Duration Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="time-duration-calculator.html"
        mobileRailAtContentBreak>
        <TimeDurationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Second-level elapsed duration</h2>
            <p>
              When minutes alone are not precise enough—such as timing races, video edits, lab
              runs, or server uptime—this calculator measures the exact difference in seconds and
              breaks it down into days, hours, minutes, and seconds.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Exact Seconds Difference</h3>
                  <p>
                    Both start and end timestamps are converted to UTC seconds (1 day = 86,400 s)
                    so Daylight Saving transitions never distort elapsed counts.
                  </p>
                  <code>Elapsed Seconds = End Timestamp − Start Timestamp</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Overnight Time-Only Wrap</h3>
                  <p>
                    In Between Two Times mode, an end time earlier than the start time wraps across
                    midnight (+86,400 seconds) automatically.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>8:30:15 AM to 5:45:50 PM</h2>
              <div className="example-equation">
                <span>30,615 s</span>
                <span>to 63,950 s</span>
                <strong>= 9h 15m 35s (33,335 s)</strong>
              </div>
              <p>
                The elapsed duration is 9 hours, 15 minutes, and 35 seconds, equal to 555.5833
                minutes or 9.2597 decimal hours.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Date-time mode supports Gregorian years 1800–2200.</li>
                <li>Uses fixed 86,400-second UTC days without DST adjustments.</li>
                <li>Blank minutes or seconds fields default to 0.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="time-duration-calculator.html" />

        <section className="seo-guide" aria-labelledby="duration-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DURATION MEASUREMENT GUIDE</p>
            <h2 id="duration-guide-heading">Measuring exact time intervals across hours, minutes, and seconds</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Time Duration vs. Hours Calculator</h3>
            <p>
              Use this Time Duration Calculator when you need seconds precision or multi-day
              date-and-time spans. If you only need hours and minutes with an unpaid lunch break
              deduction, try our <Link href="/hours-calculator.html">Hours Calculator</Link>. For
              calendar day counts without times, use the{" "}
              <Link href="/day-counter.html">Day Counter</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can I enter 24-hour military times?</summary>
                <p>
                  Yes. Switch Start Format or End Format to &ldquo;24-hour&rdquo; to enter hours
                  from 0 to 23.
                </p>
              </details>
              <details>
                <summary>How are multi-day durations calculated?</summary>
                <p>
                  Switch to &ldquo;Between Two Dates &amp; Times&rdquo; to pick both start and end
                  calendar dates along with exact hours, minutes, and seconds.
                </p>
              </details>
              <details>
                <summary>What if I leave the seconds field blank?</summary>
                <p>
                  Empty minute or second fields default to 0, while hour fields are required.
                </p>
              </details>
              <details>
                <summary>Does Daylight Saving Time affect multi-day results?</summary>
                <p>
                  No. Calculations use UTC date-time arithmetic so every day is treated as an exact
                  24-hour (86,400-second) period.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related date &amp; time tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ◷
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse date, time, housing, conversion, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> All duration calculations run locally in your browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
