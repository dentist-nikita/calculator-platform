import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { TimeCalculator } from "@/components/time-calculator";

export const metadata: Metadata = {
  title: { absolute: "Time Calculator" },
  description:
    "Add or subtract days, hours, minutes, and seconds, or shift a 12-hour/24-hour clock time forward or backward with exact base-60 arithmetic.",
  alternates: { canonical: "/time-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Time Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Add or subtract durations in days, hours, minutes, and seconds, or add/subtract time from a clock time.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function TimeCalculatorPage() {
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
        <span aria-current="page">Time Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Time Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="time-calculator.html"
        mobileRailAtContentBreak>
        <TimeCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Base-60 &amp; base-24 time arithmetic</h2>
            <p>
              Unlike base-10 decimals, standard time uses 60 seconds per minute, 60 minutes per
              hour, and 24 hours per day. This calculator converts every component into exact total
              seconds before adding or subtracting, then decomposes the result back into days,
              hours, minutes, and seconds.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Normalize to Total Seconds</h3>
                  <p>
                    Each duration is converted using exact SI-aligned multipliers: 1 minute = 60 s,
                    1 hour = 3,600 s, and 1 standard day = 86,400 s.
                  </p>
                  <code>Total Seconds = (d × 86,400) + (h × 3,600) + (m × 60) + s</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Carry-Over &amp; Negative Results</h3>
                  <p>
                    When subtracting a larger duration from a smaller one, the signed difference is
                    preserved and formatted with a leading minus sign so you never lose track of
                    deficit hours.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Clock Time Wrap-Around</h3>
                  <p>
                    In Clock Time mode, modular arithmetic modulo 86,400 seconds computes both the
                    resulting 12-hour AM/PM and 24-hour time alongside the exact day offset.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>1d 14h 45m 30s + 11h 30m 45s</h2>
              <div className="example-equation">
                <span>127,530 s</span>
                <span>+ 41,445 s</span>
                <strong>= 2d 2h 16m 15s</strong>
              </div>
              <p>
                Adding 30s + 45s gives 1m 15s; 45m + 30m + 1m gives 1h 16m; 14h + 11h + 1h gives
                1d 2h, totaling 2 days, 2 hours, 16 minutes, and 15 seconds (50.2708 hours).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses fixed 24-hour days (86,400 seconds per day).</li>
                <li>Does not apply local Daylight Saving Time (23-hour or 25-hour) shifts.</li>
                <li>Blank duration fields default to 0; negative inputs are rejected.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="time-calculator.html" />

        <section className="seo-guide" aria-labelledby="time-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TIME ARITHMETIC GUIDE</p>
            <h2 id="time-guide-heading">Adding durations, shifting clock times, and avoiding base-60 errors</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why decimal calculators get time addition wrong</h3>
            <p>
              Entering 1.45 + 0.30 on a standard calculator produces 1.75 instead of 2 hours and 15
              minutes because minutes and seconds roll over at 60 rather than 100. Converting to
              total seconds first guarantees exact carry-over across seconds, minutes, hours, and
              days.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>When to use Hours, Time Duration, or Time Card calculators</h3>
            <p>
              Use this Time Calculator to add or subtract durations or shift a starting clock time.
              If you need elapsed work hours between two clock times, try our{" "}
              <Link href="/hours-calculator.html">Hours Calculator</Link>; for second-level
              precision between two timestamps, use the{" "}
              <Link href="/time-duration-calculator.html">Time Duration Calculator</Link>; and for
              weekly payroll shifts with overtime, use the{" "}
              <Link href="/time-card-calculator.html">Time Card Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I convert the result to decimal hours?</summary>
                <p>
                  The Total Hours stat card automatically divides total seconds by 3,600 so you can
                  enter decimal hours directly into billing or payroll systems.
                </p>
              </details>
              <details>
                <summary>What happens if I subtract a larger time from a smaller time?</summary>
                <p>
                  In duration mode, the calculator displays a negative duration (for example,
                  −1h 15m 30s). In clock-time mode, it wraps backward past midnight and shows the
                  previous-day offset.
                </p>
              </details>
              <details>
                <summary>Can I use 24-hour military time?</summary>
                <p>
                  Yes. In Clock Time mode, switch the Clock Format selector to &ldquo;24-hour&rdquo;
                  to enter hours from 0 to 23.
                </p>
              </details>
              <details>
                <summary>Are blank duration boxes treated as zero?</summary>
                <p>
                  Yes. Any empty days, hours, minutes, or seconds field in duration arithmetic
                  defaults to 0 so you only need to fill in the units you care about.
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
          <span aria-hidden="true">◎</span> All time calculations run locally in your browser and are
          never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
