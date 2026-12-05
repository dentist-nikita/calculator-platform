import type { Metadata } from "next";
import Link from "next/link";
import { MolarityCalculator } from "@/components/molarity-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Molarity Calculator" },
  description:
    "Solve for molarity (C = n / V), solute mass, solution volume, or molar mass with instant conversions across M, mM, μM, nM, g, mg, L, and mL.",
  alternates: { canonical: "/molarity-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Molarity Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Chemistry solution calculator for molarity, solute mass, solution volume, and molar mass.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MolarityCalculatorPage() {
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
        <span aria-current="page">Molarity Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Molarity Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="molarity-calculator.html"
        mobileRailAtContentBreak>
        <MolarityCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Molar concentration &amp; stoichiometry</h2>
            <p>
              Molarity (M) expresses solution concentration as moles of solute per liter of total
              solution. Choose which variable to solve for and mix any supported mass, volume, or
              concentration units.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Molarity Formula</h3>
                  <p>Convert solute mass to moles using molar mass, then divide by volume:</p>
                  <code>n = m ÷ M_w · C = n ÷ V = m ÷ (M_w × V)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Solving for Mass or Volume</h3>
                  <p>Rearrange the equation for benchtop solution preparation:</p>
                  <code>m = C × V × M_w · V = m ÷ (C × M_w)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>58.44 g NaCl in 1 L solution</h2>
              <div className="example-equation">
                <span>n = 58.44 g ÷ 58.44 g/mol = 1.000 mol</span>
                <span>C = 1.000 mol ÷ 1.000 L</span>
                <strong>1.000 M (1,000 mM)</strong>
              </div>
              <p>
                Dissolving 58.44 grams of sodium chloride (molar mass 58.44 g/mol) to a final
                solution volume of 1 liter yields a 1.000 M solution.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>All inputs must be positive finite numbers up to 1e15.</li>
                <li>Volume refers to total final solution volume, not pure solvent volume.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="molarity-calculator.html" />

        <section className="seo-guide" aria-labelledby="molarity-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">CHEMISTRY SOLUTION GUIDE</p>
            <h2 id="molarity-guide-heading">
              Finding molar mass first and preparing accurate molar solutions
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related chemistry &amp; unit tools</h3>
            <p>
              Don&apos;t know your solute&apos;s molar mass? Compute it from any chemical formula
              with our{" "}
              <Link href="/molecular-weight-calculator.html">Molecular Weight Calculator</Link>. For
              solution density or mass conversions, visit the{" "}
              <Link href="/density-calculator.html">Density Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>What is the difference between molarity (M) and molality (m)?</summary>
                <p>
                  Molarity is moles of solute per liter of total solution (mol/L), which varies
                  slightly with temperature. Molality is moles of solute per kilogram of solvent
                  (mol/kg).
                </p>
              </details>
              <details>
                <summary>How do I prepare a 10 mM solution?</summary>
                <p>
                  Select &quot;Solve Mass (m)&quot;, enter your target volume (e.g., 500 mL), set
                  concentration to 10 mM, and enter your solute&apos;s molar mass to get the exact
                  mass to weigh out.
                </p>
              </details>
              <details>
                <summary>Does 1 M equal 1,000 mM?</summary>
                <p>
                  Yes. 1 M = 1,000 mM (millimolar) = 1,000,000 μM (micromolar) = 1,000 mol/m³.
                </p>
              </details>
              <details>
                <summary>Are my lab formulas stored anywhere?</summary>
                <p>
                  No. All calculations run 100% locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
