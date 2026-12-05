import type { Metadata } from "next";
import Link from "next/link";
import { DateCalculator } from "@/components/date-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Date Calculator" },
  description:
    "Calculate exact days, weeks, and business days between two dates, or add and subtract years, months, weeks, and days from any calendar date.",
  alternates: { canonical: "/date-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Date Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Gregorian date difference and date offset calculator supporting business-day counts, inclusive end-day toggle, and month-end clamping.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DateCalculatorPage() {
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
        <span aria-current="page">Date Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Date Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="date-calculator.html"
        mobileRailAtContentBreak>

      <DateCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Calendar duration &amp; date offset rules</h2>
          <p>
            All date arithmetic runs in UTC date-only mode so Daylight Saving Time transitions never
            cause 23-hour or 25-hour off-by-one errors.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Days Between Two Dates</h3>
                <p>
                  By default, the span counts whole days between the start and end date (excluding
                  the end date). Enable &ldquo;Include end day&rdquo; to count both endpoints
                  inclusively, such as for multi-day event or leave durations.
                </p>
                <code>Total Days = |End − Start| + (Include End Day ? 1 : 0)</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Business Days &amp; Weekends</h3>
                <p>
                  Business days count Monday through Friday across the selected span, while weekend
                  days count Saturdays and Sundays. Public holidays are not excluded automatically.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Adding or Subtracting Offsets</h3>
                <p>
                  Years and months are applied first with month-end clamping (e.g., Jan 31 + 1 month
                  = Feb 28 in a common year or Feb 29 in a leap year), followed by exact weeks and
                  days.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>Full year 2026 (Jan 1 – Dec 31)</h2>
            <div className="example-equation">
              <span>2026-01-01</span>
              <span>to 2026-12-31</span>
              <strong>= 364 days (excl. end)</strong>
            </div>
            <p>
              Excluding the end day gives 364 days (52 weeks, 260 weekdays, 104 weekend days).
              Checking &ldquo;Include end day&rdquo; gives 365 days and 261 weekdays.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Input dates must be valid Gregorian dates between 1800 and 2200.</li>
              <li>Business days count Monday–Friday and do not subtract regional public holidays.</li>
              <li>If the end date is earlier than the start date, the absolute span is shown.</li>
              <li>All calculations run locally in your browser with zero server requests.</li>
            </ul>
          </section>
        </aside>
      </div>
      <PageAdRailMobileInline categoryId="other" currentPath="date-calculator.html" />

      <section className="seo-guide" aria-labelledby="date-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">DATE ARITHMETIC GUIDE</p>
          <h2 id="date-guide-heading">How date differences, business days, and offsets work</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Days Between Two Dates vs. Add/Subtract Duration</h3>
          <p>
            Use the mode picker to switch between measuring the span between a{" "}
            <strong>Start Date</strong> and <strong>End Date</strong>, or shifting a{" "}
            <strong>Start Date</strong> forward or backward by years, months, weeks, and days. In
            difference mode, you get the exact calendar span in days, weeks, weekdays, and weekend
            days. In add/subtract mode, you get the resulting target calendar date and day of the
            week.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>How &ldquo;Include end day&rdquo; and business-day counting work</h3>
          <ul>
            <li>
              <strong>Exclusive vs. inclusive counts:</strong> Leaving{" "}
              <strong>Include end day</strong> unchecked measures elapsed nights or intervals (for
              example, Jan 1 to Jan 2 is 1 day). Checking <strong>Include end day</strong> counts
              both the start and end dates (Jan 1 to Jan 2 becomes 2 days), which is standard for
              PTO, billing days, or multi-day events.
            </li>
            <li>
              <strong>Business days (Mon–Fri):</strong> Weekday counts include every Monday through
              Friday in the span and separate out Saturdays and Sundays. Regional or federal public
              holidays are not automatically deducted.
            </li>
            <li>
              <strong>Month-end clamping:</strong> When adding or subtracting months or years, a
              day like the 31st clamps to the last valid day of the target month (for example, Jan 31
              + 1 month lands on Feb 28 in a common year or Feb 29 in a leap year).
            </li>
          </ul>
        </div>

        <div className="seo-guide__section">
          <h3>Related date and scheduling calculators</h3>
          <p>
            Need to calculate someone&apos;s exact chronological age and next birthday countdown?
            Try our <Link href="/age-calculator.html">Age Calculator</Link>. For a quick countdown or
            day-of-year lookup, use the <Link href="/day-counter.html">Day Counter</Link>. If you
            are totaling weekly shift hours and breaks rather than calendar days, switch to our{" "}
            <Link href="/time-card-calculator.html">Time Card Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>When should I check &ldquo;Include end day&rdquo;?</summary>
              <p>
                Check <strong>Include end day</strong> when both the first and last dates are active
                days in your count—such as a 5-day conference from Monday through Friday or paid time
                off dates. Leave it unchecked for hotel nights or elapsed intervals.
              </p>
            </details>
            <details>
              <summary>Does the business-day count exclude public holidays?</summary>
              <p>
                No. Business days count all Monday–Friday weekdays in your selected range. Because
                holiday calendars vary by country, state, and employer, subtract any applicable
                holidays manually from the weekday total.
              </p>
            </details>
            <details>
              <summary>What happens if I add 1 month to January 31?</summary>
              <p>
                Because February does not have 31 days, the calculator clamps the result to the end
                of February—February 28 in standard years or February 29 in leap years.
              </p>
            </details>
            <details>
              <summary>What if my End Date is earlier than my Start Date?</summary>
              <p>
                The calculator automatically takes the absolute span between the two dates, so you
                still receive accurate total days, weeks, and weekday counts without needing to
                swap the inputs.
              </p>
            </details>
          </div>
        </div>
      </section>

      <section className="related-section" aria-labelledby="related-heading">
        <div className="section-heading section-heading--simple">
          <div>
            <p className="eyebrow">KEEP EXPLORING</p>
            <h2 id="related-heading">Related date &amp; everyday tools</h2>
          </div>
        </div>
        <div className="related-card">
          <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
            ◷
          </span>
          <div>
            <strong>Other Calculators</strong>
            <p>Browse date, time, GPA, tipping, conversion, and everyday utility tools.</p>
          </div>
          <Link href="/other-calculator.html" aria-label="Browse other calculators">
            View tools <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <p className="privacy-note">
        <span aria-hidden="true">◎</span> Your dates are calculated locally in this browser and are
        never sent to a server.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
