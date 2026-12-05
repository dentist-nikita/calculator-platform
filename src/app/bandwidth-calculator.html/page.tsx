import type { Metadata } from "next";
import Link from "next/link";
import { BandwidthCalculator } from "@/components/bandwidth-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "Bandwidth Calculator" },
  description:
    "Calculate file download or upload time, convert Mbps vs MB/s, compare SI decimal vs IEC binary units, and estimate 30-day monthly transfer capacity.",
  alternates: { canonical: "/bandwidth-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Bandwidth Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "Calculate file transfer time and monthly bandwidth capacity across SI decimal and IEC binary units.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function BandwidthCalculatorPage() {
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
        <span aria-current="page">Bandwidth Calculator</span>
      </nav>

      <h1 className="calculator-page__title">Bandwidth Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="bandwidth-calculator.html"
        mobileRailAtContentBreak>
        <BandwidthCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>Bits vs. bytes and SI vs. IEC data units</h2>
            <p>
              Network speeds are advertised in <strong>bits per second</strong> (Mbps, Gbps), while
              file sizes are measured in <strong>bytes</strong> (MB, GB). Because 1 byte equals 8
              bits, dividing Mbps by 8 gives the theoretical maximum speed in megabytes per second
              (MB/s).
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>SI Decimal vs. IEC Binary Prefixes</h3>
                  <p>
                    Storage and networking use base-10 SI prefixes (1 MB = 1,000,000 B), whereas
                    operating systems often report base-2 IEC sizes (1 MiB = 1,048,576 B):
                  </p>
                  <code>1 GB (SI) = 10⁹ B · 1 GiB (IEC) = 2³⁰ B ≈ 1.0737 GB</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Transfer Time Formula</h3>
                  <p>Convert file size to bits and divide by connection speed in bits/sec:</p>
                  <code>Time (s) = (File Size in Bytes × 8) ÷ Bandwidth (bits/s)</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>30-Day Monthly Transfer Capacity</h3>
                  <p>Multiply byte-per-second throughput by 2,592,000 seconds (30 days):</p>
                  <code>Monthly Bytes = (Bandwidth in bits/s ÷ 8) × 2,592,000</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>500 MB (SI) at 50 Mbps</h2>
              <div className="example-equation">
                <span>500 MB = 500,000,000 B = 4,000,000,000 bits</span>
                <span>4,000,000,000 ÷ 50,000,000 bits/s</span>
                <strong>80 seconds (1m 20s) · 6.25 MB/s</strong>
              </div>
              <p>
                A 50 Mbps line transfers 500 MB in 1 minute 20 seconds under ideal conditions.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Calculates theoretical line-rate transfer time without protocol overhead.</li>
                <li>Real-world TCP/IP, TLS, Wi-Fi, and server throttling typically add 5%–15% overhead.</li>
                <li>Explicitly separates SI (1000-based) and IEC (1024-based) file size units.</li>
                <li>All calculations run locally in your browser.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="bandwidth-calculator.html" />

        <section className="seo-guide" aria-labelledby="bandwidth-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">NETWORKING GUIDE</p>
            <h2 id="bandwidth-guide-heading">Why Mbps and MB/s differ by 8×</h2>
          </div>

          <div className="seo-guide__section">
            <h3>Capital B vs. lowercase b</h3>
            <p>
              A lowercase <strong>b</strong> (Mbps) stands for bits, while an uppercase{" "}
              <strong>B</strong> (MB/s) stands for bytes. A 100 Mbps internet plan delivers at most
              12.5 MB/s (or 11.92 MiB/s). If you are encoding payloads for web transfer, try our{" "}
              <Link href="/base64-encode-decode.html">Base64 Encode / Decode</Link> or{" "}
              <Link href="/url-encode-decode.html">URL Encode / Decode</Link> tools.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>How fast is 100 Mbps in MB/s?</summary>
                <p>
                  100 Mbps equals 12.5 MB/s in decimal SI units (100 ÷ 8), or about 11.92 MiB/s in
                  binary IEC units.
                </p>
              </details>
              <details>
                <summary>What is the difference between GB and GiB?</summary>
                <p>
                  1 GB (gigabyte, SI) is 1,000,000,000 bytes, while 1 GiB (gibibyte, IEC) is
                  1,073,741,824 bytes—about 7.37% larger.
                </p>
              </details>
              <details>
                <summary>Why are my actual downloads slower than this estimate?</summary>
                <p>
                  TCP/IP headers, Wi-Fi interference, router congestion, and remote server upload
                  limits reduce effective throughput below raw link speed.
                </p>
              </details>
              <details>
                <summary>How much data can a 1 Gbps connection transfer in a month?</summary>
                <p>
                  At 100% continuous utilization for 30 days, 1 Gbps equals 125 MB/s × 2,592,000 s =
                  324 TB (about 294.68 TiB).
                </p>
              </details>
            </div>
          </div>
        </section>

        <section className="related-section" aria-labelledby="related-heading">
          <div className="section-heading section-heading--simple">
            <div>
              <p className="eyebrow">KEEP EXPLORING</p>
              <h2 id="related-heading">Related internet &amp; utility tools</h2>
            </div>
          </div>
          <div className="related-card">
            <span className="tool-card__icon tool-card__icon--green" aria-hidden="true">
              🌐
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Explore Base64, URL encoding, Ohm&apos;s Law, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your inputs are calculated locally in this browser and
          are never sent to a server or ad network.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
