import type { Metadata } from "next";
import Link from "next/link";
import { InvestmentCalculator } from "@/components/investment-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Investment Calculator" },
  description:
    "Project your ending investment balance, total contributions, and compound interest earned with flexible compounding frequencies and beginning or end-of-period deposits.",
  alternates: { canonical: "/investment-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Investment Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Compound investment growth calculator with recurring monthly or annual contributions, configurable compounding frequency, and year-by-year schedule.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function InvestmentCalculatorPage() {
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
        <span aria-current="page">Investment Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Investment Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="investment-calculator.html"
        mobileRailAtContentBreak>
        <InvestmentCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How compound investment growth &amp; contributions work</h2>
            <p>
              Long-term investment growth combines your starting principal, recurring deposits,
              compounding frequency, and contribution timing. Even modest monthly additions compound
              significantly when given enough time.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Effective Annual Rate (APY)</h3>
                  <p>
                    Using Regulation DD (12 CFR Part 1030), nominal return rate <em>r</em> with{" "}
                    <em>n</em> compounding periods per year converts to an Effective Annual Rate:
                  </p>
                  <code>EAR = (1 + r ÷ n)^n − 1 (or e^r − 1 for continuous)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Equivalent Monthly Growth Rate</h3>
                  <p>
                    For monthly contributions, the annual yield is converted to an equivalent
                    monthly rate so every deposit earns accurate compound growth:
                  </p>
                  <code>r_m = (1 + EAR)^(1 ÷ 12) − 1</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Beginning vs. End-of-Period Deposits</h3>
                  <p>
                    An <strong>annuity due</strong> (beginning of period) compounds each deposit
                    immediately:{" "}
                    <code>Balance = (Balance + C) × (1 + r_p)</code>. An{" "}
                    <strong>ordinary annuity</strong> (end of period) applies growth first:{" "}
                    <code>Balance = Balance × (1 + r_p) + C</code>.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$20,000 start · $1,000 / mo · 10 yr</h2>
              <div className="example-equation">
                <span>6.0% annual compounding</span>
                <span>End-of-month deposits · $140,000 contributed</span>
                <strong>= $198,290.39</strong>
              </div>
              <p>
                Over 10 years, you contribute $140,000 in total ($20,000 initial + $120,000 in
                monthly additions) and earn $58,290.39 in compound interest at a 6.000% APY.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes a constant average annual return rate; real market returns fluctuate year to year.</li>
                <li>Supports starting balances and additions up to $100,000,000, rates from 0% to 100%, and terms from 0 to 100 years.</li>
                <li>Does not automatically deduct investment taxes, fund expense ratios, or advisory fees.</li>
                <li>Calculations run locally in your browser; no portfolio inputs leave your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="investment-calculator.html" />

        <section className="seo-guide" aria-labelledby="investment-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">INVESTOR&apos;S GUIDE</p>
            <h2 id="investment-guide-heading">Planning contributions, compounding, and target balances</h2>
          </div>

          <div className="seo-guide__section">
            <h3>How compounding frequency affects your APY</h3>
            <p>
              A nominal <strong>Return Rate (%)</strong> of 6% compounded annually yields exactly
              6.000% APY. Compounding monthly raises the effective yield to 6.168%, and daily
              compounding raises it to 6.183%. While the difference is small over one year, it
              widens over 20- or 30-year horizons.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Beginning vs. end-of-period contributions</h3>
            <p>
              Contributing at the <strong>beginning</strong> of each month or year gives every
              deposit one extra period of compounding compared with contributing at the{" "}
              <strong>end</strong>. If you invest automatically on payday at the start of the month,
              selecting beginning-of-period timing models your cash flow more accurately.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related savings and return tools</h3>
            <p>
              To model after-tax interest drag, annual deposit increases, and inflation-adjusted
              purchasing power, use our{" "}
              <Link href="/savings-calculator.html">Savings Calculator</Link>. If you want to
              measure past performance on a completed investment, try the{" "}
              <Link href="/roi-calculator.html">ROI Calculator</Link>, or explore pure lump-sum
              compounding in the{" "}
              <Link href="/compound-interest-calculator.html">Compound Interest Calculator</Link> and{" "}
              <Link href="/interest-calculator.html">Interest Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a realistic return rate to enter for stock market investing?</summary>
                <p>
                  Historically, diversified US equities have averaged roughly 7%–10% annually before
                  inflation over multi-decade periods, while balanced 60/40 portfolios have averaged
                  lower with less volatility. Consider testing a conservative, base, and optimistic
                  rate.
                </p>
              </details>
              <details>
                <summary>Should I enter a nominal or inflation-adjusted return rate?</summary>
                <p>
                  Entering a nominal rate (for example, 8%) projects future account dollars. Entering
                  a real rate (nominal return minus expected inflation, such as 5.5%) projects
                  today&apos;s purchasing power.
                </p>
              </details>
              <details>
                <summary>How much difference does monthly vs. annual contribution make?</summary>
                <p>
                  Contributing $1,000 per month ($12,000/year) instead of $12,000 at the end of the
                  year puts your money to work earlier throughout the year, resulting in a higher
                  ending balance at positive return rates.
                </p>
              </details>
              <details>
                <summary>Does this calculator guarantee future investment returns?</summary>
                <p>
                  No. Projections are mathematical illustrations based on a fixed hypothetical rate
                  of return and do not represent a guarantee of future market performance.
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
          <span aria-hidden="true">◎</span> Your investment projections are calculated in this
          browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
