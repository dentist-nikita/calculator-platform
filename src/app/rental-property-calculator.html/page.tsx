import type { Metadata } from "next";
import Link from "next/link";
import { RentalPropertyCalculator } from "@/components/rental-property-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Rental Property Calculator" },
  description:
    "Analyze rental property investments with monthly cash flow, Net Operating Income (NOI), Cap Rate, Cash-on-Cash Return, Internal Rate of Return (IRR), and a multi-year equity projection.",
  alternates: { canonical: "/rental-property-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Rental Property Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "US rental property investment calculator estimating NOI, cap rate, cash-on-cash return, multi-year cash flow, equity growth, and IRR.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function RentalPropertyCalculatorPage() {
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
        <span aria-current="page">Rental Property Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Rental Property Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="rental-property-calculator.html"
        mobileRailAtContentBreak>
        <RentalPropertyCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Rental property return &amp; cash flow formulas</h2>
            <p>
              Evaluating a buy-and-hold rental property requires separating{" "}
              <strong>operating performance (NOI and Cap Rate)</strong> from{" "}
              <strong>financing leverage (Cash-on-Cash Return and IRR)</strong>.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Net Operating Income (NOI) &amp; Cap Rate</h3>
                  <p>
                    Subtract vacancy and operating expenses (taxes, insurance, maintenance, HOA,
                    management) from gross rent—excluding mortgage payments:
                  </p>
                  <code>Cap Rate = NOI ÷ Purchase Price (or ARV)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Cash Flow &amp; Cash-on-Cash Return</h3>
                  <p>
                    Subtract annual mortgage P&amp;I from NOI to find pre-tax cash flow, then
                    divide by total upfront cash invested:
                  </p>
                  <code>Cash-on-Cash = Annual Cash Flow ÷ Total Initial Cash</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Internal Rate of Return (IRR)</h3>
                  <p>
                    IRR is the annualized discount rate that sets the Net Present Value of your
                    initial cash outlay, annual cash flows, and net sale proceeds at exit equal to
                    zero.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>$200,000 purchase · $2,000/mo rent · 20% down</h2>
              <div className="example-equation">
                <span>$46,000 initial cash · 6% 30-yr loan</span>
                <span>Year 1 NOI: $16,100 · Cap Rate: 8.05%</span>
                <strong>Cash Flow: $382.38/mo · 9.98% CoC</strong>
              </div>
              <p>
                With 3% annual rent, expense, and value growth over 20 years (8% selling cost),
                the projected pre-tax IRR exceeds 13%.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Models pre-tax cash flow; federal/state income taxes, depreciation deductions, and capital gains are excluded.</li>
                <li>Assumes constant mortgage rate and steady annual rent, expense, and appreciation growth.</li>
                <li>Does not model major capital expenditures (CapEx) beyond your annual maintenance budget.</li>
                <li>Planning estimate only, not investment or tax advice.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="rental-property-calculator.html" />

        <section className="seo-guide" aria-labelledby="rp-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">REAL ESTATE INVESTING GUIDE</p>
            <h2 id="rp-guide-heading">Interpreting Cap Rate, Cash-on-Cash Return, and IRR</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing leveraged vs. all-cash returns</h3>
            <p>
              Capitalization Rate measures a property&apos;s unleveraged yield as if purchased in
              cash, making it ideal for comparing deals across neighborhoods. Cash-on-Cash Return
              and IRR incorporate your mortgage terms and appreciation over time. You can also
              explore residential financing with our{" "}
              <Link href="/mortgage-calculator.html">Mortgage Calculator</Link> or compare owning
              versus renting personally with our{" "}
              <Link href="/rent-vs-buy-calculator.html">Rent vs. Buy Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is a good Cap Rate for a rental property?</summary>
                <p>
                  Cap rates vary widely by market and property class—often 4%–6% in high-appreciation
                  coastal metros and 7%–10%+ in cash-flow markets—and must be weighed against local
                  risk and financing costs.
                </p>
              </details>
              <details>
                <summary>Why is mortgage payment excluded from NOI and Cap Rate?</summary>
                <p>
                  NOI measures the property&apos;s operating profitability independent of how the
                  buyer finances it, allowing apples-to-apples comparisons between properties.
                </p>
              </details>
              <details>
                <summary>What is the difference between Cash-on-Cash Return and IRR?</summary>
                <p>
                  Cash-on-Cash Return looks only at Year 1 pre-tax cash flow divided by upfront cash,
                  while IRR accounts for multi-year rent growth, mortgage principal paydown,
                  property appreciation, and net proceeds when you sell.
                </p>
              </details>
              <details>
                <summary>Are my rental property inputs saved anywhere?</summary>
                <p>
                  No. All calculations run strictly inside your browser and are never sent to any
                  server.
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
              <p>Browse real estate, mortgage, refinance, ROI, and investment calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your rental property inputs are calculated in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
