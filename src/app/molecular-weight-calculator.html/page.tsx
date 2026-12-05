import type { Metadata } from "next";
import Link from "next/link";
import { MolecularWeightCalculator } from "@/components/molecular-weight-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Molecular Weight Calculator" },
  description:
    "Calculate molecular weight (molar mass in g/mol) and elemental mass percentage for any chemical formula using IUPAC standard atomic weights.",
  alternates: { canonical: "/molecular-weight-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Molecular Weight Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Chemical formula molar mass and elemental composition calculator using IUPAC atomic weights.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MolecularWeightCalculatorPage() {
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
        <span aria-current="page">Molecular Weight Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Molecular Weight Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="molecular-weight-calculator.html"
        mobileRailAtContentBreak>
        <MolecularWeightCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>IUPAC atomic weights &amp; formula parsing</h2>
            <p>
              Enter any valid chemical formula—including parentheses, brackets, and hydrate dots
              (e.g., <code>Ca(OH)2</code> or <code>CuSO4.5H2O</code>)—to compute total molar mass
              and elemental mass percent.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Elemental Summation</h3>
                  <p>Multiplies each element&apos;s IUPAC standard atomic weight by its atom count:</p>
                  <code>M_w = Σ (count_i × atomic_weight_i)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Parentheses &amp; Hydrates</h3>
                  <p>
                    Nested groups multiply inner atom counts, and hydrate separators add water or
                    adduct units:
                  </p>
                  <code>Ca(OH)2 → 1 Ca + 2 O + 2 H = 74.093 g/mol</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>Glucose (C6H12O6)</h2>
              <div className="example-equation">
                <span>6 × C (12.011) = 72.066 g/mol (40.00%)</span>
                <span>12 × H (1.008) = 12.096 g/mol (6.71%)</span>
                <span>6 × O (15.999) = 95.994 g/mol (53.29%)</span>
                <strong>Total = 180.156 g/mol</strong>
              </div>
              <p>
                Summing 6 carbon, 12 hydrogen, and 6 oxygen atoms gives glucose a molar mass of
                180.156 g/mol.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Element symbols are case-sensitive (e.g., Co is Cobalt, CO is Carbon + Oxygen).</li>
                <li>Formulas are bounded to 32 characters and 8 levels of parentheses nesting.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="molecular-weight-calculator.html" />

        <section className="seo-guide" aria-labelledby="mw-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MOLAR MASS GUIDE</p>
            <h2 id="mw-guide-heading">
              Using molar mass in solution stoichiometry
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Related chemistry calculators</h3>
            <p>
              Once you have your compound&apos;s molar mass, plug it directly into our{" "}
              <Link href="/molarity-calculator.html">Molarity Calculator</Link> to compute solution
              concentrations or required solute masses.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why are element symbols case-sensitive?</summary>
                <p>
                  In chemical notation, capitalization distinguishes elements from compounds:
                  <code>Co</code> is Cobalt (58.933 g/mol), whereas <code>CO</code> is Carbon
                  Monoxide (28.010 g/mol).
                </p>
              </details>
              <details>
                <summary>How do I enter a hydrate like copper sulfate pentahydrate?</summary>
                <p>
                  Use a period, middle dot, or asterisk before the hydrate coefficient, such as{" "}
                  <code>CuSO4.5H2O</code> or <code>CuSO4·5H2O</code>.
                </p>
              </details>
              <details>
                <summary>What is the difference between molecular weight and molar mass?</summary>
                <p>
                  Numerically they are identical for standard chemical formulas: molecular weight is
                  expressed in unified atomic mass units (u or Da), while molar mass is expressed in
                  grams per mole (g/mol).
                </p>
              </details>
              <details>
                <summary>Is any formula data sent to a server?</summary>
                <p>
                  No. The formula parser runs 100% locally in your browser.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
