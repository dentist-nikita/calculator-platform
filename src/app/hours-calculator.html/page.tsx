import type { Metadata } from "next";
import Link from "next/link";
import { HoursCalculator } from "@/components/hours-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Hours Calculator" },
  description:
    "Calculate hours and minutes between two clock times or two dates and times, with optional break deductions, overnight shift support, and decimal hours.",
  alternates: { canonical: "/hours-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Hours Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate elapsed hours, minutes, and decimal hours between two times or dates with optional break deduction.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function HoursCalculatorPage() {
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
        <span aria-current="page">Hours Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Hours Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="hours-calculator.html"
        mobileRailAtContentBreak>
        <HoursCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Elapsed hours &amp; decimal conversion</h2>
            <p>
              Whether you are logging a single shift or measuring a multi-day project window, this
              calculator converts both start and end times to exact minutes, subtracts any unpaid
              break, and outputs both hours-and-minutes and payroll-ready decimal hours.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>24-Hour Minute Normalization</h3>
                  <p>
                    12-hour AM/PM times are converted to minutes since midnight (0 to 1,439), where
                    12:00 AM = 0 and 12:00 PM = 720.
                  </p>
                  <code>Net Minutes = End Minutes − Start Minutes − Break</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Overnight Shift Wrapping</h3>
                  <p>
                    In Between Two Times mode, if the end time is earlier than the start time (for
                    example, 10:15 PM to 6:45 AM), 1,440 minutes (24 hours) are added automatically.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Decimal Hours for Payroll</h3>
                  <p>
                    Net minutes are divided by 60 so 30 minutes becomes 0.50 hours and 15 minutes
                    becomes 0.25 hours.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>8:30 AM to 5:30 PM · 30 min break</h2>
              <div className="example-equation">
                <span>510 min</span>
                <span>to 1,050 min − 30</span>
                <strong>= 8 hr 30 min (8.50 hrs)</strong>
              </div>
              <p>
                9 gross hours minus a 30-minute unpaid lunch equals 510 net minutes, or 8.50
                decimal hours.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Between Two Dates &amp; Times uses UTC date arithmetic (24-hour days).</li>
                <li>Break deduction cannot exceed the gross elapsed shift duration.</li>
                <li>Time inputs use H:MM format (minutes 00–59).</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="hours-calculator.html" />

        <section className="seo-guide" aria-labelledby="hours-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">HOURS &amp; PAYROLL GUIDE</p>
            <h2 id="hours-guide-heading">Converting clock hours to decimal hours and tracking shifts</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How decimal hours work on timesheets</h3>
            <p>
              Payroll software multiplies an hourly wage by decimal hours rather than base-60
              minutes. For example, 8 hours and 45 minutes is 8.75 hours (because 45 ÷ 60 = 0.75),
              not 8.45. Always use the Decimal Hours output when multiplying by an hourly rate.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related timekeeping tools</h3>
            <p>
              Need to total an entire Monday–Sunday workweek with overtime? Use our{" "}
              <Link href="/time-card-calculator.html">Time Card Calculator</Link>. Need seconds
              precision between two timestamps? Try the{" "}
              <Link href="/time-duration-calculator.html">Time Duration Calculator</Link> or add
              durations with the <Link href="/time-calculator.html">Time Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How does the calculator handle overnight shifts?</summary>
                <p>
                  In Between Two Times mode, any end time earlier than the start time is treated as
                  the next morning (+24 hours) and labeled as an overnight shift.
                </p>
              </details>
              <details>
                <summary>Can I subtract an unpaid lunch break?</summary>
                <p>
                  Yes. Expand &ldquo;Optional break deduction&rdquo; and enter the break length in
                  minutes (for example, 30 or 45).
                </p>
              </details>
              <details>
                <summary>What is the difference between 12:00 AM and 12:00 PM?</summary>
                <p>
                  12:00 AM is midnight (00:00 in 24-hour time, start of the day) and 12:00 PM is
                  noon (12:00 in 24-hour time).
                </p>
              </details>
              <details>
                <summary>Can I calculate hours across multiple days?</summary>
                <p>
                  Yes. Switch to &ldquo;Between Two Dates &amp; Times&rdquo; to enter both start
                  and end calendar dates.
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
          <span aria-hidden="true">◎</span> Your shift times are calculated locally in this browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
