import type { Metadata } from "next";
import Link from "next/link";
import { AgeCalculator } from "@/components/age-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Age Calculator" },
  description:
    "Calculate exact chronological age in years, months, and days, plus total months, weeks, days, hours, and your next birthday countdown with leap-year accuracy.",
  alternates: { canonical: "/age-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Age Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Exact Gregorian calendar age calculator showing years, months, days, total elapsed units, and next birthday countdown.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AgeCalculatorPage() {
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
        <span aria-current="page">Age Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Age Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="age-calculator.html"
        mobileRailAtContentBreak>

      <AgeCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>Exact Gregorian calendar age</h2>
          <p>
            Unlike rough 365-day estimates, chronological age depends on the actual lengths of
            months (28 to 31 days) and leap years. This calculator uses UTC date-only arithmetic so
            Daylight Saving Time changes never shift your day count.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Years, Months &amp; Days</h3>
                <p>
                  We count the largest whole number of calendar months from your birth date to the
                  target date, then measure the remaining days from that monthly anniversary.
                </p>
                <code>Age = (Years, Months) + Remaining Days</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Leap-Year (Feb 29) &amp; Month-End Rules</h3>
                <p>
                  For birthdates on February 29 or the 31st of a month, shorter months clamp the
                  monthly anniversary to the last day of that month (Feb 28 in common years, Feb 29
                  in leap years) so age progresses monotonically without negative days.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Elapsed Totals &amp; Next Birthday</h3>
                <p>
                  Total days are computed from exact UTC day timestamps (86,400,000 ms/day), then
                  converted into weeks, hours, and minutes. Next birthday countdown measures exact
                  days remaining until your next anniversary.
                </p>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>Born June 15, 1995 · As of Dec 1, 2026</h2>
            <div className="example-equation">
              <span>1995-06-15</span>
              <span>to 2026-12-01</span>
              <strong>= 31 yr, 5 mo, 16 d</strong>
            </div>
            <p>
              That equals 377 months and 16 days, or 11,492 total days (1,641 weeks, 5 days), with
              196 days until the next birthday on June 15, 2027.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Uses the proleptic Gregorian calendar for years 1800 through 2200.</li>
              <li>Target date must be on or after the date of birth.</li>
              <li>Feb 29 birthdays are observed on Feb 28 in non-leap years.</li>
              <li>Time-of-day is not included; total hours equal total calendar days × 24.</li>
            </ul>
          </section>
        </aside>
      </div>
      <PageAdRailMobileInline categoryId="other" currentPath="age-calculator.html" />

      <section className="seo-guide" aria-labelledby="age-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">AGE CALCULATION GUIDE</p>
          <h2 id="age-guide-heading">How chronological age, leap years, and calendar months work</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Counting months of varying lengths (28 to 31 days)</h3>
          <p>
            Enter your <strong>Date of Birth</strong> and set <strong>Age at the Date of</strong> to
            any past, present, or future date. Because Gregorian months range from 28 to 31 days,
            exact chronological age is not a fixed division by 30 or 365. Instead, the calculator
            counts completed calendar years and months from your monthly anniversary, then counts the
            remaining days up to the target date.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>February 29 leap-year birthdays and month-end rules</h3>
          <p>
            If your <strong>Date of Birth</strong> falls on February 29 or the 31st of a month,
            shorter months do not have a matching day number. In non-leap years, a Feb 29 anniversary
            clamps to February 28 so your age advances cleanly without skipping or producing
            negative day remainders. Similarly, birthdates on the 31st clamp to the 30th in
            30-day months and to the 28th or 29th in February.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Inclusive vs. exclusive date conventions</h3>
          <p>
            Chronological age uses an exclusive start-to-end span: someone born today is 0 days old,
            and turns 1 day old tomorrow. If you need an inclusive day count (such as counting both
            the start and end dates of an event or contract), use our{" "}
            <Link href="/date-calculator.html">Date Calculator</Link> with its &ldquo;Include end
            day&rdquo; option or our <Link href="/day-counter.html">Day Counter</Link>. For hours,
            minutes, and seconds between timestamps, try the{" "}
            <Link href="/time-duration-calculator.html">Time Duration Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>How are leap-year (February 29) birthdays handled?</summary>
              <p>
                In leap years, your birthday anniversary is February 29. In common (non-leap) years,
                the monthly and annual anniversary clamps to February 28 so the year count increments
                on schedule.
              </p>
            </details>
            <details>
              <summary>Why does &ldquo;total days&rdquo; differ from 365 × years?</summary>
              <p>
                Every four years (with century exceptions like 1900) includes a 366-day leap year,
                and individual months vary between 28 and 31 days. Total days are computed from exact
                UTC calendar dates rather than a 365-day approximation.
              </p>
            </details>
            <details>
              <summary>Can I calculate how old I will be on a future date?</summary>
              <p>
                Yes. Change <strong>Age at the Date of</strong> to any future Gregorian date up to
                the year 2200 to project your exact age on a milestone, retirement, or graduation
                date.
              </p>
            </details>
            <details>
              <summary>Does Daylight Saving Time affect the day or hour count?</summary>
              <p>
                No. All calculations use UTC date-only arithmetic, so spring-forward (23-hour) and
                fall-back (25-hour) transitions never cause off-by-one day errors.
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
