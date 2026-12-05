import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { TimeZoneCalculator } from "@/components/time-zone-calculator";

export const metadata: Metadata = {
  title: { absolute: "Time Zone Calculator" },
  description:
    "Convert date and time between major IANA time zones with automatic Daylight Saving Time (DST) detection, UTC offsets, and a 12-city world clock table.",
  alternates: { canonical: "/time-zone-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Time Zone Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Convert local dates and times across global IANA time zones with UTC offset comparison, DST status detection, and a multi-city world clock table.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function TimeZoneCalculatorPage() {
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
        <span aria-current="page">Time Zone Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Time Zone Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="time-zone-calculator.html"
        mobileRailAtContentBreak>
        <TimeZoneCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>IANA time zone &amp; Daylight Saving Time conversion</h2>
            <p>
              Instead of relying on static fixed hour offsets that break twice a year, this
              converter resolves every date and time against the{" "}
              <strong>IANA Time Zone Database (tzdata)</strong> built into your browser&apos;s{" "}
              <code>Intl.DateTimeFormat</code> engine.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Wall-Clock to UTC Instant</h3>
                  <p>
                    Your entered date and local time in the source zone are resolved to an exact
                    Coordinated Universal Time (UTC) timestamp using two-pass fixed-point iteration,
                    accounting for regional DST rules on that specific date.
                  </p>
                  <code>UTC Instant = Source Wall Clock − Source UTC Offset(date)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Target Zone &amp; Day Shift</h3>
                  <p>
                    The UTC timestamp is formatted in your target IANA zone and across 12 major
                    world cities simultaneously, showing whether the converted time crosses midnight
                    into the next or previous calendar day.
                  </p>
                  <code>Target Local = UTC Instant + Target UTC Offset(date)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>DST Status &amp; Transition Warnings</h3>
                  <p>
                    By comparing the zone&apos;s offset on your chosen date against its standard
                    winter baseline, the tool identifies whether DST is active—and alerts you if a
                    local time falls inside a spring-forward gap or fall-back overlap.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>New York (EDT) → London (BST)</h2>
              <div className="example-equation">
                <span>2026-06-15 · 09:00 AM EDT (UTC−04:00)</span>
                <span>+ 5 hours offset difference</span>
                <strong>= 2:00 PM BST (UTC+01:00)</strong>
              </div>
              <p>
                In mid-June, both New York and London observe Daylight Saving Time. Adding 5 hours
                to 9:00 AM EDT gives 2:00 PM BST on the same calendar day.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>
                  Uses your browser&apos;s IANA <code>tzdata</code> rules for historical and
                  scheduled future DST transitions (1900–2100).
                </li>
                <li>
                  Some regions (such as Arizona/Phoenix, Japan, India, and Singapore) do not observe
                  DST and remain on Standard Time year-round.
                </li>
                <li>
                  During a fall-back transition, the repeated local hour defaults to the first
                  matching instant and displays a notice.
                </li>
                <li>All conversions run locally in your browser; nothing is sent to a server.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="time-zone-calculator.html" />

        <section className="seo-guide" aria-labelledby="tz-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TIME ZONE &amp; SCHEDULING GUIDE</p>
            <h2 id="tz-guide-heading">
              Managing UTC offsets, DST shifts, and international meeting times
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why IANA time zones beat fixed UTC offsets</h3>
            <p>
              A fixed label like &ldquo;UTC−5&rdquo; does not tell you whether a city shifts to
              UTC−4 during summer. Using named IANA zones such as{" "}
              <code>America/New_York</code> or <code>Europe/London</code> ensures the converter
              automatically applies the correct Daylight Saving rules for the exact date you pick.
              Planning multi-day travel or project deadlines? Pair this tool with our{" "}
              <Link href="/date-calculator.html">Date Calculator</Link> or{" "}
              <Link href="/age-calculator.html">Age Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Watch out for asynchronous DST transition weeks</h3>
            <p>
              The United States and Canada typically start DST on the second Sunday of March and
              end on the first Sunday of November, whereas the European Union and United Kingdom
              transition on the last Sundays of March and October. For a few weeks each spring and
              fall, New York and London are 4 hours apart instead of the usual 5 hours.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between GMT and UTC?</summary>
                <p>
                  UTC (Coordinated Universal Time) is the atomic time standard used worldwide for
                  clocks and computing, while GMT (Greenwich Mean Time) is a traditional solar time
                  zone at 0° longitude. In everyday scheduling, UTC+00:00 and GMT share the same
                  clock time, though London switches to BST (UTC+01:00) in summer.
                </p>
              </details>
              <details>
                <summary>Why do some time zones have 30-minute or 45-minute offsets?</summary>
                <p>
                  Countries like India (UTC+05:30), Iran (UTC+03:30), and Nepal (UTC+05:45) align
                  their national standard time closer to local solar noon rather than rounding to a
                  full-hour meridian.
                </p>
              </details>
              <details>
                <summary>What happens if I enter a time during a spring-forward gap?</summary>
                <p>
                  On the morning DST begins, clocks jump directly from 1:59 AM to 3:00 AM, so 2:30
                  AM does not exist locally. The calculator resolves the nearest valid instant and
                  displays a clear notice explaining the 1-hour skip.
                </p>
              </details>
              <details>
                <summary>Does this calculator work for Southern Hemisphere DST?</summary>
                <p>
                  Yes. Zones like <code>Australia/Sydney</code> and <code>Pacific/Auckland</code>{" "}
                  observe DST from roughly October to April. The converter checks both January and
                  July baselines to report DST status accurately in either hemisphere.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related date, time &amp; everyday tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--amber" aria-hidden="true">❖</span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore date, age, tip, concrete, and everyday utility calculators.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your date and time inputs are processed locally in this
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
