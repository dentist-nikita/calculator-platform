import type { Metadata } from "next";
import Link from "next/link";
import { DayOfTheWeekCalculator } from "@/components/day-of-the-week-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Day of the Week Calculator" },
  description:
    "Find the exact day of the week for any Gregorian date (1583–9999), plus ISO 8601 week number, day of year, quarter, and leap-year status.",
  alternates: { canonical: "/day-of-the-week-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Day of the Week Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Determine the weekday, ISO 8601 week number, day of year, and leap-year status for any Gregorian date.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function DayOfTheWeekCalculatorPage() {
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
        <span aria-current="page">Day of the Week Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Day of the Week Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="day-of-the-week-calculator.html"
        mobileRailAtContentBreak>
        <DayOfTheWeekCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Gregorian weekday &amp; ISO 8601 week</h2>
            <p>
              Using exact UTC Gregorian calendar arithmetic, this tool maps any date from 1583
              through 9999 to its weekday, monthly occurrence (such as 1st Thursday of July), day of
              year, and ISO 8601 week number.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Gregorian Leap-Year Rule</h3>
                  <p>
                    A year is a leap year (366 days) if it is divisible by 4, except century years
                    must also be divisible by 400 (so 2000 was a leap year, while 1900 was not).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>ISO 8601 Week Numbering</h3>
                  <p>
                    ISO weeks start on Monday, and Week 01 of any year is the week containing the
                    first Thursday of that year (equivalently, January 4).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>July 4, 1776 (1776-07-04)</h2>
              <div className="example-equation">
                <span>1776-07-04</span>
                <span>Day 186 of 366 (Q3)</span>
                <strong>= Thursday</strong>
              </div>
              <p>
                1776 was a leap year, making July 4 the 186th day of the year and the 1st Thursday of
                July.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses the Gregorian calendar (years 1583–9999).</li>
                <li>Historical Julian calendar dates prior to local adoption are not converted.</li>
                <li>ISO 8601 week-year can differ from calendar year near Jan 1 / Dec 31.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="day-of-the-week-calculator.html" />

        <section className="seo-guide" aria-labelledby="dow-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CALENDAR &amp; ISO WEEK GUIDE</p>
            <h2 id="dow-guide-heading">Understanding weekdays, leap years, and ISO 8601 week numbers</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why January 1 can belong to Week 52 or 53 of the prior year</h3>
            <p>
              Under ISO 8601, weeks always run Monday through Sunday and belong to the year
              containing their Thursday. For example, Friday, January 1, 2021 belonged to Week 53 of
              2020 because the Thursday of that week was December 31, 2020.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related calendar tools</h3>
            <p>
              Need to count days or business days between two dates? Try our{" "}
              <Link href="/day-counter.html">Day Counter</Link>. Want to calculate your exact age in
              years, months, and days? Use the{" "}
              <Link href="/age-calculator.html">Age Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Can I look up historical dates like birthdates or anniversaries?</summary>
                <p>
                  Yes. Any Gregorian date from year 1583 through 9999 is supported.
                </p>
              </details>
              <details>
                <summary>What does &ldquo;3rd Monday of January&rdquo; mean?</summary>
                <p>
                  It shows which occurrence of that weekday your date falls on within the month—useful
                  for checking floating holidays like MLK Day or Thanksgiving.
                </p>
              </details>
              <details>
                <summary>How is Day of Year calculated?</summary>
                <p>
                  January 1 is Day 1, and December 31 is Day 365 in common years or Day 366 in leap
                  years.
                </p>
              </details>
              <details>
                <summary>Does my device timezone affect the weekday?</summary>
                <p>
                  No. Calculations use UTC date-only arithmetic so your local timezone never shifts
                  the date.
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
          <span aria-hidden="true">◎</span> Your date lookup runs locally in this browser and is
          never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
