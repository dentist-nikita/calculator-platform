import type { Metadata } from "next";
import Link from "next/link";
import { DueDateCalculator } from "@/components/due-date-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Due Date Calculator" },
  description:
    "Estimate your baby's due date (EDD) and current gestational age from your last menstrual period, conception date, ultrasound scan, or IVF embryo transfer date.",
  alternates: { canonical: "/due-date-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Due Date Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate your pregnancy due date (EDD) and gestational age from LMP, conception date, ultrasound, or IVF transfer.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DueDateCalculatorPage() {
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
        <span aria-current="page">Due Date Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Due Date Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="due-date-calculator.html"
        mobileRailAtContentBreak>
        <DueDateCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Estimating your due date (EDD)</h2>
            <p>
              The standard human pregnancy lasts <strong>280 days (40 weeks)</strong> from the first
              day of a 28-day last menstrual period, or <strong>266 days (38 weeks)</strong> from
              conception.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Naegele&apos;s Rule &amp; Cycle Adjustment</h3>
                  <p>
                    Adding 280 days to your LMP gives the classic due date estimate, adjusted by{" "}
                    <em>Cycle Length − 28</em> days for shorter or longer cycles:
                  </p>
                  <code>EDD = LMP + 280 days + (Cycle Length − 28)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Conception &amp; IVF Transfer</h3>
                  <p>
                    When conception or embryo transfer dates are known, the calculator adds 266 days
                    minus the embryo age at transfer (3 or 5 days):
                  </p>
                  <code>EDD = Conception + 266d · IVF EDD = Transfer + (266 − Embryo Age)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Ultrasound Dating</h3>
                  <p>
                    Uses the gestational age measured on your scan date to project the remaining days
                    to 40 weeks 0 days:
                  </p>
                  <code>EDD = Scan Date + (280 − Scan Gestational Days)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>IVF Day 5 Transfer · Jan 20, 2026</h2>
              <div className="example-equation">
                <span>Jan 20, 2026 + (266 − 5) days</span>
                <span>= Jan 20, 2026 + 261 days</span>
                <strong>Estimated Due Date: Oct 8, 2026</strong>
              </div>
              <p>
                Early term (37w 0d) begins Sep 17, 2026 and full term (39w 0d) begins Oct 1, 2026.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; limits</h2>
              <ul>
                <li>
                  <strong>Informational estimate only:</strong> Always confirm your official due
                  date with your obstetrician or midwife.
                </li>
                <li>
                  Early first-trimester ultrasound measurements supersede LMP dates when the two
                  differ significantly per ACOG guidelines.
                </li>
                <li>
                  Due dates represent 40w 0d; spontaneous labor commonly occurs between 37 and 42
                  weeks.
                </li>
                <li>All calculations run locally in your browser with zero data transmission.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="due-date-calculator.html" />

        <section className="seo-guide" aria-labelledby="dd-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DUE DATE GUIDE</p>
            <h2 id="dd-guide-heading">Comparing due date methods and term milestones</h2>
          </div>

          <div className="seo-guide__section">
            <h3>What early term, full term, and late term mean</h3>
            <p>
              The American College of Obstetricians and Gynecologists (ACOG) classifies term
              deliveries into specific bands rather than a single day: <strong>Early Term</strong>{" "}
              (37w 0d – 38w 6d), <strong>Full Term</strong> (39w 0d – 40w 6d),{" "}
              <strong>Late Term</strong> (41w 0d – 41w 6d), and <strong>Post-Term</strong> (42w 0d
              and beyond). Viewing your 37-week and 39-week dates alongside your 40-week EDD helps
              set realistic expectations for delivery.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Explore full milestone timelines and weight targets</h3>
            <p>
              See your full 8-milestone schedule on our{" "}
              <Link href="/pregnancy-calculator.html">Pregnancy Calculator</Link> or check IOM
              weight-gain targets with the{" "}
              <Link href="/pregnancy-weight-gain-calculator.html">
                Pregnancy Weight Gain Calculator
              </Link>
              .
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why might my doctor change my due date after an ultrasound?</summary>
                <p>
                  Early ultrasounds measure fetal crown-rump length directly, which is unaffected by
                  cycle irregularity or late ovulation. If the ultrasound differs from LMP dating
                  beyond ACOG thresholds, clinicians update the official EDD.
                </p>
              </details>
              <details>
                <summary>How is a Day 5 IVF transfer due date calculated?</summary>
                <p>
                  A Day 5 blastocyst is already 5 days post-fertilization, so we add 261 days (266 −
                  5) to the transfer date to reach the 280-day gestational due date.
                </p>
              </details>
              <details>
                <summary>What if my menstrual cycles are longer than 28 days?</summary>
                <p>
                  Entering your actual average cycle length (e.g., 32 days) shifts your estimated
                  due date forward by 4 days to reflect later ovulation.
                </p>
              </details>
              <details>
                <summary>Is my personal date information saved anywhere?</summary>
                <p>
                  No. All date math runs 100% locally in your browser and is never uploaded or
                  logged.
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
              <p>Explore pregnancy, ovulation, weight gain, BMI, and nutrition calculators.</p>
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
          <span aria-hidden="true">◎</span> Your dates are calculated locally in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
