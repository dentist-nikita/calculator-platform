import type { Metadata } from "next";
import Link from "next/link";
import { SpeedCalculator } from "@/components/speed-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Speed Calculator" },
  description:
    "Solve for speed (v = d / t), distance (d = v × t), or travel time (t = d / v) across mph, km/h, m/s, knots, and ft/s.",
  alternates: { canonical: "/speed-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Speed Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Solve speed, distance, or travel time with instant conversions across mph, km/h, m/s, and knots.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function SpeedCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/other-calculator.html">Other Calculators</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Speed Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Speed Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="speed-calculator.html"
        mobileRailAtContentBreak>
        <SpeedCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Average speed, distance, and travel time</h2>
            <p>
              Select whether you want to solve for speed, distance, or travel time. All inputs are
              converted to SI meters and seconds before computing and formatting every speed unit.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Core Motion Equations</h3>
                  <p>Relates average speed (v), total distance (d), and elapsed time (t):</p>
                  <code>v = d ÷ t · d = v × t · t = d ÷ v</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Exact Unit Definitions</h3>
                  <p>Anchored to international length and time standards:</p>
                  <code>1 mph = 1.609344 km/h · 1 knot = 1.852 km/h (1 nmi/hr)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>120 miles in 2 hours</h2>
              <div className="example-equation">
                <span>d = 120 mi · t = 2 hr (7,200 s)</span>
                <span>v = 120 ÷ 2 = 60 mph</span>
                <strong>60 mph (96.56 km/h · 26.82 m/s)</strong>
              </div>
              <p>
                Traveling 120 miles in 2 hours corresponds to an average speed of 60 mph, or 96.56
                km/h.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Distance, speed, and total elapsed time must be greater than zero.</li>
                <li>Calculates constant or average speed without acceleration phases.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="speed-calculator.html" />

        <section className="seo-guide" aria-labelledby="speed-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">SPEED &amp; PACE GUIDE</p>
            <h2 id="speed-guide-heading">
              Converting between mph, km/h, m/s, and nautical knots
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related calculators</h3>
            <p>
              For general length and unit conversions, use our{" "}
              <Link href="/conversion-calculator.html">Conversion Calculator</Link>. For running pace
              splits, visit the <Link href="/pace-calculator.html">Pace Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How do I convert km/h to m/s?</summary>
                <p>
                  Divide km/h by 3.6 (because 1 km = 1,000 m and 1 hour = 3,600 s). For example,
                  108 km/h ÷ 3.6 = 30 m/s.
                </p>
              </details>
              <details>
                <summary>What is a knot?</summary>
                <p>
                  One knot equals one international nautical mile per hour, which is exactly 1.852
                  km/h (~1.15078 mph), used in aviation and maritime navigation.
                </p>
              </details>
              <details>
                <summary>Can I enter minutes and seconds above 59?</summary>
                <p>
                  Yes. Total time is summed as <code>hours × 3600 + minutes × 60 + seconds</code>, so
                  entering 90 minutes works identically to 1 hour 30 minutes.
                </p>
              </details>
              <details>
                <summary>Is any travel data stored?</summary>
                <p>
                  No. Everything is computed locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
