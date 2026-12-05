import type { Metadata } from "next";
import Link from "next/link";
import { OvulationCalculator } from "@/components/ovulation-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Ovulation Calculator" },
  description:
    "Estimate your ovulation day, 6-day fertile window, next expected period, and next 3 menstrual cycles from your last period date and average cycle length.",
  alternates: { canonical: "/ovulation-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Ovulation Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate ovulation day, 6-day fertile window, and next 3 cycle projections from LMP and cycle length.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function OvulationCalculatorPage() {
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
        <span aria-current="page">Ovulation Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Ovulation Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="ovulation-calculator.html"
        mobileRailAtContentBreak>
        <OvulationCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Calendar ovulation &amp; 6-day fertile window math</h2>
            <p>
              In a typical menstrual cycle, the luteal phase (time from ovulation to the start of the
              next period) averages <strong>14 days</strong>. Subtracting 14 days from your average
              cycle length estimates when ovulation occurs.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Estimated Ovulation Day</h3>
                  <p>
                    Counting from the first day of your last period (LMP):
                  </p>
                  <code>Ovulation Date = Cycle Start + (Cycle Length − 14) days</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>6-Day Fertile Window</h3>
                  <p>
                    Because sperm can survive in the reproductive tract for up to 5 days and an egg
                    lives about 12–24 hours after release, the fertile window spans 6 calendar days:
                  </p>
                  <code>Fertile Window = [Ovulation − 5 days, Ovulation Date]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Multi-Cycle Projections</h3>
                  <p>
                    Each subsequent cycle advances by your entered cycle length (21–35 days),
                    projecting the next 3 cycles and potential due dates (Ovulation + 266 days).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>LMP Mar 1, 2026 · 28-day cycle</h2>
              <div className="example-equation">
                <span>Mar 1 + (28 − 14) days</span>
                <span>= Mar 15, 2026 (Cycle Day 15)</span>
                <strong>6-Day Fertile Window: Mar 10 – Mar 15</strong>
              </div>
              <p>
                Next expected period begins Mar 29, 2026, with the following cycle&apos;s ovulation
                projected for Apr 12, 2026.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; limits</h2>
              <ul>
                <li>
                  <strong>Not for contraception or diagnosis:</strong> Calendar math assumes regular
                  cycles and a 14-day luteal phase, which can vary naturally.
                </li>
                <li>
                  Stress, illness, travel, and hormonal conditions can shift ovulation earlier or
                  later in any given cycle.
                </li>
                <li>
                  For higher precision, clinicians often combine calendar tracking with LH ovulation
                  test strips or basal body temperature.
                </li>
                <li>All dates stay in your browser and are never transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="ovulation-calculator.html" />

        <section className="seo-guide" aria-labelledby="ovu-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FERTILITY &amp; CYCLE GUIDE</p>
            <h2 id="ovu-guide-heading">Understanding your fertile window and cycle projections</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why the 6-day fertile window matters</h3>
            <p>
              Conception is most likely when intercourse occurs in the 2–3 days leading up to and
              including ovulation day. Because the egg is viable for roughly 24 hours after release
              while sperm can survive up to 5 days, the <strong>6-day fertile window</strong>{" "}
              captures the full biological window of opportunity in each cycle.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Next steps if you are planning a pregnancy</h3>
            <p>
              Once you have a positive test or estimated conception date, switch to our{" "}
              <Link href="/due-date-calculator.html">Due Date Calculator</Link> or{" "}
              <Link href="/pregnancy-calculator.html">Pregnancy Calculator</Link> to map your
              trimester milestones.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Does everyone ovulate on Cycle Day 14?</summary>
                <p>
                  No. Day 14 only applies to a textbook 28-day cycle with a 14-day luteal phase. In
                  a 24-day cycle, ovulation is closer to Day 10–11; in a 34-day cycle, around Day
                  20–21.
                </p>
              </details>
              <details>
                <summary>Can I use this ovulation calculator as birth control?</summary>
                <p>
                  No. Natural cycle variation makes calendar estimation unreliable for preventing
                  pregnancy. Consult a healthcare provider for evidence-based contraception options.
                </p>
              </details>
              <details>
                <summary>What if my cycles are shorter than 21 days or longer than 35 days?</summary>
                <p>
                  Cycles consistently outside 21–35 days may indicate irregular ovulation. A
                  gynecologist or primary care clinician can evaluate underlying causes.
                </p>
              </details>
              <details>
                <summary>When is the best time to take a home pregnancy test?</summary>
                <p>
                  Most home pregnancy tests are most accurate on or after the day of your expected
                  next period (approximately 14 days after estimated ovulation).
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
              <p>Explore due date, pregnancy timeline, weight gain, and BMI calculators.</p>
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
          <span aria-hidden="true">◎</span> Your cycle dates are calculated locally in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
