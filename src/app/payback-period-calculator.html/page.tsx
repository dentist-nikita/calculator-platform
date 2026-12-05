import type { Metadata } from "next";
import Link from "next/link";
import { PaybackPeriodCalculator } from "@/components/payback-period-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Payback Period Calculator" },
  description:
    "Calculate simple payback period, discounted payback period, Net Present Value (NPV), and ROI for steady, growing, or irregular annual cash flows.",
  alternates: { canonical: "/payback-period-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Payback Period Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Capital budgeting calculator computing simple payback period, discounted payback period, NPV, and ROI for fixed or irregular cash-flow streams.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PaybackPeriodCalculatorPage() {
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
        <span aria-current="page">Payback Period Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Payback Period Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="payback-period-calculator.html"
        mobileRailAtContentBreak>
        <PaybackPeriodCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Simple vs. discounted payback period</h2>
            <p>
              The payback period measures how many years it takes for cumulative project cash
              inflows to recover the initial investment. Discounted payback improves on the simple
              metric by discounting each future cash flow back to present value first.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Simple Payback Period</h3>
                  <p>
                    Tracks cumulative nominal cash flow starting from <code>−Initial Investment</code>.
                    When cumulative cash flow turns non-negative in year <code>t</code>, exact
                    payback is <code>(t − 1) + (Unrecovered Balance ÷ Year t Cash Flow)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Discounted Payback Period</h3>
                  <p>
                    Each year&apos;s cash flow is discounted by <code>1 ÷ (1 + d)^t</code> before
                    accumulating. Because future dollars are worth less today, discounted payback is
                    always longer than simple payback when <code>d &gt; 0%</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Net Present Value (NPV) &amp; ROI</h3>
                  <p>
                    The final cumulative discounted cash flow equals the project&apos;s{" "}
                    <strong>NPV</strong> at your chosen discount rate, complementing payback with a
                    full-life profitability measure.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$100,000 investment · Irregular cash flows</h2>
              <div className="example-equation">
                <span>Yr 1–3 inflows: $5k + $25k + $35k = $65k</span>
                <span>Remaining $35k ÷ Yr 4 ($40k) = 0.875 yr</span>
                <strong>Simple Payback = 3.88 yr</strong>
              </div>
              <p>
                With $35,000 remaining after Year 3 and $40,000 arriving in Year 4, simple payback
                occurs at 3.875 years. At a 10% discount rate, discounted payback is 4.82 years.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Fractional-year payback assumes cash flows arrive evenly within the recovery year.</li>
                <li>Simple payback ignores cash flows after break-even and ignores time value of money.</li>
                <li>Always pair payback period with NPV or IRR for full-life project evaluation.</li>
                <li>Calculations run 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="payback-period-calculator.html" />

        <section className="seo-guide" aria-labelledby="pb-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CAPITAL BUDGETING GUIDE</p>
            <h2 id="pb-guide-heading">Evaluating project liquidity, risk, and profitability</h2>
          </div>

          <div className="seo-guide__section">
            <h3>When to prioritize payback period vs. NPV and IRR</h3>
            <p>
              Payback period is a liquidity and risk-screening metric: shorter paybacks mean capital
              is tied up for less time. However, a project with a slow payback can still have a much
              higher <strong>NPV</strong> or <strong>IRR</strong> if it generates strong cash flows
              in later years.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related capital budgeting calculators</h3>
            <p>
              Compute exact annualized project returns in our{" "}
              <Link href="/irr-calculator.html">IRR Calculator</Link>, discount individual cash
              flows in the{" "}
              <Link href="/present-value-calculator.html">Present Value Calculator</Link>, or
              measure total percentage gain in the{" "}
              <Link href="/roi-calculator.html">ROI Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a good payback period?</summary>
                <p>
                  It depends on industry and capital cost. Software or equipment upgrades often
                  target 1–3 years, whereas real estate, solar, or infrastructure investments may
                  accept 5–10+ years.
                </p>
              </details>
              <details>
                <summary>Why can a project have a simple payback but no discounted payback?</summary>
                <p>
                  If nominal cash flows barely exceed the initial investment, discounting them at a
                  high hurdle rate can leave cumulative discounted cash flow below zero—meaning the
                  project has a negative NPV.
                </p>
              </details>
              <details>
                <summary>Does payback period account for salvage value?</summary>
                <p>
                  Include any expected Year-N salvage or resale proceeds in your final year&apos;s
                  cash flow using the Irregular Annual Cash Flows mode.
                </p>
              </details>
              <details>
                <summary>What if a year has negative cash flow?</summary>
                <p>
                  In Irregular mode, you can enter negative values (such as a Year 2 expansion cost
                  or maintenance overhaul), and the cumulative schedule adjusts automatically.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
