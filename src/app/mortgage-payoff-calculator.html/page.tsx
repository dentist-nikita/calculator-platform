import type { Metadata } from "next";
import Link from "next/link";
import { MortgagePayoffCalculator } from "@/components/mortgage-payoff-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Mortgage Payoff Calculator" },
  description:
    "Calculate how extra monthly, annual, one-time, or biweekly payments shorten your mortgage term and reduce total interest paid.",
  alternates: { canonical: "/mortgage-payoff-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Mortgage Payoff Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US fixed-rate mortgage payoff calculator comparing extra monthly, annual, lump-sum, and biweekly repayment strategies.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MortgagePayoffCalculatorPage() {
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
        <span aria-current="page">Mortgage Payoff Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Mortgage Payoff Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="mortgage-payoff-calculator.html"
        mobileRailAtContentBreak>
        <MortgagePayoffCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How mortgage payoff acceleration reduces interest</h2>
            <p>
              Every mortgage payment is split between interest on the remaining principal balance and
              principal reduction. Any extra dollar paid directly toward principal lowers the balance
              that accrues interest in every subsequent month, creating a compounding interest savings
              effect.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Remaining Balance &amp; Scheduled P&amp;I</h3>
                  <p>
                    When you enter your original loan amount, term, and remaining years, the calculator
                    computes your fixed monthly principal-and-interest payment <em>M</em> and derives your
                    exact remaining principal balance.
                  </p>
                  <code>B_rem = M × [1 − (1 + r)^(−n_rem)] ÷ r</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Extra Monthly, Annual &amp; Lump-Sum Payments</h3>
                  <p>
                    Each month, interest is charged at <em>r = APR ÷ 12</em> on the current balance, and
                    your regular payment plus any extra principal reduces the balance until it reaches $0.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Biweekly Repayment (26 Half-Payments/Year)</h3>
                  <p>
                    Paying half of your monthly P&amp;I every two weeks equals 26 half-payments—or 13 full
                    monthly payments—each year, shaving years off a 30-year mortgage.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$400,000 loan · $500/mo extra</h2>
              <div className="example-equation">
                <span>25 yrs left · 6.0% APR</span>
                <span>+$500 / mo extra principal</span>
                <strong>= 17 yrs, 3 mos</strong>
              </div>
              <p>
                Adding $500 per month to a $2,398.20 scheduled payment cuts 7 years and 9 months off the
                remaining 25-year schedule and saves over $117,000 in interest.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models fixed-rate principal and interest only; property taxes, insurance, and HOA dues are excluded.</li>
                <li>Assumes no prepayment penalty and that extra payments are applied immediately to principal.</li>
                <li>Supports original terms from 1 to 50 years and APRs from 0% to 100%.</li>
                <li>Calculations run locally in your browser; no personal loan data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="mortgage-payoff-calculator.html" />

        <section className="seo-guide" aria-labelledby="mortgage-payoff-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PAYOFF GUIDE</p>
            <h2 id="mortgage-payoff-guide-heading">Choosing between extra payments, biweekly, and refinancing</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Extra principal vs. biweekly payments</h3>
            <p>
              Setting up a recurring <strong>Extra Monthly ($)</strong> payment gives you complete control
              without third-party biweekly servicer fees. If your lender accepts biweekly drafts directly
              with no fee, <strong>Biweekly payments</strong> automatically add one extra monthly
              payment per year. You can also test a one-time windfall in{" "}
              <strong>One-Time Extra ($)</strong> or compare a full rate reduction with our{" "}
              <Link href="/refinance-calculator.html">Refinance Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Opportunity cost and liquidity</h3>
            <p>
              Paying down a 6%–7% mortgage delivers a guaranteed, risk-free return equal to your loan&apos;s
              interest rate. However, home equity is illiquid—once paid, you cannot easily withdraw it
              without selling, refinancing, or opening a{" "}
              <Link href="/heloc-calculator.html">HELOC</Link>. Keep an emergency fund and capture
              employer retirement matches before committing surplus cash to mortgage principal.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Do extra mortgage payments reduce my monthly payment?</summary>
                <p>
                  No. Making extra principal payments shortens your loan term and reduces total interest,
                  but your required monthly payment stays the same until the loan is paid in full (unless
                  you request a formal loan recast from your servicer).
                </p>
              </details>
              <details>
                <summary>How do I make sure extra payments go toward principal?</summary>
                <p>
                  When submitting an extra payment online or by check, select the &ldquo;principal
                  only&rdquo; option or write a note specifying that the surplus should be applied to
                  principal rather than held as a future monthly payment.
                </p>
              </details>
              <details>
                <summary>Is a biweekly mortgage plan worth paying a setup fee?</summary>
                <p>
                  Usually no. You can replicate the exact math of a biweekly schedule for free by
                  dividing your monthly P&amp;I payment by 12 and adding that amount as an extra monthly
                  principal payment.
                </p>
              </details>
              <details>
                <summary>What if I do not know my remaining loan term?</summary>
                <p>
                  Switch to the &ldquo;Know unpaid balance &amp; payment&rdquo; mode at the top of the
                  calculator and enter your current unpaid principal balance, monthly P&amp;I payment, and
                  interest rate from your latest mortgage statement.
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
              <strong>Mortgage &amp; Real Estate Calculators</strong>
              <p>Explore mortgage payments, amortization schedules, refinancing, and home equity tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
