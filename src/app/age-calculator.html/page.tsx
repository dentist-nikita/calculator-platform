import type { Metadata } from "next";
import Link from "next/link";
import { AgeCalculator } from "@/components/age-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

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

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">OTHERS · DATE &amp; TIME</p>
          <h1>Age Calculator</h1>
          <p>
            Find your exact calendar age in years, months, and days between a birth date and any
            target date, along with total weeks, days, hours, and your next birthday countdown.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">
          ⏱
        </span>
      </header>
      <PageAdRailLayout categoryId="other" currentPath="age-calculator.html">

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
