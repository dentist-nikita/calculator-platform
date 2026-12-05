import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { RothIraCalculator } from "@/components/roth-ira-calculator";

export const metadata: Metadata = {
  title: { absolute: "Roth IRA Calculator" },
  description:
    "Estimate your tax-free Roth IRA balance at retirement, compare growth against a taxable brokerage account, and explore 2025/2026 IRS contribution limits.",
  alternates: { canonical: "/roth-ira-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Roth IRA Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Roth IRA retirement calculator comparing tax-free compounding against a taxable investment account with annual schedule breakdown.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RothIraCalculatorPage() {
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
        <span aria-current="page">Roth IRA Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Roth IRA Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="roth-ira-calculator.html"
        mobileRailAtContentBreak>
        <RothIraCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How Roth IRA tax-free compounding works</h2>
            <p>
              Roth IRA contributions are made with after-tax dollars, meaning qualified withdrawals
              in retirement—including all investment earnings—are 100% federal income tax-free.
              Over decades, avoiding annual tax drag creates a substantial advantage over a
              comparable taxable account.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Tax-Free Roth Growth</h3>
                  <p>
                    Each year from your current age to retirement age, your Roth balance compounds at
                    your full expected return: <code>B_t = B_(t−1) × (1 + r) + C</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Taxable Account Comparison</h3>
                  <p>
                    A comparable taxable account experiences annual tax drag on investment gains,
                    reducing its effective return to <code>r_tax = r × (1 − taxRate)</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>2025 &amp; 2026 IRS Contribution Limits</h3>
                  <p>
                    The 2025 IRS IRA limit is <code>$7,000</code> (<code>$8,000</code> at age 50+);
                    for 2026 it is <code>$7,500</code> (<code>$8,600</code> at age 50+). Income
                    phase-outs apply based on MAGI and filing status.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$30,000 start · $7,000/yr · 35 years</h2>
              <div className="example-equation">
                <span>6.5% return · 22% marginal tax rate</span>
                <span>Roth $1,140,110 vs Taxable $810,872</span>
                <strong>= +$329,239 tax savings</strong>
              </div>
              <p>
                With a $30,000 starting balance and $7,000 annual contributions from age 30 to 65 at
                6.5% return, the Roth IRA grows to $1,140,110.48—outpacing a taxable account
                ($810,871.81) by $329,238.67.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Assumes end-of-year annual contributions and constant annual return.</li>
                <li>Taxable comparison assumes annual taxation of gains at your marginal rate.</li>
                <li>Direct Roth IRA eligibility phases out at higher MAGI levels (IRS Pub. 590-A).</li>
                <li>Educational estimate only; verify eligibility and tax rules with a CPA.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="roth-ira-calculator.html" />

        <section className="seo-guide" aria-labelledby="roth-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ROTH IRA GUIDE</p>
            <h2 id="roth-guide-heading">Maximizing tax-free retirement wealth</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why compounding without tax drag matters</h3>
            <p>
              Because Roth IRA dividends, interest, and capital gains are never taxed as they
              compound—and qualified distributions after age 59½ (and 5-year rule) are tax-free—the
              gap between a Roth IRA and a taxable brokerage account widens dramatically over 20 to
              40 years.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Compare Roth vs. Traditional IRA and 401(k) options</h3>
            <p>
              Unsure whether to pay taxes now or in retirement? Compare both side-by-side in our{" "}
              <Link href="/ira-calculator.html">IRA Calculator</Link>, model workplace matching in
              the <Link href="/401k-calculator.html">401K Calculator</Link>, or test full
              retirement drawdown in the{" "}
              <Link href="/retirement-calculator.html">Retirement Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the 2025 and 2026 Roth IRA contribution limit?</summary>
                <p>
                  For 2025, the total annual IRA contribution limit is <strong>$7,000</strong>{" "}
                  (<strong>$8,000</strong> if age 50 or older). For 2026, the limit increases to{" "}
                  <strong>$7,500</strong> (<strong>$8,600</strong> if age 50 or older).
                </p>
              </details>
              <details>
                <summary>Are Roth IRA withdrawals really 100% tax-free?</summary>
                <p>
                  Yes, provided the distribution is qualified—generally meaning you are at least
                  age 59½ and have held a Roth IRA for at least 5 tax years. Your original
                  contributions can always be withdrawn tax- and penalty-free at any time.
                </p>
              </details>
              <details>
                <summary>Does a Roth IRA have Required Minimum Distributions (RMDs)?</summary>
                <p>
                  No. Original Roth IRA owners are not subject to Required Minimum Distributions
                  during their lifetime, allowing investments to continue compounding tax-free.
                </p>
              </details>
              <details>
                <summary>How is the taxable account comparison calculated?</summary>
                <p>
                  The comparison models an account receiving the exact same after-tax contributions,
                  but reduces its annual return by your marginal tax rate to reflect annual tax
                  drag on investment earnings.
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
              <p>Explore IRA, 401(k), Retirement, Social Security, and Compound Interest tools.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your Roth IRA inputs are calculated in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
