import type { Metadata } from "next";
import Link from "next/link";
import { RmdCalculator } from "@/components/rmd-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "RMD Calculator" },
  description:
    "Calculate your Required Minimum Distribution (RMD) using IRS Publication 590-B Table III life expectancy factors and SECURE 2.0 Act start-age rules (72, 73, or 75).",
  alternates: { canonical: "/rmd-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "RMD Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "IRS Required Minimum Distribution calculator using Publication 590-B Uniform Lifetime Table III and SECURE 2.0 Act start ages with multi-year projections.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RmdCalculatorPage() {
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
        <span aria-current="page">RMD Calculator</span>
      </nav>

      <h1 className="calculator-page__title">RMD Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="rmd-calculator.html"
        mobileRailAtContentBreak>
        <RmdCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How IRS Required Minimum Distributions are calculated</h2>
            <p>
              Under IRS rules, owners of traditional IRAs, SEP/SIMPLE IRAs, and employer-sponsored
              401(k)/403(b) plans must withdraw a minimum amount each year once they reach their
              applicable RMD start age.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>SECURE 2.0 Act Start-Age Rules</h3>
                  <p>
                    Your RMD start age depends on your birth year: <strong>72</strong> if born in 1950 or
                    earlier, <strong>73</strong> if born between 1951 and 1959, and <strong>75</strong>{" "}
                    if born in 1960 or later.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>IRS Uniform Lifetime Table (Table III)</h3>
                  <p>
                    Your prior December 31 account balance is divided by the IRS Table III distribution
                    period for your age at the end of the distribution year.
                  </p>
                  <code>RMD = Prior Dec 31 Balance ÷ Table III Distribution Period</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Spousal Exception (Table II)</h3>
                  <p>
                    If your spouse is your sole primary beneficiary for the entire year and is more than
                    10 years younger than you, IRS Joint Life Table II allows a longer distribution period
                    and smaller RMD.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Born 1952 · $500,000 · 2026</h2>
              <div className="example-equation">
                <span>Age 74 in 2026 · Factor 25.5</span>
                <span>$500,000 ÷ 25.5</span>
                <strong>= $19,607.84</strong>
              </div>
              <p>
                An IRA owner born in 1952 turns 74 in 2026. With a $500,000 balance on December 31,
                2025, the IRS Table III factor of 25.5 yields a 2026 RMD of $19,607.84 (3.92% of the
                balance).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Uses IRS Publication 590-B Table III (Uniform Lifetime Table) for account owners; inherited IRAs follow separate 10-year/beneficiary rules.</li>
                <li>Roth IRAs are exempt from RMDs during the original owner&apos;s lifetime, and Roth 401(k)/403(b) accounts are exempt starting in 2024.</li>
                <li>Multi-year projections assume a constant annual return and year-end RMD withdrawals.</li>
                <li>Calculations run locally in your browser; no personal account data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="rmd-calculator.html" />

        <section className="seo-guide" aria-labelledby="rmd-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RMD COMPLIANCE GUIDE</p>
            <h2 id="rmd-guide-heading">Deadlines, penalties, and tax-planning considerations</h2>
          </div>

          <div className="seo-guide__section">
            <h3>First-year April 1 deadline vs. December 31</h3>
            <p>
              For your very first RMD year, you may delay the withdrawal until April 1 of the following
              year. However, delaying means you will have to take two RMDs in that second calendar year—your
              delayed first RMD plus your second-year RMD—which can push you into a higher tax bracket.
              Subsequent RMDs are always due by December 31.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Coordinating RMDs with annuities and pensions</h3>
            <p>
              RMDs count as ordinary taxable income. If you also receive a defined-benefit pension or
              annuity income, review your combined cash flow with our{" "}
              <Link href="/pension-calculator.html">Pension Calculator</Link> and{" "}
              <Link href="/annuity-payout-calculator.html">Annuity Payout Calculator</Link> to avoid
              unexpected tax bracket jumps.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the IRS penalty for missing an RMD?</summary>
                <p>
                  Under SECURE 2.0, the excise tax for failing to take a full RMD on time is 25% of the
                  shortfall, reduced to 10% if corrected in a timely manner within the correction window.
                </p>
              </details>
              <details>
                <summary>Do I have to take an RMD from each IRA separately?</summary>
                <p>
                  You must calculate the RMD separately for each traditional IRA, but you can withdraw the
                  combined total from one or more of your traditional IRAs. By contrast, 401(k) RMDs must
                  generally be taken separately from each 401(k) plan.
                </p>
              </details>
              <details>
                <summary>Does the still-working exception apply to my IRA?</summary>
                <p>
                  No. The still-working exception (which lets non-5% owners delay RMDs until retirement)
                  applies only to your current employer&apos;s 401(k) or 403(b) plan, not to traditional,
                  SEP, or SIMPLE IRAs.
                </p>
              </details>
              <details>
                <summary>What if I am younger than my RMD start age?</summary>
                <p>
                  If your age in the selected distribution year is below your SECURE 2.0 start age (72, 73,
                  or 75), your required distribution for that year is $0.00, and the schedule previews your
                  projected RMDs starting at your first RMD year.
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
              <strong>Retirement &amp; Tax Calculators</strong>
              <p>Explore annuity payouts, pension decisions, marriage tax impact, and retirement tools.</p>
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
