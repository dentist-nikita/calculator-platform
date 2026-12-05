import type { Metadata } from "next";
import Link from "next/link";
import { MatrixCalculator } from "@/components/matrix-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Matrix Calculator" },
  description:
    "Perform 2×2 and 3×3 matrix addition, subtraction, multiplication, determinant, transpose, and inverse calculations with instant singularity checks.",
  alternates: { canonical: "/matrix-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Matrix Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "2×2 and 3×3 matrix calculator supporting addition, subtraction, multiplication, determinant, transpose, and inverse.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function MatrixCalculatorPage() {
  return (
    <div className="page-shell inner-page calculator-page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/math">Math</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Matrix Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Matrix Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="matrix-calculator.html"
        mobileRailAtContentBreak>
        <MatrixCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Matrix operations, determinants &amp; inverses</h2>
            <p>
              A square <code>n × n</code> matrix represents a linear transformation. This tool
              evaluates element-wise sums/differences, row-by-column products, transposes,
              determinants, and adjugate inverses for <code>2 × 2</code> and <code>3 × 3</code>{" "}
              matrices.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Matrix multiplication (A × B)</h3>
                  <p>
                    Each entry <code>(AB)ᵢⱼ</code> is the dot product of row <code>i</code> of{" "}
                    <code>A</code> and column <code>j</code> of <code>B</code>. Note that{" "}
                    <code>A × B ≠ B × A</code> in general.
                  </p>
                  <code>(AB)ᵢⱼ = Σₖ Aᵢₖ · Bₖⱼ</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Determinant &amp; singularity</h3>
                  <p>
                    For a <code>2 × 2</code> matrix, <code>det(A) = ad − bc</code>. For a{" "}
                    <code>3 × 3</code> matrix, cofactor expansion computes the signed volume scale
                    factor. If <code>det(A) = 0</code>, the matrix is singular.
                  </p>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Matrix inverse (A⁻¹)</h3>
                  <p>
                    Whenever <code>det(A) ≠ 0</code>, the unique inverse satisfies{" "}
                    <code>A × A⁻¹ = I</code>:
                  </p>
                  <code>A⁻¹ = adj(A) ÷ det(A)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">QUICK EXAMPLE</p>
              <h2>2×2 Matrix Inverse</h2>
              <div className="example-equation">
                <span>A = [[4, 7], [2, 6]]</span>
                <span>det(A) = (4 × 6) − (7 × 2) = 10</span>
                <strong>A⁻¹ = (1/10) × [[6, −7], [−2, 4]] = [[0.6, −0.7], [−0.2, 0.4]]</strong>
              </div>
              <p>
                Multiplying <code>A × A⁻¹</code> yields the identity matrix{" "}
                <code>[[1, 0], [0, 1]]</code>.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports 2×2 and 3×3 square real-valued matrices.</li>
                <li>Each cell accepts finite real numbers between −10⁹ and 10⁹.</li>
                <li>Singular matrices (|det(A)| &lt; 10⁻¹²) cannot be inverted.</li>
                <li>Display values are rounded up to 6 decimal places.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="matrix-calculator.html" />

        <section className="seo-guide" aria-labelledby="matrix-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">MATRIX GUIDE</p>
            <h2 id="matrix-guide-heading">Determinants, transposes &amp; solving linear systems</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Why the determinant tells you if a matrix is invertible</h3>
            <p>
              Geometrically, <code>|det(A)|</code> measures how much a matrix scales area (in 2D) or
              volume (in 3D). When <code>det(A) = 0</code>, the transformation squashes space onto a
              line or plane, losing information—making it impossible to reverse the mapping with an
              inverse matrix <code>A⁻¹</code>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Matrix transpose (Aᵀ) and trace</h3>
            <p>
              The <strong>transpose</strong> swaps rows and columns (<code>(Aᵀ)ᵢⱼ = Aⱼᵢ</code>),
              while the <strong>trace</strong> sums the main diagonal entries (<code>tr(A) = Σ Aᵢᵢ</code>).
              Both properties appear throughout statistics, computer graphics, and physics.
            </p>
            <p>
              Need to solve a second-degree polynomial or round matrix outputs? Try our{" "}
              <Link href="/quadratic-formula-calculator.html">Quadratic Formula Calculator</Link> or{" "}
              <Link href="/rounding-calculator.html">Rounding Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why is matrix multiplication not commutative?</summary>
                <p>
                  Because <code>(A × B)ᵢⱼ</code> pairs rows of <code>A</code> with columns of{" "}
                  <code>B</code>, reversing the order pairs rows of <code>B</code> with columns of{" "}
                  <code>A</code>, which generally produces a different matrix.
                </p>
              </details>
              <details>
                <summary>What happens if I try to invert a matrix with determinant 0?</summary>
                <p>
                  Division by <code>det(A) = 0</code> is undefined. The calculator detects singular
                  matrices and displays an inline error explaining that no inverse exists.
                </p>
              </details>
              <details>
                <summary>Does transposing a matrix change its determinant?</summary>
                <p>
                  No. For every square matrix, <code>det(Aᵀ) = det(A)</code>.
                </p>
              </details>
              <details>
                <summary>Can I enter decimals or negative numbers in matrix cells?</summary>
                <p>
                  Yes. Every cell accepts positive or negative integers, decimals, and scientific
                  notation within <code>±1e9</code>.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related math tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ∑
            </span>
            <div>
              <strong>Math Calculators</strong>
              <p>Browse the math tools currently available.</p>
            </div>
            <Link href="/math" aria-label="Browse math calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated in this browser and are not
          sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
