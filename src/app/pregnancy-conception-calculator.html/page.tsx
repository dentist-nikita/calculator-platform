import type { Metadata } from "next";
import Link from "next/link";
import { PregnancyConceptionCalculator } from "@/components/pregnancy-conception-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Pregnancy Conception Calculator" },
  description:
    "Estimate your pregnancy conception date and likely intercourse window from your due date, last menstrual period (LMP), or ultrasound dating.",
  alternates: { canonical: "/pregnancy-conception-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pregnancy Conception Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Estimate pregnancy conception date, fertile intercourse window, and equivalent LMP from due date, LMP, or ultrasound.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PregnancyConceptionCalculatorPage() {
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
        <span aria-current="page">Pregnancy Conception Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Pregnancy Conception Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="pregnancy-conception-calculator.html"
        mobileRailAtContentBreak>
        <PregnancyConceptionCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Reverse gestational dating from due date, LMP, or ultrasound</h2>
            <p>
              Standard obstetric dating defines full-term gestation as <strong>280 days (40 weeks)</strong>{" "}
              from the first day of a 28-day last menstrual period (LMP), or{" "}
              <strong>266 days (38 weeks)</strong> from ovulation and fertilization.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>From Estimated Due Date</h3>
                  <p>
                    Subtracting 266 days from your due date estimates when ovulation and
                    fertilization occurred:
                  </p>
                  <code>Conception Date = Due Date − 266 days</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>From Last Menstrual Period (LMP)</h3>
                  <p>
                    Because the luteal phase averages 14 days, ovulation occurs roughly{" "}
                    <code>Cycle Length − 14</code> days after your period starts:
                  </p>
                  <code>Conception Date = LMP + (Cycle Length − 14) days</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>From Ultrasound Dating</h3>
                  <p>
                    Subtracting gestational age (in days) from the ultrasound date gives the
                    28-day equivalent LMP, then adds 14 days to estimate conception.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Due Date Dec 6, 2026</h2>
              <div className="example-equation">
                <span>Dec 6, 2026 − 266 days</span>
                <span>= Mar 15, 2026</span>
                <strong>Likely Intercourse Window: Mar 10 – Mar 16</strong>
              </div>
              <p>
                Because sperm can survive up to 5 days and an egg remains viable for ~24 hours,
                intercourse between Mar 10 and Mar 16 could lead to fertilization on Mar 15.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; limits</h2>
              <ul>
                <li>
                  <strong>Not a medical diagnosis:</strong> Conception dates are statistical
                  estimates, not proof of paternity or exact fertilization timing.
                </li>
                <li>
                  First-trimester ultrasound (crown–rump length) is typically more accurate than
                  LMP if cycles are irregular.
                </li>
                <li>All dates stay in your browser and are never transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="pregnancy-conception-calculator.html" />

        <section className="seo-guide" aria-labelledby="pcc-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PREGNANCY DATING GUIDE</p>
            <h2 id="pcc-guide-heading">Conception date vs. intercourse date</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why conception and intercourse can differ by several days</h3>
            <p>
              Fertilization happens when sperm meets the released egg around ovulation. However,
              sperm can survive inside the reproductive tract for up to 5 days prior to ovulation.
              That is why the likely intercourse window extends 5 days before your estimated
              conception date.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related pregnancy &amp; fertility calculators</h3>
            <p>
              To map your full trimester calendar, use our{" "}
              <Link href="/due-date-calculator.html">Due Date Calculator</Link> or{" "}
              <Link href="/pregnancy-calculator.html">Pregnancy Calculator</Link>. If you are
              planning ahead, try the{" "}
              <Link href="/conception-calculator.html">Conception Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How accurate is a due-date-based conception estimate?</summary>
                <p>
                  It is typically accurate within a few days when the due date comes from a
                  first-trimester ultrasound, since early fetal growth is very consistent.
                </p>
              </details>
              <details>
                <summary>Why is gestational age 2 weeks longer than fetal age?</summary>
                <p>
                  Obstetricians count pregnancy from the first day of your last period (LMP), which
                  is roughly 2 weeks before ovulation and fertilization actually occur.
                </p>
              </details>
              <details>
                <summary>Which dating method should I choose if my cycles are irregular?</summary>
                <p>
                  Choose the Ultrasound method if you have a first-trimester scan, as irregular
                  cycles make LMP-based ovulation estimates less reliable.
                </p>
              </details>
              <details>
                <summary>Can this calculator determine exact conception for legal or paternity purposes?</summary>
                <p>
                  No. Natural sperm survival of up to 5 days creates overlapping windows. Only
                  clinical testing can establish paternity.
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
              <p>Explore due date, ovulation, period, and pregnancy weight gain tools.</p>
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
