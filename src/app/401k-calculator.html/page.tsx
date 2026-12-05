import type { Metadata } from "next";
import Link from "next/link";
import { Plan401kCalculator } from "@/components/401k-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "401K Calculator" },
  description:
    "Project your 401(k) retirement balance with salary growth, employer matching, 2025/2026 IRS elective deferral limits, inflation adjustment, and an annual growth schedule.",
  alternates: { canonical: "/401k-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "401K Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "401(k) retirement savings calculator modeling employee contributions, employer match formulas, 2025/2026 IRS contribution limits, salary growth, and inflation.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function Plan401kCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/financial-calculator.html">Financial Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">401K Calculator</span>
      </nav>

      <h1 className="calculator-page__title">401K Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="401k-calculator.html"
        mobileRailAtContentBreak>
        <Plan401kCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How 401(k) contributions, employer match, and compounding work</h2>
            <p>
              A 401(k) grows through three engines: your paycheck deferrals, your employer&apos;s
              matching contributions, and tax-deferred investment compounding. Modeling salary raises
              and IRS annual deferral caps keeps your long-term projection realistic.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Employee Deferrals &amp; IRS Limits</h3>
                  <p>
                    Each year&apos;s salary grows by your expected raise rate. Your deferral is{" "}
                    <code>Salary × Contribution %</code>, capped at the{" "}
                    <strong>2026 IRS limit of $24,500</strong> (<code>$32,500</code> at age 50+ with
                    the $8,000 catch-up; 2025 limit was $23,500 + $7,500) when enabled.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Employer Match Formula</h3>
                  <p>
                    Your employer matches{" "}
                    <code>min(Your Contribution, Salary × Match Cap %) × Match %</code>. For
                    example, a 50% match up to 6% of salary adds up to 3% of salary each year.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Monthly Compounding &amp; Today&apos;s Dollars</h3>
                  <p>
                    Contributions compound monthly at <code>r ÷ 12</code>. Purchasing power in
                    today&apos;s dollars divides the ending balance by{" "}
                    <code>(1 + inflation)^years</code>, and the 4% rule estimates sustainable monthly
                    withdrawals.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Age 30 to 65 · $75,000 salary · 10% + match</h2>
              <div className="example-equation">
                <span>$35k start + $7,500/yr + $2,250/yr match</span>
                <span>35 yr @ 6.5% return, 3% raise</span>
                <strong>≈ $1.97M nominal</strong>
              </div>
              <p>
                Starting with $35,000 at age 30 and contributing 10% of a $75,000 salary (with a 50%
                match up to 6% of pay) builds nearly $2.0M nominal—about $830,000+ in today&apos;s
                purchasing power at 2.5% inflation.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>2026 IRS elective deferral limit: $24,500 ($32,500 at age 50+); 2025: $23,500.</li>
                <li>Assumes constant annual return and steady monthly paycheck contributions.</li>
                <li>Traditional 401(k) withdrawals are taxed as ordinary income in retirement.</li>
                <li>Scenario estimate only; consult plan documents and a financial advisor.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="401k-calculator.html" />

        <section className="seo-guide" aria-labelledby="k401-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">401(K) PLANNING GUIDE</p>
            <h2 id="k401-guide-heading">Maximizing employer match and retirement purchasing power</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Never leave your employer match on the table</h3>
            <p>
              An employer match is an immediate, risk-free return on your contribution. Make sure
              your <strong>Your Contribution (%)</strong> is at least equal to your{" "}
              <strong>Employer Match Cap (% Salary)</strong> so you capture 100% of available
              matching dollars every paycheck.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Coordinating your 401(k) with IRAs and Social Security</h3>
            <p>
              After capturing your full 401(k) match, many savers compare tax-free growth in our{" "}
              <Link href="/roth-ira-calculator.html">Roth IRA Calculator</Link>, weigh pre-tax vs.
              Roth accounts in the <Link href="/ira-calculator.html">IRA Calculator</Link>, or build
              a full drawdown plan in the{" "}
              <Link href="/retirement-calculator.html">Retirement Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What are the 2025 and 2026 401(k) contribution limits?</summary>
                <p>
                  For 2025, the IRS employee elective deferral limit is <strong>$23,500</strong>{" "}
                  (plus a $7,500 catch-up at age 50+). For 2026, the limit rises to{" "}
                  <strong>$24,500</strong> (plus an $8,000 catch-up at age 50+, or $11,250 for
                  ages 60–63 under SECURE 2.0). Employer matches do not count toward your employee
                  elective deferral cap.
                </p>
              </details>
              <details>
                <summary>How does &ldquo;50% match up to 6% of salary&rdquo; work?</summary>
                <p>
                  If you earn $75,000 and contribute at least 6% ($4,500), your employer matches 50%
                  of that $4,500—adding $2,250 per year. Contributing 10% ($7,500) still yields the
                  same $2,250 match because matching stops at the 6% salary cap.
                </p>
              </details>
              <details>
                <summary>Why does the calculator show both nominal and today&apos;s dollars?</summary>
                <p>
                  Inflation erodes purchasing power over multi-decade horizons. Showing your
                  projected balance in <strong>today&apos;s dollars</strong> helps you compare your
                  future nest egg directly against today&apos;s living expenses.
                </p>
              </details>
              <details>
                <summary>What is the 4% rule payout estimate?</summary>
                <p>
                  The 4% rule is a common retirement guideline suggesting that withdrawing 4% of
                  your initial retirement balance in year one (adjusted for inflation thereafter) has
                  historically supported a 30-year retirement.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related financial tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              $
            </span>
            <div>
              <strong>Financial Calculators</strong>
              <p>Compare Roth IRA, Traditional IRA, Retirement, Social Security, and Savings tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your 401(k) inputs are calculated in this browser and are
          never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
