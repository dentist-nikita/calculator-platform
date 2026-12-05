import type { Metadata } from "next";
import Link from "next/link";
import { DistanceCalculator } from "@/components/distance-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Distance Calculator" },
  description:
    "Calculate 2D and 3D Euclidean coordinate distance with midpoint, or Earth great-circle distance and bearing from latitude and longitude using the Haversine formula.",
  alternates: { canonical: "/distance-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Distance Calculator",
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  description:
    "Compute 2D Euclidean distance, 3D Euclidean distance, and Haversine lat/long great-circle distance.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function DistanceCalculatorPage() {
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
        <span aria-current="page">Distance Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Distance Calculator</h1>
      <PageAdRailLayout categoryId="math" currentPath="distance-calculator.html"
        mobileRailAtContentBreak>
        <DistanceCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Euclidean coordinate &amp; Haversine Earth formulas</h2>
            <p>
              Choose between flat Cartesian coordinates (2D or 3D) and spherical Earth coordinates
              (latitude and longitude in decimal degrees).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>2D &amp; 3D Euclidean Distance</h3>
                  <p>Straight-line distance between two Cartesian points:</p>
                  <code>d₂D = √((x₂−x₁)² + (y₂−y₁)²) · d₃D = √(Δx² + Δy² + Δz²)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Haversine Great-Circle Distance</h3>
                  <p>Shortest surface path on a sphere of radius R = 6,371.0088 km:</p>
                  <code>a = sin²(Δφ/2) + cos(φ₁)·cos(φ₂)·sin²(Δλ/2) · d = 2R·atan2(√a, √(1−a))</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Unit Conversions</h3>
                  <p>Geographic distances use exact NIST SP 811 conversion factors:</p>
                  <code>1 statute mi = 1.609344 km · 1 nautical mi = 1.852 km</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>2D Points (1, 1) and (4, 5)</h2>
              <div className="example-equation">
                <span>Δx = 4 − 1 = 3 · Δy = 5 − 1 = 4</span>
                <span>d = √(3² + 4²) = √25 = 5</span>
                <strong>Midpoint: (2.5, 3)</strong>
              </div>
              <p>
                The Euclidean distance between (1, 1) and (4, 5) is 5 units, and the midpoint is
                (2.5, 3).
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Latitude must be in [-90°, 90°]; longitude must be in [-180°, 180°].</li>
                <li>Haversine uses the IUGG mean Earth radius (6,371.0088 km) as a sphere.</li>
                <li>Road/driving routes and terrain elevation are not included in great-circle distance.</li>
                <li>All calculations run locally in your browser; nothing is transmitted.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="math" currentPath="distance-calculator.html" />

        <section className="seo-guide" aria-labelledby="distance-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">DISTANCE CALCULATION GUIDE</p>
            <h2 id="distance-guide-heading">
              When to use Euclidean distance vs. Haversine great-circle distance
            </h2>
          </div>

          <div className="seo-guide__section">
            <h3>Flat planes vs. Earth&apos;s curvature</h3>
            <p>
              For engineering drawings, CAD grids, or classroom algebra, 2D and 3D Euclidean
              distance gives the exact straight-line length. If you also need the line&apos;s slope
              and equation, use our <Link href="/slope-calculator.html">Slope Calculator</Link>. For
              cities, airports, or GPS coordinates across the globe, Earth&apos;s curvature matters—use
              Lat / Long mode to compute great-circle distance in kilometers, statute miles, and
              nautical miles.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How accurate is the Haversine formula?</summary>
                <p>
                  Because Earth is slightly oblate rather than a perfect sphere, the Haversine
                  formula with mean radius 6,371.0088 km is typically within 0.3%–0.5% of ellipsoidal
                  (WGS-84) geodesics.
                </p>
              </details>
              <details>
                <summary>How do I enter Southern or Western hemispheres?</summary>
                <p>
                  Use negative decimal degrees: South latitudes are negative (e.g., -33.8688 for
                  Sydney) and West longitudes are negative (e.g., -77.0366 for Washington, DC).
                </p>
              </details>
              <details>
                <summary>What is initial bearing?</summary>
                <p>
                  Initial bearing (0° = North, 90° = East, 180° = South, 270° = West) is the compass
                  heading at the starting point along the great-circle arc toward the destination.
                </p>
              </details>
              <details>
                <summary>Can 2D distance be negative?</summary>
                <p>
                  No. Because differences are squared before taking the square root, distance is
                  always zero (for identical points) or positive.
                </p>
              </details>
            </div>
          </div>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
