import type { Metadata } from "next";
import Link from "next/link";
import { PensionCalculator } from "@/components/pension-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Pension Calculator" },
  description:
    "Compare a pension lump sum vs. monthly annuity, single-life vs. joint-and-survivor payouts, and retiring early vs. working longer using discounted present value.",
  alternates: { canonical: "/pension-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Pension Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Defined-benefit pension decision calculator comparing lump sum vs. monthly income, single-life vs. joint-and-survivor, and early vs. delayed retirement.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function PensionCalculatorPage() {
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
        <span aria-current="page">Pension Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Pension Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="pension-calculator.html"
        mobileRailAtContentBreak>
        <PensionCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How discounted present value compares pension elections</h2>
            <p>
              Defined-benefit pension elections are irrevocable once payments begin. Converting future
              monthly payouts into today&apos;s present value (PV) lets you compare a lump sum, a
              survivor benefit, or a delayed retirement date on an apples-to-apples basis.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Lump Sum vs. Monthly Pension</h3>
                  <p>
                    Discounts each COLA-adjusted monthly pension payment back to retirement age at your
                    expected investment return and simulates how long the lump sum would last if drawn
                    down at the same monthly rate.
                  </p>
                  <code>PV = Σ [P_0 × (1 + COLA)^year ÷ (1 + r_m)^m]</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Single-Life vs. Joint-and-Survivor</h3>
                  <p>
                    Models the higher single-life payout over your expected lifetime against the reduced
                    joint payout that continues at the chosen survivor percentage (e.g., 50% or 100%) for
                    your spouse&apos;s remaining lifetime.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Retire Early vs. Work Longer</h3>
                  <p>
                    Compares collecting a smaller pension sooner against waiting for a higher monthly
                    benefit later, and calculates both nominal and present-value break-even ages.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$800,000 lump sum vs. $5,000/mo</h2>
              <div className="example-equation">
                <span>Age 65 to 85 · 5% return · 3.5% COLA</span>
                <span>Monthly pension PV &gt; $1.03M</span>
                <strong>= Monthly Pension</strong>
              </div>
              <p>
                At a 5% discount rate and 3.5% annual COLA, a $5,000/mo pension from age 65 to 85 has a
                present value above $800,000, and an $800,000 lump sum matching those payouts depletes
                around age 80.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Educational comparison only; does not model federal/state income taxes, PBGC guarantee limits, or spousal consent rules.</li>
                <li>Assumes constant investment return and annual COLA; private-sector pensions often have 0% COLA.</li>
                <li>Life expectancy is a deterministic input—actual longevity may be shorter or longer.</li>
                <li>Calculations run locally in your browser; no personal pension data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="pension-calculator.html" />

        <section className="seo-guide" aria-labelledby="pension-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">PENSION ELECTION GUIDE</p>
            <h2 id="pension-guide-heading">Key trade-offs before locking in your pension choice</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Lump sum rollover vs. guaranteed monthly income</h3>
            <p>
              Taking a lump sum gives you investment control, liquidity, and the ability to leave
              unspent principal to heirs, typically via a direct IRA rollover. However, you assume market
              and longevity risk. If you choose a lump sum and want to structure your own withdrawals,
              model them with our{" "}
              <Link href="/annuity-payout-calculator.html">Annuity Payout Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Protecting a spouse and coordinating RMDs</h3>
            <p>
              A joint-and-survivor election lowers your initial check in exchange for insuring your
              spouse&apos;s income if you pass away first. If you roll a lump sum into a traditional IRA,
              remember that balances become subject to IRS distributions at age 73 or 75—estimate future
              withdrawals with our <Link href="/rmd-calculator.html">RMD Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What investment return rate should I use for lump sum vs. pension?</summary>
                <p>
                  Use a conservative, realistic after-fee return rate that reflects how you would invest
                  the lump sum (for example, 4% to 6%). Higher assumed returns make the lump sum look more
                  attractive; lower rates favor the guaranteed pension.
                </p>
              </details>
              <details>
                <summary>Do most private-sector pensions include a COLA?</summary>
                <p>
                  Many private corporate pensions pay a fixed nominal dollar amount with 0% COLA, whereas
                  public-sector and military pensions often include annual cost-of-living adjustments. Set
                  Annual COLA to 0% if your plan has no inflation adjustment.
                </p>
              </details>
              <details>
                <summary>What does break-even age mean when working longer?</summary>
                <p>
                  The break-even age is the age at which the cumulative value (either nominal or
                  present-value) of waiting for the larger pension catches up to and surpasses the
                  cumulative value of starting the smaller pension earlier.
                </p>
              </details>
              <details>
                <summary>How does survivor benefit percentage work?</summary>
                <p>
                  If your joint-and-survivor option pays $3,000/month while you are alive and has a 50%
                  survivor benefit, your spouse continues receiving $1,500/month after your death. A 100%
                  survivor benefit continues the full $3,000/month.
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
              <strong>Retirement &amp; Pension Calculators</strong>
              <p>Explore annuity accumulation, payout schedules, RMDs, and retirement planning tools.</p>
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
