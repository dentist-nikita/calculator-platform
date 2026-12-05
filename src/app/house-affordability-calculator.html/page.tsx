import type { Metadata } from "next";
import Link from "next/link";
import { HouseAffordabilityCalculator } from "@/components/house-affordability-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "House Affordability Calculator" },
  description:
    "Estimate how much house you can afford based on household income, DTI rules (Conventional 28/36, FHA 31/43, VA 41%), or a fixed monthly housing budget.",
  alternates: { canonical: "/house-affordability-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "House Affordability Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Home affordability calculator supporting income-based DTI underwriting rules (Conventional, FHA, VA, custom) and fixed monthly budget mode with taxes, insurance, and HOA.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function HouseAffordabilityCalculatorPage() {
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
        <span aria-current="page">House Affordability Calculator</span>
      </nav>

      <h1 className="calculator-page__title">House Affordability Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="house-affordability-calculator.html"
        mobileRailAtContentBreak>
        <HouseAffordabilityCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>How lenders and budgets determine home affordability</h2>
            <p>
              Home affordability depends on two constraints: your maximum monthly housing budget
              (set either by lender debt-to-income guidelines or your personal monthly target) and
              how much of that budget goes toward principal, interest, property taxes, insurance,
              and HOA dues.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Maximum Monthly Housing Budget</h3>
                  <p>
                    In <strong>Income &amp; DTI</strong> mode, your monthly budget is the lesser of
                    the front-end housing cap and the back-end total debt cap minus existing debts:
                  </p>
                  <code>B_max = min(Income/12 × Front%, Income/12 × Back% − Monthly Debt)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Principal, Interest &amp; Escrow Allocation</h3>
                  <p>
                    Property taxes, homeowners insurance, and HOA fees are subtracted from{" "}
                    <em>B_max</em> so that the remaining monthly cash flow supports your mortgage
                    principal and interest payment.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Solving for Home Price</h3>
                  <p>
                    Using your down payment (either a percentage of price or a fixed dollar sum),
                    loan term, and APR, the calculator solves directly for the maximum purchase
                    price and estimated 3% closing costs.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$120,000 income · 20% down · 7.125%</h2>
              <div className="example-equation">
                <span>$2,800/mo max (28% DTI)</span>
                <span>30 yr @ 7.125%</span>
                <strong>= $396,802 home</strong>
              </div>
              <p>
                With $0 monthly debt under the Conventional 28/36 rule, your maximum housing
                payment is $2,800/mo. Including 1.5% property tax and 0.5% insurance, that supports a
                $396,802 home with a $317,441 loan and $79,360 down payment.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Conventional (28/36), FHA (31/43), and VA (41%) presets reflect standard US guidelines.</li>
                <li>Closing costs are estimated at 3% of the affordable home price for cash-at-closing planning.</li>
                <li>Does not automatically add Private Mortgage Insurance (PMI) when down payment is below 20%.</li>
                <li>Calculations run locally in your browser; no income or debt figures are transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="house-affordability-calculator.html" />

        <section className="seo-guide" aria-labelledby="affordability-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">AFFORDABILITY GUIDE</p>
            <h2 id="affordability-guide-heading">Understanding DTI rules, down payments, and closing cash</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Conventional 28/36 vs. FHA 31/43 vs. VA 41% rules</h3>
            <p>
              Lenders evaluate both your <strong>front-end ratio</strong> (housing costs divided by
              gross monthly income) and your <strong>back-end ratio</strong> (housing plus all
              recurring debt divided by gross monthly income). Conventional loans traditionally target
              28% / 36%, FHA guidelines allow up to 31% / 43%, and VA underwriting focuses on a 41%
              total back-end threshold. Carrying significant auto, student, or credit card debt
              reduces the back-end cap and lowers your maximum home price.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Why property taxes, insurance, and HOA fees change your price ceiling</h3>
            <p>
              Two homes with the same purchase price can have very different monthly payments. A
              high property tax rate or monthly HOA fee consumes part of your monthly housing
              budget, leaving less room for mortgage principal and interest. Open the{" "}
              <strong>Property tax, homeowners insurance &amp; HOA fees</strong> section to tailor
              escrow costs to your target market.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Compare monthly payments, DTI, and renting</h3>
            <p>
              Once you have a target price range, inspect the full payment breakdown in our{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>, audit your total
              debt load with the{" "}
              <Link href="/debt-ratio-calculator.html">Debt-to-Income Ratio Calculator</Link>, or
              weigh long-term wealth against renting in the{" "}
              <Link href="/rent-vs-buy-calculator.html">Rent vs. Buy Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>When should I use Budget mode instead of Income &amp; DTI mode?</summary>
                <p>
                  Use <strong>Based on Monthly Budget</strong> when you already know the exact
                  monthly payment you feel comfortable spending—whether that is lower than what a
                  bank would approve or tailored to your take-home pay.
                </p>
              </details>
              <details>
                <summary>Can I enter a fixed dollar down payment instead of a percentage?</summary>
                <p>
                  Yes. Switch the dropdown next to <strong>Down Payment</strong> from{" "}
                  <strong>%</strong> to <strong>$</strong> to enter a specific cash amount saved
                  toward the purchase.
                </p>
              </details>
              <details>
                <summary>What does &ldquo;Cash Needed at Closing&rdquo; include?</summary>
                <p>
                  It combines your down payment with an estimated 3% buyer closing cost allowance
                  (for lender fees, title insurance, appraisal, and prepaid escrow reserves).
                </p>
              </details>
              <details>
                <summary>Why does my affordable home price drop to $0 when I add debt?</summary>
                <p>
                  If your existing monthly debt payments already exceed your back-end DTI limit
                  (for example, 36% of gross monthly income under Conventional rules), the remaining
                  allowable housing budget is $0 until debt is paid down or a higher DTI preset is
                  selected.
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
              <p>Browse mortgage, refinance, DTI, amortization, and rent vs. buy calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your financial inputs are calculated in this browser
          and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
