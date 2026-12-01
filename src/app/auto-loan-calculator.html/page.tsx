import type { Metadata } from "next";
import Link from "next/link";
import { AutoLoanCalculator } from "@/components/auto-loan-calculator";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Auto Loan Calculator" },
  description:
    "Calculate your monthly car payment, upfront cash due, sales tax, total interest, and amortization schedule with trade-in, cash incentives, and tax financing options.",
  alternates: { canonical: "/auto-loan-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Auto Loan Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US auto loan payment and amortization calculator accounting for down payment, trade-in value and payoff, cash incentives, sales tax, and title/registration fees.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function AutoLoanCalculatorPage() {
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
        <span aria-current="page">Auto Loan Calculator</span>
      </nav>

      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">FINANCE · AUTO FINANCING</p>
          <h1>Auto Loan Calculator</h1>
          <p>
            Estimate your monthly car payment, upfront cash due at signing, sales tax, and total
            borrowing cost with optional trade-in and fee financing.
          </p>
        </div>
        <span className="intro-mark" aria-hidden="true">$</span>
      </header>
      <PageAdRailLayout categoryId="financial" currentPath="auto-loan-calculator.html">

      <AutoLoanCalculator />

      <div className="content-grid">
        <article className="content-card">
          <p className="eyebrow">HOW IT WORKS</p>
          <h2>How auto loan payments &amp; taxes are calculated</h2>
          <p>
            Auto loans use standard fixed-rate monthly amortization. The principal financed depends on
            your negotiated vehicle price, down payment, net trade-in equity, cash incentives, and
            whether sales tax and registration fees are rolled into the loan.
          </p>
          <div className="method-list">
            <section>
              <span className="method-number">01</span>
              <div>
                <h3>Taxable Base &amp; Sales Tax</h3>
                <p>
                  In most US states, trade-in allowance and manufacturer cash incentives reduce the
                  taxable vehicle price (floored at $0):
                </p>
                <code>Tax = max(0, Price − Trade-In − Incentives) × TaxRate</code>
              </div>
            </section>
            <section>
              <span className="method-number">02</span>
              <div>
                <h3>Loan Principal vs. Upfront Cash</h3>
                <p>
                  Net trade-in equity (Trade-in Value minus Amount Owed) reduces the financed balance
                  when positive or rolls into the loan when negative. Rolling taxes and fees into the
                  loan lowers cash due at signing but increases monthly payments and total interest.
                </p>
              </div>
            </section>
            <section>
              <span className="method-number">03</span>
              <div>
                <h3>Monthly Amortization</h3>
                <p>
                  For loan amount <em>L</em>, monthly rate <em>r = APR ÷ 12</em>, and{" "}
                  <em>n</em> monthly payments:
                </p>
                <code>M = L × [r(1 + r)^n] ÷ [(1 + r)^n − 1]</code>
              </div>
            </section>
          </div>
        </article>

        <aside className="side-column">
          <section className="example-card">
            <p className="eyebrow">WORKED EXAMPLE</p>
            <h2>$50,000 vehicle · $10,000 down</h2>
            <div className="example-equation">
              <span>$40,000 loan · 60 mo</span>
              <span>5.0% APR · 7% tax upfront</span>
              <strong>= $754.85 / mo</strong>
            </div>
            <p>
              With $3,500 sales tax and $2,000 fees paid upfront, cash due at signing is $15,500 and
              total loan interest over 60 months is $5,290.96.
            </p>
          </section>

          <section className="notes-card">
            <h2>Assumptions &amp; limits</h2>
            <ul>
              <li>Assumes sales tax applies after subtracting trade-in value and cash incentives (varies by state).</li>
              <li>Supports loan terms from 1 to 120 months and fixed APRs from 0% to 100%.</li>
              <li>Dealer doc fees, extended warranties, and credit-tier rate adjustments are not estimated automatically.</li>
              <li>Calculations run locally in your browser; no financial inputs are sent to any server.</li>
            </ul>
          </section>
        </aside>
      </div>

      <section className="seo-guide" aria-labelledby="auto-loan-guide-heading">
        <div className="seo-guide__header">
          <p className="eyebrow">BUYER&apos;S GUIDE</p>
          <h2 id="auto-loan-guide-heading">Auto loan financing, taxes, and trade-in rules</h2>
        </div>

        <div className="seo-guide__section">
          <h3>Direct lending vs. dealership financing</h3>
          <p>
            Before visiting a dealership, you can apply for pre-approval from a bank or credit union
            (direct lending) to lock in a benchmark <strong>Interest Rate (% APR)</strong> and{" "}
            <strong>Loan Term (Months)</strong>. Dealerships can then either match or beat that rate
            through their lender network or manufacturer-backed promotional financing. Entering both
            offers into this calculator lets you compare total interest side by side rather than
            focusing only on the monthly payment.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Vehicle rebates, sales tax, and rolling fees into the loan</h3>
          <p>
            In most US states, <strong>Cash Incentives / Rebates ($)</strong> and{" "}
            <strong>Trade-in Value ($)</strong> reduce the vehicle&apos;s taxable price, though a few
            states tax the full sticker price before rebates. Under the tax financing options,
            checking <strong>Include sales tax and title/registration fees in the financed loan</strong>{" "}
            lowers your upfront cash due at signing by adding <strong>Sales Tax (%)</strong> and{" "}
            <strong>Title, Registration &amp; Fees ($)</strong> to the loan principal. While convenient,
            financing taxes and fees increases both your monthly payment and total interest paid.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Trade-in equity and negative equity</h3>
          <p>
            Net trade-in equity equals <strong>Trade-in Value ($)</strong> minus{" "}
            <strong>Amount Owed on Trade-in ($)</strong>. Positive equity acts like an extra down
            payment and lowers your financed balance. If you owe more than the car is worth
            (negative equity, where <em>amount owed &gt; trade-in value</em>), the shortfall rolls
            into your new loan principal—increasing your loan-to-value ratio and interest cost unless
            you offset it with a larger <strong>Down Payment ($)</strong>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Cash vs. financing and related tools</h3>
          <p>
            Paying cash—or making a larger down payment—eliminates interest charges, whereas keeping
            cash invested can make sense when a promotional APR is lower than your expected after-tax
            return. To weigh a manufacturer rebate against a low-APR offer, try our{" "}
            <Link href="/cash-back-or-low-interest-calculator.html">
              Cash Back or Low Interest Calculator
            </Link>
            . You can also compare buying against leasing with the{" "}
            <Link href="/auto-lease-calculator.html">Auto Lease Calculator</Link> or model general
            installment borrowing in the{" "}
            <Link href="/loan-calculator.html">Loan Calculator</Link>.
          </p>
        </div>

        <div className="seo-guide__section">
          <h3>Frequently asked questions</h3>
          <div className="faq-list">
            <details>
              <summary>Does a trade-in reduce sales tax on a new vehicle?</summary>
              <p>
                In most US states, sales tax is charged on the vehicle price minus your trade-in
                allowance (and often minus manufacturer cash rebates). A handful of states calculate
                sales tax on the full negotiated price before trade-ins, so check your local DMV or
                dealer worksheet.
              </p>
            </details>
            <details>
              <summary>Should I roll sales tax and registration fees into my auto loan?</summary>
              <p>
                Paying taxes and title/registration fees upfront keeps your loan principal smaller and
                saves interest over the life of the loan. Rolling them into the loan preserves cash
                today, but you will pay interest on those upfront charges every month.
              </p>
            </details>
            <details>
              <summary>What happens if I owe more on my trade-in than it is worth?</summary>
              <p>
                Negative equity is added directly to the new loan amount. Because you are borrowing
                more than the new car&apos;s market value, consider putting more cash down, choosing a
                shorter loan term, or paying down the existing loan before trading in.
              </p>
            </details>
            <details>
              <summary>Is a 60-month or 72-month auto loan term better?</summary>
              <p>
                A 60-month term carries a higher monthly payment than a 72-month term, but it builds
                equity faster and significantly reduces total interest—especially because longer terms
                often come with higher APRs.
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
        <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser and are never sent to a server or ad network.
      </p>
      </PageAdRailLayout>
    </div>
  );
}
