import type { Metadata } from "next";
import Link from "next/link";
import { CreditCardCalculator } from "@/components/credit-card-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Credit Card Calculator" },
  description:
    "Calculate how long it will take to pay off your credit card balance with a fixed monthly payment, or find the monthly payment needed to be debt-free by a target date.",
  alternates: { canonical: "/credit-card-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Credit Card Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Credit card payoff calculator solving for payoff duration from a fixed monthly payment or required monthly payment for a target payoff timeframe.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CreditCardCalculatorPage() {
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
        <span aria-current="page">Credit Card Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Credit Card Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="credit-card-calculator.html"
        mobileRailAtContentBreak>
        <CreditCardCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How credit card payoff math works</h2>
            <p>
              Credit card balances accrue interest monthly based on your Annual Percentage Rate
              (APR). Because each payment covers the current month&apos;s interest first, only the
              remaining portion reduces your principal balance.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Monthly Periodic Rate</h3>
                  <p>
                    Convert your annual rate to a monthly periodic rate: <code>r = APR ÷ 12</code>.
                    At 18% APR, <code>r = 1.5%</code> per month. On an $8,000 balance, the first
                    month&apos;s interest charge is <code>$8,000 × 0.015 = $120.00</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Fixed Monthly Payment Mode</h3>
                  <p>
                    When paying a fixed amount <em>P</em> greater than first-month interest, the
                    number of months to reach zero is:
                  </p>
                  <code>N = −ln(1 − B · r ÷ P) ÷ ln(1 + r)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Target Timeframe Mode</h3>
                  <p>
                    To clear balance <em>B</em> in <em>N</em> months, the required level monthly
                    payment is:
                  </p>
                  <code>P = B · r ÷ (1 − (1 + r)^(−N))</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$8,000 balance · 18% APR · $200/mo</h2>
              <div className="example-equation">
                <span>Monthly rate r = 18% ÷ 12 = 1.5%</span>
                <span>First month interest = $120.00 ($80 to principal)</span>
                <strong>62 months (5 yr 2 mo) · $4,311+ interest</strong>
              </div>
              <p>
                Doubling the payment to $399.39/month cuts the payoff timeline to 24 months and
                saves over $2,700 in interest charges.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes no new purchases, balance transfer fees, or late fees are added.</li>
                <li>Uses monthly compounding (APR ÷ 12); actual daily periodic rate billing may vary slightly by issuer.</li>
                <li>Monthly payment must exceed the first month&apos;s interest charge to amortize.</li>
                <li>All calculations run locally in your browser; no account data is stored.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="credit-card-calculator.html" />

        <section className="seo-guide" aria-labelledby="cc-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DEBT PAYOFF GUIDE</p>
            <h2 id="cc-guide-heading">How to pay off credit card debt faster and save on interest</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why minimum payments keep balances high for years</h3>
            <p>
              Most card issuers set minimum payments around 1%–2% of the balance plus interest.
              When your <strong>Interest Rate (APR %)</strong> is 18%–25%, a minimum payment barely
              chips away at principal, stretching a modest balance into a decade-long debt.
              Switching to a fixed <strong>Monthly Payment ($)</strong> accelerates principal
              reduction every month as your interest charge shrinks.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Choosing between fixed payment and target payoff date</h3>
            <p>
              Use <strong>Fixed Monthly Payment</strong> mode when your monthly budget is fixed and
              you want to see your exact debt-free date. Switch to{" "}
              <strong>Pay Off Within Timeframe</strong> when you have a deadline—such as clearing a
              0% intro APR promotional balance before the regular rate kicks in.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Managing multiple cards or consolidating</h3>
            <p>
              If you carry balances across several cards, compare avalanche vs. snowball payoff
              strategies with our <Link href="/debt-payoff-calculator.html">Debt Payoff Calculator</Link>,
              evaluate a lower-rate installment loan in the{" "}
              <Link href="/debt-consolidation-calculator.html">Debt Consolidation Calculator</Link>,
              or model general loan terms in the{" "}
              <Link href="/repayment-calculator.html">Repayment Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What happens if my monthly payment is less than the monthly interest?</summary>
                <p>
                  Your balance grows instead of shrinking (negative amortization). The calculator
                  alerts you whenever your payment does not exceed the first month&apos;s interest.
                </p>
              </details>
              <details>
                <summary>Does making biweekly or mid-cycle payments reduce interest?</summary>
                <p>
                  Yes. Because most credit card issuers calculate interest on your average daily
                  balance, paying earlier in the billing cycle reduces the daily balance and lowers
                  total interest slightly.
                </p>
              </details>
              <details>
                <summary>How does a 0% intro APR offer change the math?</summary>
                <p>
                  At 0% APR, 100% of your payment goes directly to principal. Divide your balance by
                  the number of promotional months to find the exact payment needed to clear it
                  interest-free.
                </p>
              </details>
              <details>
                <summary>Should I pay off high-APR cards or build an emergency fund first?</summary>
                <p>
                  Many households keep a small starter emergency buffer ($1,000 or one month of
                  essentials) to avoid new card charges, then direct every extra dollar toward
                  high-APR credit card balances.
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
              <p>Browse debt payoff, consolidation, loan, and APR calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your credit card balance and APR inputs are calculated
          in this browser and are never sent to any server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
