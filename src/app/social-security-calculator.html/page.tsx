import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { SocialSecurityCalculator } from "@/components/social-security-calculator";

export const metadata: Metadata = {
  title: { absolute: "Social Security Calculator" },
  description:
    "Compare Social Security claiming ages 62 to 70 against Full Retirement Age (67) using SSA early reduction and delayed credit rules, break-even age, and COLA.",
  alternates: { canonical: "/social-security-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Social Security Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Social Security claiming-age comparison calculator using SSA early reduction (5/9% and 5/12%) and delayed retirement credit (+8%/yr) factors relative to FRA 67.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SocialSecurityCalculatorPage() {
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
        <span aria-current="page">Social Security Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Social Security Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="social-security-calculator.html"
        mobileRailAtContentBreak>
        <SocialSecurityCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>SSA claiming-age adjustments relative to Full Retirement Age (67)</h2>
            <p>
              For anyone born in 1960 or later, Social Security&apos;s{" "}
              <strong>Full Retirement Age (FRA)</strong> is 67. Claiming before 67 permanently
              reduces your monthly check, while delaying past 67 earns guaranteed delayed retirement
              credits up to age 70.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Early Claiming Reduction (Ages 62–66)</h3>
                  <p>
                    Benefits are reduced by <code>5/9 of 1%</code> per month for the first 36 months
                    before FRA (<code>−20%</code> at 64) and <code>5/12 of 1%</code> per month beyond
                    36 months—resulting in <code>70%</code> of your FRA benefit at age 62.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Delayed Retirement Credits (Ages 68–70)</h3>
                  <p>
                    Each year you delay past age 67 adds <code>+8%</code> per year (
                    <code>2/3 of 1%</code> per month), reaching <code>124%</code> of your FRA
                    monthly benefit at age 70.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Break-Even Age &amp; Cumulative Total</h3>
                  <p>
                    The break-even age is the age at which cumulative benefits from delaying exceed
                    cumulative benefits from claiming earlier, factoring in your annual COLA
                    assumption.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$2,500 FRA benefit · Age 62 vs. Age 70</h2>
              <div className="example-equation">
                <span>Age 62: $1,750/mo (70% FRA)</span>
                <span>Age 70: $3,100/mo (124% FRA)</span>
                <strong>Break-even at age 81</strong>
              </div>
              <p>
                With 0% COLA and life expectancy 85, claiming at 62 pays $483,000 over 23 years,
                while waiting until 70 pays $558,000 over 15 years—surpassing age 62 cumulative
                benefits at age 81.
              </p>
            </section>

            <section className="notes-card">
              <h2>Important SSA disclaimer</h2>
              <ul>
                <li>
                  <strong>Estimate only—not an official SSA statement.</strong> Check your actual
                  earnings record and PIA at <strong>ssa.gov</strong>.
                </li>
                <li>Uses FRA = 67 (applicable to birth years 1960 and later).</li>
                <li>Does not model spousal/survivor benefits, earnings test, or benefit taxation.</li>
                <li>All calculations run locally in your browser; no personal data leaves your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="social-security-calculator.html" />

        <section className="seo-guide" aria-labelledby="ss-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SOCIAL SECURITY GUIDE</p>
            <h2 id="ss-guide-heading">Deciding when to claim Social Security</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Longevity, cash flow, and spousal protection</h3>
            <p>
              Waiting until age 70 maximizes your inflation-protected monthly check by{" "}
              <strong>77%</strong> compared with claiming at 62 (124% vs. 70% of FRA). Delaying can
              also lock in a higher survivor benefit for a lower-earning spouse. Conversely,
              claiming earlier may make sense if you need immediate cash flow or have shorter
              expected longevity.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Coordinate Social Security with your retirement portfolio</h3>
            <p>
              See how your chosen Social Security benefit reduces portfolio withdrawals in our{" "}
              <Link href="/retirement-calculator.html">Retirement Calculator</Link>, or project your
              workplace and personal accounts in the{" "}
              <Link href="/401k-calculator.html">401K Calculator</Link> and{" "}
              <Link href="/ira-calculator.html">IRA Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Is this an official Social Security Administration estimate?</summary>
                <p>
                  No. This tool is an independent educational estimator based on published SSA
                  reduction and delayed-credit formulas. Always review your official{" "}
                  <em>my Social Security</em> statement at ssa.gov for your personalized Primary
                  Insurance Amount (PIA).
                </p>
              </details>
              <details>
                <summary>What happens if I claim at age 62 vs. age 67?</summary>
                <p>
                  For birth years 1960+, Full Retirement Age is 67. Claiming at 62 (60 months early)
                  reduces your monthly benefit by 30%—giving you 70% of your FRA benefit for life
                  (plus annual COLAs).
                </p>
              </details>
              <details>
                <summary>Do delayed retirement credits continue past age 70?</summary>
                <p>
                  No. Delayed retirement credits stop accruing at age 70, so there is no benefit to
                  waiting past 70 to claim Social Security retirement benefits.
                </p>
              </details>
              <details>
                <summary>How does COLA affect the break-even comparison?</summary>
                <p>
                  Social Security Cost-of-Living Adjustments apply to your underlying benefit base
                  even if you delay claiming, so higher COLA rates preserve the relative percentage
                  advantage of delaying while increasing nominal dollar totals.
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
              <p>Explore Retirement, 401(k), IRA, Roth IRA, and Savings calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your Social Security inputs are calculated in this
          browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
