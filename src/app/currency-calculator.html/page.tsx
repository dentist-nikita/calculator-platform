import type { Metadata } from "next";
import Link from "next/link";
import { CurrencyCalculator } from "@/components/currency-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Currency Calculator" },
  description:
    "Convert major world currencies using documented reference exchange rates with rate-date disclosure or enter a custom exchange rate for deterministic offline calculations.",
  alternates: { canonical: "/currency-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Currency Calculator",
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  description:
    "World currency converter supporting documented mid-market reference rates and custom offline exchange rate overrides.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function CurrencyCalculatorPage() {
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
        <span aria-current="page">Currency Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Currency Calculator</h1>
      <PageAdRailLayout categoryId="financial" currentPath="currency-calculator.html"
        mobileRailAtContentBreak>
        <CurrencyCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Cross-currency &amp; custom exchange rate math</h2>
            <p>
              Currency conversion multiplies your source amount by the exchange rate between the
              source currency and target currency. Reference mode derives cross-rates through a
              consistent USD base snapshot, while Custom Rate mode applies your exact quoted rate.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Reference Cross-Rate</h3>
                  <p>
                    Using documented USD-per-unit reference rates for both currencies:
                  </p>
                  <code>Rate (From → To) = Rate(To per USD) ÷ Rate(From per USD)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Converted Amount &amp; Inverse</h3>
                  <p>
                    Multiply the input amount by the effective rate, and compute the inverse quote
                    to see how much source currency buys 1 unit of target currency:
                  </p>
                  <code>Converted = Amount × Rate · Inverse = 1 ÷ Rate</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Custom Rate Override</h3>
                  <p>
                    Switch to <strong>Custom Rate</strong> to enter a bank, credit card, or wire
                    quote (including any spread or markup) for 100% deterministic offline math.
                  </p>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>100 USD → EUR (Reference 2026-01-15)</h2>
              <div className="example-equation">
                <span>100 USD × 0.9210 EUR/USD</span>
                <span>Inverse: 1 EUR = 1.0858 USD</span>
                <strong>= 92.10 EUR</strong>
              </div>
              <p>
                If your card issuer quotes a custom rate of 0.9050 EUR/USD after fees, switching to
                Custom Rate mode gives 90.50 EUR.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Reference rates are an indicative snapshot dated January 15, 2026 (not live market feeds).</li>
                <li>Does not automatically include bank wire fees, ATM surcharges, or card foreign-transaction fees.</li>
                <li>Supports 16 major global currencies in Reference mode and any currency pair in Custom Rate mode.</li>
                <li>All conversions run locally in your browser with no external API calls.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="financial" currentPath="currency-calculator.html" />

        <section className="seo-guide" aria-labelledby="currency-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">FOREIGN EXCHANGE GUIDE</p>
            <h2 id="currency-guide-heading">Mid-market rates vs. retail bank quotes</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why bank and card rates differ from mid-market rates</h3>
            <p>
              The mid-market rate is the midpoint between global buy and sell prices. Retail banks,
              airport kiosks, and payment networks typically add a spread (1%–5%) plus flat transfer
              fees. Use <strong>Custom Rate</strong> mode to test the exact net rate your provider
              offers.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Comparing purchasing power over time</h3>
            <p>
              Exchange rates compare two currencies at a single point in time, whereas inflation
              measures purchasing power changes within a currency over time. To adjust US dollar
              amounts across years, try our{" "}
              <Link href="/inflation-calculator.html">Inflation Calculator</Link>, or calculate
              transaction markups with our{" "}
              <Link href="/sales-tax-calculator.html">Sales Tax Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why does this calculator use documented reference rates instead of live feeds?</summary>
                <p>
                  Documented reference rates with an explicit effective date keep every calculation
                  fast, private, and 100% deterministic offline without third-party API tracking.
                </p>
              </details>
              <details>
                <summary>How do I convert using today&apos;s exact bank quote?</summary>
                <p>
                  Select <strong>Custom Rate</strong> at the top of the calculator and enter the
                  quoted exchange rate for 1 unit of your source currency.
                </p>
              </details>
              <details>
                <summary>Why are JPY and KRW shown without decimal places?</summary>
                <p>
                  Japanese Yen (JPY) and South Korean Won (KRW) are zero-decimal currencies in
                  standard retail pricing, so results are formatted to whole units.
                </p>
              </details>
              <details>
                <summary>How do I reverse the conversion direction?</summary>
                <p>
                  Click the <strong>Swap ⇄</strong> button next to From Currency to immediately
                  switch the source and target currencies.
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
              <p>Browse currency, inflation, tax, mortgage, and investment calculators.</p>
            </div>
            <Link href="/financial-calculator.html" aria-label="Browse financial calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your currency conversions are calculated in this browser and are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
