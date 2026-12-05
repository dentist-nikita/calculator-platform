import type { Metadata } from "next";
import Link from "next/link";
import { IpSubnetCalculator } from "@/components/ip-subnet-calculator";
import { PageAdRailLayout, PageAdRailMobileInline } from "@/components/page-ad-rail-layout";

export const metadata: Metadata = {
  title: { absolute: "IP Subnet Calculator" },
  description:
    "Calculate IPv4 network address, broadcast address, usable host range, wildcard mask, CIDR prefix, and binary representation locally.",
  alternates: { canonical: "/ip-subnet-calculator.html" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "IP Subnet Calculator",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description:
    "IPv4 CIDR and dotted-subnet-mask calculator following RFC 4632 and RFC 3021 (/31 point-to-point) rules.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
};

export default function IpSubnetCalculatorPage() {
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
        <span aria-current="page">IP Subnet Calculator</span>
      </nav>

      <h1 className="calculator-page__title">IP Subnet Calculator</h1>
      <PageAdRailLayout categoryId="other" currentPath="ip-subnet-calculator.html"
        mobileRailAtContentBreak>
        <IpSubnetCalculator />

        <div className="content-grid">
          <article className="content-card">
            <p className="eyebrow">HOW IT WORKS</p>
            <h2>IPv4 bitwise CIDR &amp; subnetting math</h2>
            <p>
              IPv4 addresses are 32-bit unsigned integers. Applying a contiguous subnet mask via
              bitwise AND isolates the network prefix, while bitwise OR with the wildcard mask
              yields the broadcast address.
            </p>
            <div className="method-list">
              <section>
                <span className="method-number">01</span>
                <div>
                  <h3>Derive Mask &amp; Wildcard</h3>
                  <p>
                    A CIDR prefix <em>/p</em> sets the top <em>p</em> bits to 1 and the remaining{" "}
                    <em>32 − p</em> host bits to 0. The wildcard mask is the bitwise inverse.
                  </p>
                  <code>Wildcard = ~Mask (unsigned 32-bit)</code>
                </div>
              </section>
              <section>
                <span className="method-number">02</span>
                <div>
                  <h3>Compute Network &amp; Broadcast</h3>
                  <p>
                    Bitwise AND of the IP and mask clears all host bits to find the network
                    address; setting host bits to 1 produces the broadcast address.
                  </p>
                  <code>Network = IP &amp; Mask · Broadcast = Network | Wildcard</code>
                </div>
              </section>
              <section>
                <span className="method-number">03</span>
                <div>
                  <h3>Count Usable Hosts</h3>
                  <p>
                    Standard subnets reserve network and broadcast addresses (<em>2^(32−p) − 2</em>
                    ). Point-to-point <code>/31</code> links (RFC 3021) allow 2 usable hosts, and{" "}
                    <code>/32</code> represents 1 host route.
                  </p>
                  <code>Usable = Total − 2 (for /0–/30)</code>
                </div>
              </section>
            </div>
          </article>

          <aside className="side-column">
            <section className="example-card">
              <p className="eyebrow">WORKED EXAMPLE</p>
              <h2>192.168.1.42 /24 (255.255.255.0)</h2>
              <div className="example-equation">
                <span>Network: 192.168.1.0</span>
                <span>Broadcast: 192.168.1.255</span>
                <strong>254 usable hosts (.1 – .254)</strong>
              </div>
              <p>
                With 8 host bits (32 − 24), the block contains 2⁸ = 256 addresses. Subtracting
                network (.0) and broadcast (.255) leaves 254 usable host IPs.
              </p>
            </section>

            <section className="notes-card">
              <h2>Assumptions &amp; limits</h2>
              <ul>
                <li>Supports IPv4 dotted-quad addresses (0.0.0.0 to 255.255.255.255).</li>
                <li>Accepts CIDR prefixes /0 through /32 or contiguous dotted-quad subnet masks.</li>
                <li>Identifies RFC 1918 private blocks, loopback, link-local, CGNAT, and multicast.</li>
                <li>All calculations run locally in your browser; no IP data leaves your device.</li>
              </ul>
            </section>
          </aside>
        </div>
        <PageAdRailMobileInline categoryId="other" currentPath="ip-subnet-calculator.html" />

        <section className="seo-guide" aria-labelledby="subnet-guide-heading">
          <div className="seo-guide__header">
            <p className="eyebrow">NETWORKING REFERENCE GUIDE</p>
            <h2 id="subnet-guide-heading">CIDR prefixes, private ranges, and special /31 &amp; /32 routes</h2>
          </div>

          <div className="seo-guide__section">
            <h3>CIDR notation vs. dotted subnet masks</h3>
            <p>
              CIDR notation (such as <code>/24</code>) counts the contiguous leading 1-bits in the
              32-bit mask, while a dotted mask (such as <code>255.255.255.0</code>) writes those
              same 32 bits as four octets. Use the mode tabs above to enter whichever format your
              router, firewall, or cloud VPC displays.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>RFC 1918 private vs. public IPv4 blocks</h3>
            <p>
              The calculator automatically flags private ranges defined in RFC 1918 (
              <code>10.0.0.0/8</code>, <code>172.16.0.0/12</code>, and{" "}
              <code>192.168.0.0/16</code>) as well as special-purpose blocks like loopback (
              <code>127.0.0.0/8</code>), link-local (<code>169.254.0.0/16</code>), and CGNAT (
              <code>100.64.0.0/10</code>).
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Related internet &amp; utility tools</h3>
            <p>
              Securing servers or admin consoles on your new subnet? Generate strong credentials
              with our <Link href="/password-generator.html">Password Generator</Link>. For binary
              or percentage math, check the{" "}
              <Link href="/percent-calculator.html">Percent Calculator</Link> and{" "}
              <Link href="/scientific-calculator.html">Scientific Calculator</Link>.
            </p>
          </div>

          <div className="seo-guide__section">
            <h3>Frequently asked questions</h3>
            <div className="faq-list">
              <details>
                <summary>Why does a /24 subnet have 254 usable hosts instead of 256?</summary>
                <p>
                  In standard IPv4 subnetting, the first address (.0) is reserved as the network
                  identifier and the last address (.255) is reserved as the broadcast address,
                  leaving 254 assignable host addresses.
                </p>
              </details>
              <details>
                <summary>How are /31 subnets handled?</summary>
                <p>
                  Under RFC 3021, <code>/31</code> subnets are used for point-to-point router links
                  where both addresses are usable without a separate broadcast address.
                </p>
              </details>
              <details>
                <summary>What is a wildcard mask used for?</summary>
                <p>
                  A wildcard mask is the bitwise inverse of the subnet mask (for example,{" "}
                  <code>0.0.0.255</code> for a <code>/24</code>) and is commonly used in router
                  ACLs and OSPF network statements.
                </p>
              </details>
              <details>
                <summary>Why is 255.0.255.0 rejected as a subnet mask?</summary>
                <p>
                  Valid CIDR subnet masks must consist of contiguous 1-bits followed by contiguous
                  0-bits. Non-contiguous masks like <code>255.0.255.0</code> violate CIDR rules.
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
            <span className="tool-card__icon tool-card__icon--blue" aria-hidden="true">
              ◷
            </span>
            <div>
              <strong>Other Calculators</strong>
              <p>Browse IP subnet, password, GPA, grade, date, and everyday utility tools.</p>
            </div>
            <Link href="/other-calculator.html" aria-label="Browse other calculators">
              View tools <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <p className="privacy-note">
          <span aria-hidden="true">◎</span> Your IPv4 addresses and subnet masks are calculated
          locally in this browser and are never sent to a server.
        </p>
      </PageAdRailLayout>
    </div>
  );
}
