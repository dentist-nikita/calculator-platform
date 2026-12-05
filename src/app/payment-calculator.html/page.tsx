import type { Metadata } from "next";
import Link from "next/link";
import { PaymentCalculator } from "@/components/payment-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Payment Calculator" },
  description:
    "Calculate your monthly loan payment for a fixed term or solve for the exact payoff timeline at a fixed monthly payment, with a full amortization schedule.",
  alternates: { canonical: "/payment-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Payment Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Dual-mode US loan payment and payoff-time calculator with annual and monthly amortization schedules.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PaymentCalculatorPage() {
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
        <span aria-current="page">Payment Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Payment Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="payment-calculator.html"
        mobileRailAtContentBreak>
        <PaymentCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How fixed-term payments &amp; payoff timelines are calculated</h2>
            <p>
              Closed-end installment loans—such as mortgages, auto loans, and personal loans—use
              level monthly amortization. Depending on your goal, you can fix the loan term to
              find the required payment, or fix your monthly budget to find when the loan will be
              paid off.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Periodic Monthly Rate</h3>
                  <p>
                    Convert the annual interest rate <em>r</em> (% APR) to a monthly rate{" "}
                    <code>i = r ÷ (100 × 12)</code>. When <code>r = 0%</code>, every dollar paid
                    goes directly to principal.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Fixed Term Mode (Solve for Payment)</h3>
                  <p>
                    Given loan amount <em>L</em> and <em>N = years × 12</em> monthly payments:
                  </p>
                  <code>M = L × [i(1 + i)^N] ÷ [(1 + i)^N − 1]</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Fixed Payment Mode (Solve for Time)</h3>
                  <p>
                    When paying a chosen monthly amount <em>M</em> that exceeds first-month
                    interest (<code>M &gt; L × i</code>), the exact number of months is:
                  </p>
                  <code>N = ln(M ÷ (M − L × i)) ÷ ln(1 + i)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$200,000 loan · 15 yr · 6.0% APR</h2>
              <div className="example-equation">
                <span>180 monthly payments</span>
                <span>i = 0.50% / month</span>
                <strong>= $1,687.71 / mo</strong>
              </div>
              <p>
                Total payments equal $303,788.46, including $103,788.46 in total interest. Raising
                your monthly payment to $2,000.00 in Fixed Payment mode shortens payoff to 11 years
                and 7 months and cuts total interest to roughly $77,951.23.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports loan amounts up to $100,000,000, APRs from 0% to 100%, and terms up to 100 years (1,200 months).</li>
                <li>In Fixed Payment mode, your monthly payment must exceed first-month interest to avoid negative amortization.</li>
                <li>The final scheduled payment is adjusted automatically to clear the remaining balance.</li>
                <li>Calculations run locally in your browser; no financial inputs leave your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="payment-calculator.html" />

        <section className="seo-guide" aria-labelledby="payment-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">REPAYMENT GUIDE</p>
            <h2 id="payment-guide-heading">Choosing between a lower payment and a faster payoff</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Fixed Term vs. Fixed Monthly Payment</h3>
            <p>
              Use <strong>Fixed Term</strong> when comparing standard lender offers such as 15-year
              vs. 30-year mortgages or 48-month vs. 60-month auto loans. Switch to{" "}
              <strong>Fixed Monthly Payment</strong> when you already know how much room you have in
              your monthly budget and want to see how quickly a specific payment retires the debt.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why early payments are mostly interest</h3>
            <p>
              Each month&apos;s interest charge is calculated on the{" "}
              <em>remaining principal balance</em>. Early in the schedule, the balance is high, so
              interest consumes a larger share of your <strong>Monthly Payment ($)</strong>. As
              principal shrinks, more of each level payment reduces the balance—accelerating equity
              growth in the later years of the amortization schedule.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related loan and payoff tools</h3>
            <p>
              If your loan includes upfront origination fees or discount points, check your true
              borrowing cost in the <Link href="/apr-calculator.html">APR Calculator</Link>. For
              vehicle purchases with trade-ins and sales tax, use the{" "}
              <Link href="/auto-loan-calculator.html">Auto Loan Calculator</Link>, or explore extra
              principal payments and full schedules in the{" "}
              <Link href="/amortization-calculator.html">Amortization Calculator</Link> and{" "}
              <Link href="/loan-calculator.html">Loan Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why must my fixed monthly payment exceed first-month interest?</summary>
                <p>
                  If your payment is less than or equal to the first month&apos;s interest charge
                  (<code>Loan Amount × APR ÷ 12</code>), the principal balance will never decrease
                  and the loan will never pay off.
                </p>
              </details>
              <details>
                <summary>How does a 0% APR promotional loan affect my payment?</summary>
                <p>
                  At 0% APR, there are no interest charges, so the monthly payment is simply the loan
                  amount divided by the number of months (for example, $12,000 over 24 months is
                  $500.00/month).
                </p>
              </details>
              <details>
                <summary>Why is the final payment slightly smaller in Fixed Payment mode?</summary>
                <p>
                  Unless your chosen payment divides the loan cleanly into an exact integer number of
                  months, the last month&apos;s remaining principal plus interest is smaller than a
                  full payment. The schedule adjusts that final payment automatically.
                </p>
              </details>
              <details>
                <summary>Does this calculator include property taxes, HOA dues, or insurance?</summary>
                <p>
                  No. It calculates principal and interest only. For a full PITI housing payment
                  including property taxes, homeowners insurance, and PMI, use the{" "}
                  <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">$</span>
            <div>
              <strong>Financial Calculators</strong>
              <p>Browse loan, mortgage, amortization, investment, and tax calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your payment calculations run locally in this browser
          and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
