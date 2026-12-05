import type { Metadata } from "next";
import Link from "next/link";
import { IrrCalculator } from "@/components/irr-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Internal Rate of Return (IRR) Calculator" },
  description:
    "Calculate Internal Rate of Return (IRR), Net Present Value (NPV), and net profit for irregular annual cash flows or fixed recurring deposits and withdrawals.",
  alternates: { canonical: "/irr-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Internal Rate of Return (IRR) Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "IRR calculator solving for annualized Internal Rate of Return and Net Present Value across irregular cash-flow schedules or fixed recurring cash flows.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function IrrCalculatorPage() {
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
        <span aria-current="page">IRR Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Internal Rate of Return (IRR) Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="irr-calculator.html"
        mobileRailAtContentBreak>
        <IrrCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How Internal Rate of Return (IRR) is solved</h2>
            <p>
              The Internal Rate of Return is the annualized discount rate that makes the Net Present
              Value (NPV) of all project cash inflows and outflows equal to zero. It lets you
              compare investments with different timelines and cash-flow patterns on a single
              annualized percentage scale.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>The IRR Equation</h3>
                  <p>
                    Solves <code>NPV(r) = −I_0 + Σ CF_t ÷ (1 + r)^t = 0</code> using bracketed
                    root-finding so negative intermediate cash flows and fractional holding periods
                    are handled accurately.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Hurdle Rate &amp; NPV Rule</h3>
                  <p>
                    If IRR exceeds your required hurdle or discount rate, the project has a positive
                    NPV at that rate. If IRR is below your hurdle rate, NPV is negative.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fixed Recurring vs. Irregular Cash Flows</h3>
                  <p>
                    Use Irregular mode for annual project budgets, real estate, or startup cash
                    flows. Use Fixed Recurring mode for portfolios with steady monthly or quarterly
                    contributions or withdrawals.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$50,000 initial · Yr 1: −$10k · Yr 2: $30k · Yr 3: $50k</h2>
              <div className="example-equation">
                <span>Net profit = $20,000.00</span>
                <span>NPV @ 8% = $8,167.20</span>
                <strong>IRR = 14.07%</strong>
              </div>
              <p>
                Discounting −$10,000, +$30,000, and +$50,000 at 14.07% per year yields a present
                value of exactly $50,000, matching the initial outlay.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Requires at least one negative and one positive cash flow to define an IRR.</li>
                <li>Assumes intermediate cash inflows can be reinvested at the solved IRR.</li>
                <li>Multiple sign changes in cash flows can mathematically produce multiple IRRs.</li>
                <li>Calculations run 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="irr-calculator.html" />

        <section className="seo-guide" aria-labelledby="irr-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">INVESTMENT ANALYSIS GUIDE</p>
            <h2 id="irr-guide-heading">Using IRR alongside NPV, payback period, and ROI</h2>
          </div>

          <div className="seo-guide__section">
            <h3>IRR limitations to keep in mind</h3>
            <p>
              Because IRR is a percentage rate, it does not show the dollar scale of an investment:
              a small $1,000 project with a 40% IRR creates less total wealth than a $100,000 project
              with a 15% IRR. Always check <strong>NPV</strong> at your actual cost of capital
              before ranking mutually exclusive projects.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related return and valuation tools</h3>
            <p>
              Want to see how fast you recover your upfront cost? Try our{" "}
              <Link href="/payback-period-calculator.html">Payback Period Calculator</Link>. For
              dated account deposits and withdrawals, use the{" "}
              <Link href="/average-return-calculator.html">Average Return Calculator</Link>, or
              check simple percentage gain in the{" "}
              <Link href="/roi-calculator.html">ROI Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between IRR and ROI?</summary>
                <p>
                  ROI measures total percentage gain over the entire holding period without
                  accounting for how long it took. IRR is an annualized rate that accounts for both
                  the timing and size of every cash flow.
                </p>
              </details>
              <details>
                <summary>Why does IRR require both positive and negative cash flows?</summary>
                <p>
                  If all cash flows have the same sign, the Net Present Value never crosses zero for
                  any finite discount rate, so no mathematical IRR exists.
                </p>
              </details>
              <details>
                <summary>How does IRR relate to CAGR?</summary>
                <p>
                  When there are no intermediate deposits or withdrawals between the initial
                  investment and ending balance, IRR equals the Compound Annual Growth Rate (CAGR).
                </p>
              </details>
              <details>
                <summary>What is a good IRR?</summary>
                <p>
                  An investment is generally attractive when its IRR exceeds your hurdle rate or
                  cost of capital (for example, 8%–10% for diversified equities or 12%+ for higher-risk
                  private projects).
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
