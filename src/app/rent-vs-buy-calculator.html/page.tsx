import type { Metadata } from "next";
import Link from "next/link";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";
import { RentVsBuyCalculator } from "@/components/rent-vs-buy-calculator";

export const metadata: Metadata = {
  title: { absolute: "Rent vs. Buy Calculator" },
  description:
    "Compare the long-term net wealth of buying a home versus renting and investing the difference, including closing costs, taxes, maintenance, appreciation, and break-even year.",
  alternates: { canonical: "/rent-vs-buy-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rent vs. Buy Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "Comprehensive rent vs. buy financial model comparing home equity after selling costs against an invested renter portfolio over a customizable holding period.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RentVsBuyCalculatorPage() {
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
        <span aria-current="page">Rent vs. Buy Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Rent vs. Buy Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="rent-vs-buy-calculator.html"
        mobileRailAtContentBreak>
        <RentVsBuyCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Comparing net wealth, not just monthly payments</h2>
            <p>
              Comparing a monthly mortgage payment directly to monthly rent misses equity buildup,
              upfront closing costs, maintenance, tax deductions, and the opportunity cost of your
              down payment. This model tracks both paths year by year to find your true net-wealth
              break-even point.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Buying Cash Flows &amp; Equity</h3>
                  <p>
                    Buying starts with your down payment plus buyer closing costs. Each year
                    includes amortized mortgage P&amp;I, escalating property taxes, insurance, HOA,
                    and maintenance, offset by any US itemized tax savings above the standard
                    deduction. Buyer net wealth equals appreciated home value minus selling costs
                    and remaining loan balance.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Renting &amp; Opportunity Cost</h3>
                  <p>
                    The renter invests the initial down-payment-and-closing cash (less upfront rent
                    fees and refundable security deposit) at your expected investment return, and
                    adds or withdraws the annual cash-flow difference between buying and renting.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Break-Even Horizon</h3>
                  <p>
                    Net Advantage of Buying equals <code>Buyer Net Wealth − Renter Net Wealth</code>
                    . The break-even year is the first year this advantage turns positive.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$500,000 home vs. $3,000/mo rent</h2>
              <div className="example-equation">
                <span>20% down · 7.125% APR</span>
                <span>3% appreciation · 5% invest</span>
                <strong>Year 1: Renting ahead</strong>
              </div>
              <p>
                In Year 1, 2% buying closing costs ($10,000) and 7% selling closing costs create
                significant transaction friction, keeping renting ahead early on. Over a longer
                stay, fixed mortgage payments, principal paydown, and rising rents steadily narrow
                the gap.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>US federal itemized tax savings model uses a $10,000 SALT cap and standard deduction by filing status.</li>
                <li>Assumes the renter consistently invests the down payment and annual cash-flow savings.</li>
                <li>Does not model PMI for down payments under 20% or capital gains taxes on investments.</li>
                <li>All calculations run locally in your browser; no personal data is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="rent-vs-buy-calculator.html" />

        <section className="seo-guide" aria-labelledby="rvb-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">RENT VS. BUY GUIDE</p>
            <h2 id="rvb-guide-heading">Key drivers that tip the rent vs. buy decision</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why your planned stay (holding period) matters most</h3>
            <p>
              Buying a home carries high upfront and exit transaction costs—typically 2% to 4% when
              buying and 6% to 8% when selling. Over a short 1- to 3-year stay, those friction costs
              almost always outweigh early principal paydown and appreciation. Extending your{" "}
              <strong>Planned Stay (Years)</strong> spreads transaction costs over more years while
              compounding home equity and avoiding annual rent increases.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Home appreciation vs. investment return</h3>
            <p>
              Because a mortgage uses leverage (for example, 20% down controls 100% of the home
              value), even modest <strong>Home Appreciation</strong> can produce large percentage
              gains on your initial equity. Conversely, if mortgage rates are high and your{" "}
              <strong>Investment Return</strong> on liquid assets is strong, renting and investing
              the cash-flow difference can remain competitive for many years.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Check affordability, mortgage payments, and DTI</h3>
            <p>
              If the comparison favors buying, verify what price fits your income with our{" "}
              <Link href="/house-affordability-calculator.html">House Affordability Calculator</Link>
              , inspect monthly escrow details in the{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link>, or review your
              borrowing profile in the{" "}
              <Link href="/debt-ratio-calculator.html">Debt-to-Income Ratio Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is buying more expensive in the first few years?</summary>
                <p>
                  Early years combine non-recoverable buying closing costs, potential selling
                  commissions if you move early, and mortgage payments that are mostly interest.
                  Over time, principal amortization accelerates and rent inflation compounds.
                </p>
              </details>
              <details>
                <summary>How does the calculator handle mortgage interest tax deductions?</summary>
                <p>
                  Each year, it compares your mortgage interest plus property taxes (capped at
                  $10,000 under SALT rules) against the standard deduction for your selected{" "}
                  <strong>Tax Filing Status</strong>. Only the amount exceeding the standard
                  deduction generates tax savings at your marginal rate.
                </p>
              </details>
              <details>
                <summary>What does &ldquo;Break-Even Year: Beyond horizon&rdquo; mean?</summary>
                <p>
                  It means that under your current interest rate, rent, appreciation, and investment
                  return assumptions, renting and investing leaves you with higher net wealth across
                  the entire displayed schedule.
                </p>
              </details>
              <details>
                <summary>What should I include in Maintenance (%/yr)?</summary>
                <p>
                  A common rule of thumb is 1% to 1.5% of the home&apos;s value per year to cover
                  routine upkeep plus long-term capital replacements such as roofs, HVAC systems,
                  and appliances.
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
              <p>Browse mortgage, house affordability, refinance, DTI, and amortization tools.</p>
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
