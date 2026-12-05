import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { RetirementCalculator } from "@/components/retirement-calculator";

export const metadata: Metadata = {
  title: { absolute: "Retirement Calculator" },
  description:
    "Project your retirement savings accumulation and post-retirement portfolio longevity with inflation-adjusted purchasing power and year-by-year withdrawal schedules.",
  alternates: { canonical: "/retirement-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Retirement Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Retirement planning calculator modeling pre-retirement savings accumulation, post-retirement inflation-adjusted withdrawals, and portfolio depletion age.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RetirementCalculatorPage() {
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
        <span aria-current="page">Retirement Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Retirement Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="retirement-calculator.html"
        mobileRailAtContentBreak>
        <RetirementCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Modeling accumulation and retirement longevity</h2>
            <p>
              Retirement planning has two distinct phases: building your nest egg before you stop
              working, and drawing inflation-adjusted income throughout retirement without running
              out of money. This calculator models both phases side-by-side in nominal and
              today&apos;s dollars.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Pre-Retirement Accumulation</h3>
                  <p>
                    From your current age to retirement age, savings compound monthly at{" "}
                    <code>r_pre ÷ 12</code> with your monthly contributions. Today&apos;s-dollar
                    value divides the retirement balance by <code>(1 + inflation)^years</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Inflation-Adjusted Withdrawals</h3>
                  <p>
                    Net monthly portfolio need equals{" "}
                    <code>max(0, Desired Income − Other Income)</code> in today&apos;s dollars,
                    stepping up each year by inflation while remaining savings earn{" "}
                    <code>r_post</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Longevity &amp; Depletion Check</h3>
                  <p>
                    If your portfolio remains positive through your life expectancy, the schedule
                    shows your projected legacy balance; otherwise, it highlights the estimated
                    depletion age.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Age 35 → 67 · $50k start · $800/mo</h2>
              <div className="example-equation">
                <span>7% pre / 5% post / 2.5% inflation</span>
                <span>$4,500/mo need − $1,800/mo Social Security</span>
                <strong>Lasts past age 88</strong>
              </div>
              <p>
                Saving $800/mo from age 35 to 67 at 7% builds over $1.59M nominal (about $724k in
                today&apos;s dollars), which sustains $2,700/mo in inflation-adjusted portfolio
                withdrawals through age 88.
              </p>
            </section>

            <section className="notes-card">
              <h2>Scenario disclaimer &amp; limits</h2>
              <ul>
                <li>Deterministic scenario estimate—not personalized financial or tax advice.</li>
                <li>Assumes constant returns; real markets fluctuate (sequence-of-returns risk).</li>
                <li>Pre-tax account withdrawals (401(k)/Traditional IRA) will owe income tax.</li>
                <li>All calculations run locally in your browser; no personal data is stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="retirement-calculator.html" />

        <section className="seo-guide" aria-labelledby="ret-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RETIREMENT PLANNING GUIDE</p>
            <h2 id="ret-guide-heading">Stress-testing your retirement income plan</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why nominal vs. today&apos;s dollars both matter</h3>
            <p>
              A $1.5 million portfolio 30 years from now sounds large, but at 2.5% annual inflation
              its purchasing power is roughly equivalent to $715,000 today. Reviewing{" "}
              <strong>Today&apos;s Dollars</strong> alongside nominal projections keeps your
              lifestyle target grounded in current prices.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Refine your numbers with specialized retirement tools</h3>
            <p>
              Estimate your Social Security benefit by claiming age in our{" "}
              <Link href="/social-security-calculator.html">Social Security Calculator</Link>, model
              employer 401(k) matching in the{" "}
              <Link href="/401k-calculator.html">401K Calculator</Link>, or compare tax-free vs.
              tax-deferred accounts in the <Link href="/ira-calculator.html">IRA Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How much monthly income will I need in retirement?</summary>
                <p>
                  Many planners start with 70%–85% of pre-retirement gross income as a baseline,
                  since payroll taxes, retirement savings, and mortgage payments often decline—while
                  healthcare and travel expenses may rise.
                </p>
              </details>
              <details>
                <summary>Why use a lower return rate after retirement?</summary>
                <p>
                  Retirees typically shift toward a more conservative mix of bonds and cash to reduce
                  volatility and sequence-of-returns risk, resulting in a lower expected return than
                  during peak accumulation years.
                </p>
              </details>
              <details>
                <summary>How should I include Social Security in this calculator?</summary>
                <p>
                  Enter your expected monthly Social Security benefit (in today&apos;s dollars) in{" "}
                  <strong>Other Monthly Income</strong>. The calculator automatically subtracts it
                  from your desired spending so your portfolio only funds the gap.
                </p>
              </details>
              <details>
                <summary>What if my portfolio depletes before life expectancy?</summary>
                <p>
                  You can close a projected shortfall by increasing monthly savings, working 1–3
                  years longer, delaying Social Security to boost guaranteed income, or trimming
                  target retirement spending.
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
              <p>Browse 401(k), Roth IRA, IRA, Social Security, and Investment calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your retirement inputs are calculated in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
