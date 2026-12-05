import type { Metadata } from "next";
import Link from "next/link";
import { DayCounter } from "@/components/day-counter";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Day Counter" },
  description:
    "Count exact calendar days, weeks, weekend days, and business days between two dates, with inclusive end-day and US federal holiday exclusion options.",
  alternates: { canonical: "/day-counter.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Day Counter",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Count calendar days, weeks, weekdays, weekend days, and business days excluding US federal holidays between two dates.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function DayCounterPage() {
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
        <span aria-current="page">Day Counter</span>
      </nav>

      <h1 className="calculator-page__title">Day Counter</h1>
      <PageAdRailLayout categoryId="other" currentPath="day-counter.html"
        mobileRailAtContentBreak>
        <DayCounter />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Calendar days &amp; business day counting</h2>
            <p>
              The Day Counter uses UTC date-only timestamps (86,400,000 ms/day) to compute exact
              Gregorian day spans across leap years and varying month lengths, then separates
              Monday–Friday weekdays from weekends and observed US federal holidays.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Exclusive vs. Inclusive Counting</h3>
                  <p>
                    By default, counting from Jan 1 to Jan 31 yields 30 elapsed days. Checking
                    &ldquo;Include end day&rdquo; adds 1 day (31 days) for inclusive schedules and
                    reservations.
                  </p>
                  <code>Days = (End UTC − Start UTC) ÷ 86,400,000 + (Include End ? 1 : 0)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>US Federal Holidays (5 U.S.C. § 6103)</h3>
                  <p>
                    Fixed-date holidays falling on Saturday are observed on Friday; those falling on
                    Sunday are observed on Monday, matching OPM federal holiday rules.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Jan 1, 2026 to Jan 31, 2026 (Inclusive)</h2>
              <div className="example-equation">
                <span>31 total days</span>
                <span>− 9 weekend − 2 holidays</span>
                <strong>= 20 business days</strong>
              </div>
              <p>
                January 2026 has 31 days (22 weekdays, 9 weekend days). Excluding New Year&apos;s
                Day (Jan 1) and MLK Day (Jan 19) leaves 20 business days.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports proleptic Gregorian dates from 1800 through 2200.</li>
                <li>End date must be on or after the start date.</li>
                <li>Holiday exclusion applies to US federal holidays only.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="day-counter.html" />

        <section className="seo-guide" aria-labelledby="daycounter-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DAY COUNTING GUIDE</p>
            <h2 id="daycounter-guide-heading">Counting calendar days, business days, and federal holidays</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When to include the end day</h3>
            <p>
              Use an exclusive count (unchecked) for hotel nights, age spans, or &ldquo;days
              until&rdquo; countdowns. Check &ldquo;Include end day&rdquo; for work sprints, PTO
              requests, or billing periods where both the first and last date are active days.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related calendar &amp; age tools</h3>
            <p>
              Want to know which weekday a specific date falls on? Try our{" "}
              <Link href="/day-of-the-week-calculator.html">Day of the Week Calculator</Link>. For
              chronological age in years, months, and days, use the{" "}
              <Link href="/age-calculator.html">Age Calculator</Link>, or calculate exact hours and
              seconds with the{" "}
              <Link href="/time-duration-calculator.html">Time Duration Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does the Day Counter account for leap years?</summary>
                <p>
                  Yes. Leap years (including Feb 29 in years divisible by 4, except century years
                  not divisible by 400) are handled automatically.
                </p>
              </details>
              <details>
                <summary>How are weekend holidays handled when excluding holidays?</summary>
                <p>
                  Following US federal (OPM) rules, fixed-date holidays on Saturday are observed on
                  Friday and those on Sunday are observed on Monday, so they are still deducted from
                  weekday business days.
                </p>
              </details>
              <details>
                <summary>What is the difference between Weekdays and Business Days?</summary>
                <p>
                  Weekdays count all Monday–Friday dates in the range. Business Days subtract any
                  selected US federal holidays that fall on weekdays.
                </p>
              </details>
              <details>
                <summary>Can I calculate days between two dates in different centuries?</summary>
                <p>
                  Yes. Any valid Gregorian dates between 1800 and 2200 are supported.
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
          <span aria-hidden="true">◎</span> Your dates are calculated locally in this browser and
          are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
