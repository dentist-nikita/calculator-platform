import type { Metadata } from "next";
import Link from "next/link";
import { SavingsCalculator } from "@/components/savings-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Savings Calculator" },
  description:
    "Calculate your future savings balance with initial deposit, growing annual and monthly contributions, compounding frequency, income tax on interest, and inflation.",
  alternates: { canonical: "/savings-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Savings Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Savings growth calculator with recurring and escalating contributions, APY compounding, annual interest tax drag, and inflation-adjusted purchasing power.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SavingsCalculatorPage() {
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
        <span aria-current="page">Savings Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Savings Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="savings-calculator.html"
        mobileRailAtContentBreak>
        <SavingsCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How savings growth, taxes, and inflation are modeled</h2>
            <p>
              High-yield savings accounts, CDs, and money market funds earn compound interest on
              your initial deposit and ongoing contributions—while ordinary income taxes and
              inflation affect what your ending balance is actually worth.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Effective Annual Yield &amp; Monthly Growth</h3>
                  <p>
                    The nominal rate and compounding frequency convert to an Effective Annual Rate{" "}
                    <code>EAR</code> (12 CFR Part 1030), and monthly growth uses{" "}
                    <code>r_m = (1 + EAR)^(1 ÷ 12) − 1</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Growing Annual &amp; Monthly Deposits</h3>
                  <p>
                    In year <em>y</em>, your annual and monthly contributions can scale by an
                    optional annual increase rate:{" "}
                    <code>Deposit_y = Base × (1 + g)^(y − 1)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Annual Tax Drag &amp; Real Purchasing Power</h3>
                  <p>
                    Gross interest earned each year is reduced by{" "}
                    <code>Tax = GrossInterest × TaxRate</code>, and ending balance is discounted by
                    inflation:{" "}
                    <code>RealBalance = Balance ÷ (1 + Inflation)^y</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$20,000 initial · $5,000 / yr · 10 yr</h2>
              <div className="example-equation">
                <span>3.0% annual · 0% tax &amp; inflation</span>
                <span>$70,000 total deposits · $14,202.27 interest</span>
                <strong>= $84,202.27</strong>
              </div>
              <p>
                Adding a 22% marginal tax rate on interest lowers the net ending balance to
                $79,957.93, and 2.5% annual inflation puts its real purchasing power at $62,462.99
                in today&apos;s dollars.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes constant interest, tax, and inflation rates over the 0–100 year savings horizon.</li>
                <li>Tax drag is applied once per year against gross interest earned (like taxable HYSA/CD interest).</li>
                <li>Tax rate is bounded to 0%–99.99%; inflation and deposit increase rates are bounded to 0%–50%.</li>
                <li>Calculations run locally in your browser; no savings or tax data leaves your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="savings-calculator.html" />

        <section className="seo-guide" aria-labelledby="savings-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SAVINGS GUIDE</p>
            <h2 id="savings-guide-heading">Maximizing after-tax, inflation-adjusted savings growth</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Escalating your deposits as income grows</h3>
            <p>
              Setting an annual or monthly contribution increase (for example, 3% per year to match
              cost-of-living raises) keeps your savings rate aligned with your income without
              straining your initial budget. Over 10 to 20 years, gradual contribution increases can
              add significantly more to your ending balance than a small rate bump alone.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why taxes and inflation matter for cash savings</h3>
            <p>
              Interest earned in standard bank accounts and certificates of deposit is generally
              taxed as ordinary income each year—even if you leave the interest in the account.
              Modeling both your marginal <strong>Tax Rate (%)</strong> and expected{" "}
              <strong>Inflation Rate (%)</strong> reveals your true real return.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related investment and interest tools</h3>
            <p>
              For brokerage or retirement projections with beginning- vs. end-of-period deposits,
              visit our <Link href="/investment-calculator.html">Investment Calculator</Link>. You
              can also compare pure compounding schedules in the{" "}
              <Link href="/compound-interest-calculator.html">Compound Interest Calculator</Link> and{" "}
              <Link href="/interest-calculator.html">Interest Calculator</Link>, or evaluate past
              returns in the <Link href="/roi-calculator.html">ROI Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Should I enter APY or nominal interest rate?</summary>
                <p>
                  Enter the nominal (stated) interest rate along with the account&apos;s compounding
                  frequency (such as daily or monthly for most US savings accounts). If you only
                  know the APY, set compounding to Annually and enter the APY directly.
                </p>
              </details>
              <details>
                <summary>How does the tax rate field work?</summary>
                <p>
                  Each year, the calculator computes gross interest earned and deducts{" "}
                  <code>Gross Interest × Tax Rate</code> at year-end. Set Tax Rate to 0% for
                  tax-advantaged accounts like a Roth IRA or HSA.
                </p>
              </details>
              <details>
                <summary>What is real purchasing power?</summary>
                <p>
                  Real purchasing power discounts your nominal ending balance by cumulative
                  inflation over the savings period, showing what that future balance could buy in
                  today&apos;s dollars.
                </p>
              </details>
              <details>
                <summary>Can I combine both annual and monthly contributions?</summary>
                <p>
                  Yes. For example, you can model a $250 monthly transfer alongside an annual $2,000
                  bonus or tax-refund deposit, each with its own optional annual increase rate.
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
          <span aria-hidden="true">◎</span> Your savings plan is calculated locally in this browser
          and is never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
