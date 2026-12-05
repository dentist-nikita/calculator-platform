import type { Metadata } from "next";
import Link from "next/link";
import { PeriodCalculator } from "@/components/period-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Period Calculator" },
  description:
    "Predict your next 6 menstrual periods, period end dates, ovulation days, and fertile windows from your last period start date and cycle length.",
  alternates: { canonical: "/period-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Period Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate upcoming menstrual period dates and ovulation windows over the next 6 cycles.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PeriodCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/fitness-and-health-calculator.html">Fitness &amp; Health Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Period Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Period Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="period-calculator.html"
        mobileRailAtContentBreak>
        <PeriodCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Menstrual cycle &amp; period date projections</h2>
            <p>
              A menstrual cycle is counted from the <strong>first day of one period</strong> to the
              first day of the next. Typical adult cycles range from 21 to 35 days, with bleeding
              lasting 2 to 7 days.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Next Period Start &amp; End</h3>
                  <p>
                    Each future cycle advances by your average cycle length, and the bleeding
                    window spans your entered duration:
                  </p>
                  <code>Period End = Period Start + (Duration − 1) days</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Ovulation &amp; Fertile Window</h3>
                  <p>
                    For each projected cycle, ovulation is estimated 14 days before the following
                    period, with a 6-day fertile window ending on ovulation day.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Last period Mar 1, 2026 · 5 days · 28-day cycle</h2>
              <div className="example-equation">
                <span>Next Start: Mar 1 + 28 days = Mar 29</span>
                <span>End Date: Mar 29 + (5 − 1) days = Apr 2</span>
                <strong>Next Period: Mar 29 – Apr 2, 2026</strong>
              </div>
              <p>
                Ovulation in that cycle is estimated for Apr 12, 2026, with a fertile window from
                Apr 7 to Apr 12, 2026.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; limits</h2>
              <ul>
                <li>
                  <strong>Informational planning only:</strong> Stress, travel, illness, and
                  hormonal shifts can move your period earlier or later.
                </li>
                <li>
                  Consult a clinician if cycles are consistently shorter than 21 days, longer than
                  35 days, or if bleeding lasts longer than 7–8 days.
                </li>
                <li>All dates stay in your browser and are never transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="period-calculator.html" />

        <section className="seo-guide" aria-labelledby="per-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CYCLE TRACKING GUIDE</p>
            <h2 id="per-guide-heading">Tracking your menstrual cycle accurately</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How to count Day 1 of your cycle</h3>
            <p>
              Day 1 is the first day of full menstrual flow (not light pre-period spotting).
              Counting from Day 1 of one period to Day 1 of the next gives your true cycle length.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related cycle &amp; pregnancy calculators</h3>
            <p>
              If you are actively trying to conceive, use our{" "}
              <Link href="/conception-calculator.html">Conception Calculator</Link> or{" "}
              <Link href="/ovulation-calculator.html">Ovulation Calculator</Link>. If a period is
              missed and a test is positive, switch to the{" "}
              <Link href="/due-date-calculator.html">Due Date Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Is a 28-day cycle required to be considered normal?</summary>
                <p>
                  No. According to ACOG, normal adult menstrual cycles range anywhere from 21 to 35
                  days, and slight month-to-month variation of a few days is common.
                </p>
              </details>
              <details>
                <summary>Why does my period sometimes arrive early or late?</summary>
                <p>
                  Sleep disruption, high stress, significant weight changes, intense exercise,
                  illness, and perimenopause can all shift ovulation and delay or advance a period.
                </p>
              </details>
              <details>
                <summary>Does hormonal birth control change how this calculator works?</summary>
                <p>
                  Yes. Combined oral contraceptives create a scheduled withdrawal bleed rather than
                  a natural ovulatory cycle, so ovulation estimates do not apply while on the pill.
                </p>
              </details>
              <details>
                <summary>Can I rely on this period calculator to prevent pregnancy?</summary>
                <p>
                  No. Calendar projections should not be used as contraception because natural
                  ovulation timing can vary unexpectedly.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related health &amp; fitness tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              ♥
            </span>
            <div>
              <strong>Fitness &amp; Health Calculators</strong>
              <p>Explore ovulation, conception, due date, and pregnancy calculators.</p>
            </div>
            <Link
              href="/fitness-and-health-calculator.html"
              aria-label="Browse fitness and health calculators"
            >
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your period dates are calculated locally in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
