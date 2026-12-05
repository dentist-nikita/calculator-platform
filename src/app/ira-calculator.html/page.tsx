import type { Metadata } from "next";
import Link from "next/link";
import { IraCalculator } from "@/components/ira-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "IRA Calculator" },
  description:
    "Compare a Traditional IRA (tax-deferred) against a Roth IRA (tax-free) on an equal after-tax basis using your current and expected retirement tax rates.",
  alternates: { canonical: "/ira-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "IRA Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Traditional IRA vs. Roth IRA calculator comparing pre-tax accumulation, after-tax retirement value, and marginal tax rate break-even.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function IraCalculatorPage() {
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
        <span aria-current="page">IRA Calculator</span>
      </nav>

      <h1 className="calculator-page__title">IRA Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="ira-calculator.html"
        mobileRailAtContentBreak>
        <IraCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Traditional IRA vs. Roth IRA: comparing after-tax outcomes</h2>
            <p>
              The core decision between a <strong>Traditional IRA</strong> and a{" "}
              <strong>Roth IRA</strong> comes down to whether your marginal tax rate is higher
              today or in retirement. To compare both accounts fairly on the same pre-tax budget,
              both starting balances and annual contributions are normalized for upfront taxes.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Traditional IRA (Tax-Deferred)</h3>
                  <p>
                    You contribute full pre-tax dollars and compound at rate <code>r</code>. At
                    retirement, withdrawals are taxed at your expected retirement rate:{" "}
                    <code>After-Tax = Pre-Tax Balance × (1 − t_retire)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Roth IRA (Tax-Free)</h3>
                  <p>
                    Using the same pre-tax budget, your Roth starts with{" "}
                    <code>Balance × (1 − t_now)</code> and adds{" "}
                    <code>Contribution × (1 − t_now)</code> each year, growing 100% tax-free.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>The Tax-Rate Rule of Thumb</h3>
                  <p>
                    If <code>t_retire &lt; t_now</code>, Traditional IRA leads after tax. If{" "}
                    <code>t_retire &gt; t_now</code>, Roth IRA leads. If both rates are identical,
                    both accounts produce the exact same after-tax value.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>22% current tax vs. 15% retirement tax</h2>
              <div className="example-equation">
                <span>$30k start · $7,500/yr · 35 yr @ 6.5%</span>
                <span>Trad after-tax $1,007,184 vs Roth $924,239</span>
                <strong>= +$82,945 Traditional lead</strong>
              </div>
              <p>
                Because the retirement tax rate (15%) is lower than the current marginal rate (22%),
                deferring taxes in a Traditional IRA leaves $82,944.58 more after-tax wealth at age
                65.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>2025 IRS IRA limit: $7,000 ($8,000 at 50+); 2026 limit: $7,500 ($8,600 at 50+).</li>
                <li>Assumes Traditional IRA contributions are tax-deductible (IRS Pub. 590-A).</li>
                <li>Traditional IRAs are subject to Required Minimum Distributions (RMDs).</li>
                <li>Scenario estimate only; consult a tax professional for filing-specific rules.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="ira-calculator.html" />

        <section className="seo-guide" aria-labelledby="ira-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">IRA COMPARISON GUIDE</p>
            <h2 id="ira-guide-heading">Choosing between tax deferral now and tax-free income later</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When Traditional vs. Roth makes the biggest difference</h3>
            <p>
              Early in your career—when your marginal tax bracket is relatively low—a Roth IRA locks
              in low tax rates and delivers decades of tax-free compounding. During peak earning
              years, a deductible Traditional IRA (or Traditional 401(k)) can reduce taxable income
              today when your bracket is highest.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Explore related retirement planning tools</h3>
            <p>
              Model Roth-only growth vs. a taxable brokerage account in our{" "}
              <Link href="/roth-ira-calculator.html">Roth IRA Calculator</Link>, check employer
              matching in the <Link href="/401k-calculator.html">401K Calculator</Link>, or estimate
              your full retirement longevity in the{" "}
              <Link href="/retirement-calculator.html">Retirement Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why are Traditional and Roth equal when tax rates match?</summary>
                <p>
                  Because multiplication is commutative: paying a 22% tax upfront on contributions
                  leaves <code>0.78 × Growth</code>, while deferring and paying 22% at withdrawal
                  also leaves <code>Growth × 0.78</code>.
                </p>
              </details>
              <details>
                <summary>Can I contribute to both a Traditional and a Roth IRA?</summary>
                <p>
                  Yes, you can split contributions between both types in the same tax year, as long
                  as your combined total does not exceed the annual IRS IRA limit ($7,000 in 2025;
                  $7,500 in 2026 under age 50).
                </p>
              </details>
              <details>
                <summary>What if I earn too much to deduct a Traditional IRA?</summary>
                <p>
                  If you or your spouse are covered by a workplace retirement plan and your MAGI
                  exceeds IRS deduction phase-out limits, a Roth IRA (or backdoor Roth strategy) is
                  typically more tax-efficient than a non-deductible Traditional IRA.
                </p>
              </details>
              <details>
                <summary>How do Required Minimum Distributions (RMDs) affect Traditional IRAs?</summary>
                <p>
                  Traditional IRAs require annual RMDs starting at age 73 (rising to 75 in 2033
                  under SECURE 2.0), which can push taxable income higher in later retirement. Roth
                  IRAs have no lifetime RMDs for original owners.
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
              <p>Explore Roth IRA, 401(k), Retirement, Social Security, and Savings tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your IRA inputs are calculated in this browser and are
          never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
