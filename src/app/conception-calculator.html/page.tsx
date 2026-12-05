import type { Metadata } from "next";
import Link from "next/link";
import { ConceptionCalculator } from "@/components/conception-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Conception Calculator" },
  description:
    "Estimate your fertile window, most likely conception dates, and corresponding due dates across the next 6 menstrual cycles.",
  alternates: { canonical: "/conception-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Conception Calculator",
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  description:
    "Project fertile windows, peak conception days, and estimated due dates over 6 menstrual cycles.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function ConceptionCalculatorPage() {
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
        <span aria-current="page">Conception Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Conception Calculator</h1>
      <PageAdRailLayout categoryId="health" currentPath="conception-calculator.html"
        mobileRailAtContentBreak>
        <ConceptionCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Six-cycle fertile window &amp; conception projection</h2>
            <p>
              When trying to conceive, timing intercourse during the{" "}
              <strong>6-day fertile window</strong> ending on ovulation day maximizes the chance of
              fertilization.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Most Likely Conception Day</h3>
                  <p>
                    Counting from each cycle&apos;s start date, ovulation is estimated 14 days
                    before the next period:
                  </p>
                  <code>Ovulation = Cycle Start + (Cycle Length − 14) days</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Peak 3-Day &amp; 6-Day Windows</h3>
                  <p>
                    The 6-day fertile window spans 5 days before ovulation through ovulation day,
                    with peak probability in the final 3 days (<code>Ovulation − 2</code> to{" "}
                    <code>Ovulation</code>).
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Corresponding Due Date</h3>
                  <p>
                    If conception occurs on that cycle&apos;s ovulation day, adding 266 days
                    projects the estimated due date.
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
                <span>= Mar 15, 2026 (Ovulation)</span>
                <strong>Fertile Window: Mar 10 – Mar 15</strong>
              </div>
              <p>
                If conception occurs on Mar 15, 2026, the estimated due date is Dec 6, 2026. Cycle
                2 begins Mar 29, 2026 with ovulation around Apr 12, 2026.
              </p>
            </section>

            <section className="notes-card">
              <h2>Clinical scope &amp; limits</h2>
              <ul>
                <li>
                  <strong>Not for contraception:</strong> Natural cycle variation makes calendar
                  tracking unsuitable for preventing pregnancy.
                </li>
                <li>
                  Combine calendar estimates with LH ovulation tests or basal body temperature if
                  your cycles vary by more than a few days.
                </li>
                <li>All dates stay in your browser and are never transmitted or stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="health" currentPath="conception-calculator.html" />

        <section className="seo-guide" aria-labelledby="con-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FERTILITY PLANNING GUIDE</p>
            <h2 id="con-guide-heading">Planning around your fertile window</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How often to have intercourse during the fertile window</h3>
            <p>
              Clinical guidelines from the American Society for Reproductive Medicine (ASRM) note
              that intercourse every 1 to 2 days during the 6-day fertile window provides the
              highest probability of conception without requiring exact ovulation-hour timing.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related fertility &amp; pregnancy tools</h3>
            <p>
              Track your upcoming bleeding dates with the{" "}
              <Link href="/period-calculator.html">Period Calculator</Link>, check single-cycle
              details on the <Link href="/ovulation-calculator.html">Ovulation Calculator</Link>, or
              estimate past conception from a due date with the{" "}
              <Link href="/pregnancy-conception-calculator.html">
                Pregnancy Conception Calculator
              </Link>
              .
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Which days in the fertile window have the highest chance of conception?</summary>
                <p>
                  The 3 days ending on ovulation day (2 days before, 1 day before, and ovulation
                  day itself) carry the highest probability of conception.
                </p>
              </details>
              <details>
                <summary>What if my cycle length changes from month to month?</summary>
                <p>
                  Enter your average cycle length over the past 3–6 months, and consider pairing
                  calendar projections with urine LH ovulation strips for real-time confirmation.
                </p>
              </details>
              <details>
                <summary>How long should we try before consulting a fertility specialist?</summary>
                <p>
                  Guidelines generally recommend evaluation after 12 months of regular unprotected
                  intercourse if under age 35, or after 6 months if age 35 or older.
                </p>
              </details>
              <details>
                <summary>Can I use this conception calculator as birth control?</summary>
                <p>
                  No. Because ovulation can shift due to stress, illness, or hormonal changes,
                  calendar estimates should not be used to prevent pregnancy.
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
              <p>Explore ovulation, period, due date, and pregnancy calculators.</p>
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
