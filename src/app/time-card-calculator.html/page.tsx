import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { TimeCardCalculator } from "@/components/time-card-calculator";

export const metadata: Metadata = {
  title: { absolute: "Time Card Calculator" },
  description:
    "Calculate weekly work hours, daily break deductions, regular vs. overtime hours (FLSA 40-hour threshold), and estimated gross pay on a 7-day time card.",
  alternates: { canonical: "/time-card-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Time Card Calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  description:
    "Weekly Monday–Sunday time card calculator with break deductions, overtime split, and optional gross pay calculation.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function TimeCardCalculatorPage() {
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
        <span aria-current="page">Time Card Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Time Card Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="time-card-calculator.html"
        mobileRailAtContentBreak>
        <TimeCardCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Weekly hours, breaks &amp; overtime</h2>
            <p>
              Each daily shift converts clock-in and clock-out times into minutes, subtracts unpaid
              meal or rest breaks, and sums the Monday–Sunday total. Regular and overtime hours are
              split using your weekly threshold (40 hours by default under US FLSA rules).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Daily Net Worked Minutes</h3>
                  <p>
                    Supports both 12-hour AM/PM (<code>8:30 AM</code>) and 24-hour (<code>17:00</code>)
                    formats, plus overnight shifts that cross midnight.
                  </p>
                  <code>Daily Hours = (Out − In − Break) ÷ 60</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Overtime Split (29 U.S.C. § 207)</h3>
                  <p>
                    Hours up to the weekly threshold (default 40) are counted as regular hours; any
                    hours above the threshold are multiplied by the overtime rate (default 1.5×).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>5 × (8:30 AM–5:00 PM, 0:30 break) + Sat 5.5 hr</h2>
              <div className="example-equation">
                <span>40.00 reg</span>
                <span>+ 5.50 OT</span>
                <strong>= 45.50 hrs ($1,206.25 @ $25/hr)</strong>
              </div>
              <p>
                At $25.00/hr and 1.5× overtime, 40 regular hours earn $1,000.00 and 5.5 overtime
                hours earn $206.25, totaling $1,206.25 gross pay.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Leave both From and To blank to record a day off.</li>
                <li>Gross pay excludes taxes, benefits, and state-specific daily OT rules.</li>
                <li>Break accepts H:MM (0:30) or whole minutes (30).</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="time-card-calculator.html" />

        <section className="seo-guide" aria-labelledby="timecard-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TIMESHEET &amp; OVERTIME GUIDE</p>
            <h2 id="timecard-guide-heading">Managing weekly time cards, breaks, and FLSA overtime</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Federal weekly overtime vs. state daily rules</h3>
            <p>
              Under the federal Fair Labor Standards Act (FLSA), non-exempt employees earn at least
              1.5× their regular hourly rate for hours worked beyond 40 in a workweek. Some states
              (such as California) also require daily overtime after 8 hours in a workday; you can
              inspect each day&apos;s decimal hours in the Daily Breakdown table above.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related time &amp; wage calculators</h3>
            <p>
              For a single shift calculation, use our{" "}
              <Link href="/hours-calculator.html">Hours Calculator</Link>. To add or subtract
              durations, try the <Link href="/time-calculator.html">Time Calculator</Link> or{" "}
              <Link href="/time-duration-calculator.html">Time Duration Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What time formats can I type into From and To?</summary>
                <p>
                  You can enter 12-hour times like <code>8:30 AM</code> or <code>5:00PM</code>, or
                  24-hour times like <code>08:30</code> and <code>17:00</code>.
                </p>
              </details>
              <details>
                <summary>How do I record a day off?</summary>
                <p>
                  Leave both the From and To fields empty for that day. It will automatically count
                  as 0.00 hours.
                </p>
              </details>
              <details>
                <summary>Can I change the 40-hour overtime threshold?</summary>
                <p>
                  Yes. Open &ldquo;Optional pay rate &amp; overtime settings&rdquo; to adjust the
                  weekly threshold, overtime multiplier, or hourly wage.
                </p>
              </details>
              <details>
                <summary>Does it support overnight shifts?</summary>
                <p>
                  Yes. If a day&apos;s end time is earlier than its start time (for example, 10:00 PM
                  to 6:00 AM), the calculator wraps across midnight automatically.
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
          <span aria-hidden="true">◎</span> Your timesheet entries stay in your browser and are
          never transmitted to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
