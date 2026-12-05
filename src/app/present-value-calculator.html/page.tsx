import type { Metadata } from "next";
import Link from "next/link";
import { PresentValueCalculator } from "@/components/present-value-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Present Value Calculator" },
  description:
    "Calculate the present value (PV) of a future lump sum or a series of periodic deposits (ordinary annuity or annuity due) with a period-by-period discounting schedule.",
  alternates: { canonical: "/present-value-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Present Value Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Time value of money calculator for discounting a future lump sum or periodic cash flows to today's present value.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PresentValueCalculatorPage() {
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
        <span aria-current="page">Present Value Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Present Value Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="present-value-calculator.html"
        mobileRailAtContentBreak>
        <PresentValueCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How present value (PV) discounts future cash flows</h2>
            <p>
              Present value answers a foundational finance question: what is a future dollar amount
              or stream of payments worth today given a required discount rate? Because money
              available today can be invested to earn a return, future dollars are worth less than
              the same nominal amount today.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Present Value of a Future Lump Sum</h3>
                  <p>
                    Divides a single future amount <code>FV</code> by the compounding factor over{" "}
                    <code>N</code> periods at rate <code>r = I/Y ÷ 100</code>:{" "}
                    <code>PV = FV ÷ (1 + r)^N</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Present Value of Periodic Deposits</h3>
                  <p>
                    For end-of-period payments: <code>PV = PMT × [(1 − (1 + r)^−N) ÷ r]</code>. For
                    beginning-of-period payments (annuity due), multiply by <code>(1 + r)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Zero-Rate Boundary</h3>
                  <p>
                    When the discount rate is <code>0%</code>, no discounting occurs: the present
                    value equals <code>FV</code> (lump sum) or <code>PMT × N</code> (periodic
                    deposits).
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>FV = $1,000 · N = 10 · Discount Rate = 6%</h2>
              <div className="example-equation">
                <span>$1,000 ÷ (1 + 0.06)^10</span>
                <span>Discount factor = 0.558395</span>
                <strong>PV = $558.39</strong>
              </div>
              <p>
                Receiving $1,000 ten periods from now at a 6% discount rate is equivalent to having
                $558.39 today—the remaining $441.61 represents the time-value discount.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes a constant discount rate across all periods.</li>
                <li>Match the rate unit to the period unit (e.g., monthly rate for monthly periods).</li>
                <li>Does not model taxes, transaction fees, or variable cash flows.</li>
                <li>Calculations run 100% locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="present-value-calculator.html" />

        <section className="seo-guide" aria-labelledby="pv-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">TIME VALUE OF MONEY GUIDE</p>
            <h2 id="pv-guide-heading">Choosing a discount rate and comparing cash-flow tools</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Selecting the right discount rate (I/Y)</h3>
            <p>
              Your discount rate reflects opportunity cost, risk, or inflation. For risk-free cash
              flows, investors often use Treasury yields; for business projects, they use a
              weighted average cost of capital (WACC) or target hurdle rate; for purchasing-power
              checks, they use expected inflation.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related valuation and return calculators</h3>
            <p>
              To project forward from today&apos;s balance, use our{" "}
              <Link href="/future-value-calculator.html">Future Value Calculator</Link>. For uneven
              project cash flows, evaluate returns with the{" "}
              <Link href="/irr-calculator.html">IRR Calculator</Link>,{" "}
              <Link href="/payback-period-calculator.html">Payback Period Calculator</Link>, or{" "}
              <Link href="/bond-calculator.html">Bond Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is a higher discount rate resulting in a lower present value?</summary>
                <p>
                  A higher discount rate means money invested today could earn more over time, so a
                  smaller lump sum today is needed to grow into the same future amount.
                </p>
              </details>
              <details>
                <summary>How is present value related to Net Present Value (NPV)?</summary>
                <p>
                  Net Present Value equals the present value of all future cash inflows minus the
                  initial investment cost today. A positive NPV indicates returns exceed the
                  discount rate.
                </p>
              </details>
              <details>
                <summary>When should I choose beginning vs. end of period?</summary>
                <p>
                  Choose beginning of period (annuity due) for leases, rent, or tuition paid upfront
                  each period. Choose end of period (ordinary annuity) for most loans, bonds, and
                  paycheck-end savings.
                </p>
              </details>
              <details>
                <summary>Can I use this for monthly cash flows?</summary>
                <p>
                  Yes. Enter the total number of months in N and the monthly discount rate (annual
                  rate ÷ 12) in Discount Rate (I/Y).
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
