import type { Metadata } from "next";
import Link from "next/link";
import { EstateTaxCalculator } from "@/components/estate-tax-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Estate Tax Calculator" },
  description:
    "Estimate US federal estate tax for 2025 ($13.99M exemption) and 2026 ($15M exemption) from gross assets, debts, charitable deductions, and lifetime taxable gifts.",
  alternates: { canonical: "/estate-tax-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Estate Tax Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US federal estate tax estimator using IRS Form 706 and IRC § 2001(c) progressive rates with 2025 ($13.99M) and 2026 ($15M) exemption thresholds.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function EstateTaxCalculatorPage() {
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
        <span aria-current="page">Estate Tax Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Estate Tax Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="estate-tax-calculator.html"
        mobileRailAtContentBreak>
        <EstateTaxCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How federal estate tax is calculated (IRS Form 706)</h2>
            <p>
              The federal estate tax applies to the transfer of a decedent&apos;s property at death
              when the combined taxable estate and prior lifetime taxable gifts exceed the
              applicable federal basic exclusion amount—$13,990,000 in 2025 and $15,000,000 in
              2026.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Gross Estate Valuation</h3>
                  <p>
                    Sum the fair market value of all assets at death: real estate, investments,
                    cash accounts, retirement plans, life insurance owned by the decedent, vehicles,
                    and other property.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Taxable Estate &amp; Lifetime Gifts</h3>
                  <p>
                    Subtract allowable deductions—debts, mortgages, funeral and administration
                    costs, charitable bequests, and state estate taxes—to get the{" "}
                    <code>Taxable Estate</code>, then add <code>Lifetime Taxable Gifts</code> to
                    determine the unified <code>Tax Base</code>.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Unified Rate Schedule &amp; Applicable Credit</h3>
                  <p>
                    Apply the IRC § 2001(c) progressive schedule (18% to 40% above $1M) to the tax
                    base and subtract the unified credit equal to the tentative tax on the{" "}
                    <code>$13.99M</code> (2025) or <code>$15.00M</code> (2026) exemption:
                  </p>
                  <code>Estimated Tax = max(0, TentativeTax(Tax Base) − TentativeTax(Exemption))</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$18M gross estate · 2026 ($15M exemption)</h2>
              <div className="example-equation">
                <span>$18.0M gross − $1.0M deductions = $17.0M taxable</span>
                <span>+$1.0M lifetime gifts = $18.0M tax base</span>
                <strong>($18.0M − $15.0M) × 40% = $1,200,000</strong>
              </div>
              <p>
                Under the 2026 $15,000,000 exemption, the $3,000,000 excess above the threshold is
                taxed at the 40% top marginal rate, resulting in $1,200,000 in estimated federal
                estate tax.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions, sources &amp; limits</h2>
              <ul>
                <li>
                  <strong>Primary sources:</strong> IRS Form 706, IRC § 2001(c), IRS Rev. Proc.
                  2024-40 (2025: $13.99M), and 2026 federal basic exclusion ($15.00M).
                </li>
                <li>Models a single individual&apos;s estate without spousal portability (DSUE) or marital deduction.</li>
                <li>Does not compute state-level estate or inheritance tax brackets automatically.</li>
                <li>
                  <strong>Disclaimer:</strong> Estimate only—not tax, financial, or legal advice.
                  Consult a qualified estate attorney or CPA.
                </li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="estate-tax-calculator.html" />

        <section className="seo-guide" aria-labelledby="estate-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">ESTATE PLANNING GUIDE</p>
            <h2 id="estate-guide-heading">Understanding federal estate tax exemptions and deductions</h2>
          </div>

          <div className="seo-guide__section">
            <h3>2025 vs. 2026 federal estate tax exemption</h3>
            <p>
              For decedents passing away in 2025, the federal basic exclusion amount is{" "}
              <strong>$13,990,000</strong> per person ($27,980,000 for married couples electing
              portability). Beginning in 2026, the federal exemption increases to{" "}
              <strong>$15,000,000</strong> per individual. Estates below the applicable threshold
              owe $0 in federal estate tax, though an estate tax return (Form 706) may still be
              filed to elect portability for a surviving spouse.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>How lifetime taxable gifts affect your exemption</h3>
            <p>
              The federal estate and gift tax share a unified exemption. Annual exclusion gifts
              ($19,000 per recipient in 2025/2026) do not reduce your lifetime exemption, but gifts
              exceeding the annual exclusion—entered in <strong>Lifetime Taxable Gifts ($)</strong>—use
              up part of your unified credit and are added back to your taxable estate when
              calculating final estate tax.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Deductions that reduce the taxable estate</h3>
            <p>
              Enforceable <strong>Debts &amp; Mortgages</strong>,{" "}
              <strong>Funeral &amp; Admin Expenses</strong>,{" "}
              <strong>Charitable Bequests</strong>, and <strong>State Estate Taxes</strong> reduce
              your gross estate dollar-for-dollar before applying the exemption. For broader
              retirement and tax planning, explore our{" "}
              <Link href="/income-tax-calculator.html">Income Tax Calculator</Link>,{" "}
              <Link href="/retirement-calculator.html">Retirement Calculator</Link>, or{" "}
              <Link href="/401k-calculator.html">401(k) Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the federal estate tax rate in 2025 and 2026?</summary>
                <p>
                  While IRC § 2001(c) lists progressive brackets from 18% to 40%, the unified
                  credit shelters the entire exemption amount ($13.99M in 2025, $15M in 2026),
                  which is well above the $1M top bracket threshold. As a result, any taxable
                  amount above the exemption is effectively taxed at a flat 40% marginal rate.
                </p>
              </details>
              <details>
                <summary>Are life insurance proceeds included in my taxable estate?</summary>
                <p>
                  Yes, if the decedent owned the policy or retained incidents of ownership at death.
                  Policies owned by an irrevocable life insurance trust (ILIT) are generally
                  excluded from the gross estate.
                </p>
              </details>
              <details>
                <summary>What is the difference between estate tax and inheritance tax?</summary>
                <p>
                  An estate tax is levied on the total net value of the deceased person&apos;s
                  estate before distribution, whereas an inheritance tax is paid by individual
                  beneficiaries in the handful of states that impose one.
                </p>
              </details>
              <details>
                <summary>Does a surviving spouse pay federal estate tax?</summary>
                <p>
                  Assets left directly to a US-citizen surviving spouse generally qualify for the
                  unlimited marital deduction, deferring federal estate tax until the surviving
                  spouse&apos;s death.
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
              <p>Browse tax, retirement, investment, and loan calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your asset and estate figures are calculated locally in
          this browser and are never transmitted to any server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
