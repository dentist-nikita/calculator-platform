import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { PregnancyCalculator } from "@/components/pregnancy-calculator";

export const metadata: Metadata = {
  title: { absolute: "Pregnancy Calculator" },
  description:
    "Estimate your pregnancy timeline, gestational week and day, trimester, and key milestone dates from your due date, last period, conception, ultrasound, or IVF transfer.",
  alternates: { canonical: "/pregnancy-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pregnancy Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate pregnancy gestational age, trimester, estimated due date, and milestone schedule from multiple dating methods.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PregnancyCalculatorPage() {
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
        <span aria-current="page">Pregnancy Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Pregnancy Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="pregnancy-calculator.html"
        mobileRailAtContentBreak>
        <PregnancyCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Gestational dating methods &amp; ACOG milestones</h2>
            <p>
              Obstetric dating measures pregnancy in gestational weeks and days starting from
              gestational day 0 (equivalent to the first day of a standard 28-day last menstrual
              period), with a full-term reference point at <strong>280 days (40 weeks 0 days)</strong>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Last Menstrual Period (LMP) with Cycle Adjustment</h3>
                  <p>
                    Assumes a 14-day luteal phase. Any cycle length difference from 28 days shifts
                    both gestational day 0 and the estimated due date:
                  </p>
                  <code>EDD = LMP + 280 days + (Cycle Length − 28)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Conception Date &amp; IVF Transfer</h3>
                  <p>
                    Fertilization occurs approximately 266 days (38 weeks) before the due date. For
                    IVF transfers, embryo age (Day 3 or Day 5) is subtracted from 266 days:
                  </p>
                  <code>EDD = Transfer Date + (266 − Embryo Age in Days)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Ultrasound &amp; Due Date Modes</h3>
                  <p>
                    First-trimester ultrasound crown-rump length is widely used clinically to confirm
                    or establish dating. Given an ultrasound age in weeks and days:
                  </p>
                  <code>EDD = Ultrasound Date + (280 − Gestational Days at Scan)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>LMP Jan 1, 2026 · 28-day cycle</h2>
              <div className="example-equation">
                <span>Jan 1, 2026 + 280 days</span>
                <span>= Oct 8, 2026 (40w 0d)</span>
                <strong>May 21, 2026 = 20w 0d · 2nd Trimester</strong>
              </div>
              <p>
                With a 32-day cycle (+4 days), the estimated due date shifts to Oct 12, 2026 and
                gestational age on May 21, 2026 is 19w 3d.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; limits</h2>
              <ul>
                <li>
                  <strong>Not a medical diagnosis:</strong> Only a qualified obstetric clinician can
                  establish or revise your official estimated due date.
                </li>
                <li>
                  LMP dating assumes regular cycles and a 14-day luteal phase; irregular cycles may
                  require early ultrasound confirmation.
                </li>
                <li>
                  Only about 4% of spontaneous births occur on the exact due date; ACOG defines full
                  term as 39w 0d through 40w 6d.
                </li>
                <li>All dates are processed locally in your browser and never stored or shared.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="pregnancy-calculator.html" />

        <section className="seo-guide" aria-labelledby="pregnancy-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PREGNANCY DATING GUIDE</p>
            <h2 id="pregnancy-guide-heading">
              Understanding gestational age, trimesters, and prenatal milestones
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why gestational age starts two weeks before conception</h3>
            <p>
              In standard obstetric practice, <strong>gestational age</strong> is counted from the
              first day of the last menstrual period rather than fertilization. Because ovulation
              typically occurs around day 14 of a 28-day cycle, a pregnancy is already considered
              about 2 weeks along at the time of conception. When you use{" "}
              <strong>Conception Date</strong> or <strong>IVF Transfer</strong> mode, this
              calculator automatically aligns your timeline to standard 40-week obstetric
              gestational weeks so it matches prenatal clinic charts.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Planning next steps across trimesters</h3>
            <p>
              Pair your timeline with our{" "}
              <Link href="/due-date-calculator.html">Due Date Calculator</Link> for quick EDD
              comparisons, track healthy weight targets on the{" "}
              <Link href="/pregnancy-weight-gain-calculator.html">
                Pregnancy Weight Gain Calculator
              </Link>
              , or explore cycle timing with the{" "}
              <Link href="/ovulation-calculator.html">Ovulation Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Which pregnancy dating method is most accurate?</summary>
                <p>
                  Per ACOG guidance, a first-trimester ultrasound (especially before 14 weeks) is
                  generally the most accurate method for confirming gestational age, while IVF
                  transfer dates provide exact known embryo age.
                </p>
              </details>
              <details>
                <summary>How are the three trimesters divided?</summary>
                <p>
                  The first trimester spans weeks 0–13 (up to 13w 6d), the second trimester spans
                  weeks 14–27 (14w 0d–27w 6d), and the third trimester runs from week 28 (28w 0d)
                  through delivery.
                </p>
              </details>
              <details>
                <summary>How does cycle length affect my due date?</summary>
                <p>
                  Longer cycles delay ovulation, pushing the estimated due date later by{" "}
                  <code>Cycle Length − 28</code> days. Shorter cycles shift the due date earlier.
                </p>
              </details>
              <details>
                <summary>Is a due date a guarantee of when my baby will arrive?</summary>
                <p>
                  No. Your due date is a 40-week clinical reference point. Most healthy spontaneous
                  deliveries occur anywhere between 37 and 42 weeks.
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
              <p>Explore due date, ovulation, pregnancy weight gain, BMI, and nutrition tools.</p>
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
          <span aria-hidden="true">◎</span> Your pregnancy dates are calculated locally in this
          browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
