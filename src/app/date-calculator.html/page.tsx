import type { Metadata } from "next";
import Link from "next/link";
import { DateCalculator } from "@/components/date-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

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

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">OTHERS · DATE &amp; TIME</p>
          <h1>Date Calculator</h1>
          <p>
            Count the exact days, weeks, and weekdays between two dates, or add and subtract years,
            months, weeks, and days to find a future or past date.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">
          📅
        </span>
      </header>
      <PageAdRailLayout categoryId="other" currentPath="date-calculator.html">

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
