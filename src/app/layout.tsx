import type { Metadata, Viewport } from "next";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true" && Boolean(siteUrl);

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  applicationName: "Everyday Calculators",
  title: {
    default: "Everyday Calculators",
    template: "%s | Everyday Calculators",
  },
  description: "Clear, free calculators with explained methods and assumptions.",
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f7f8f6",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <footer className="site-footer">
          <div className="site-footer__inner">
            <p>Useful answers, with the working shown.</p>
            <p>Calculations run in your browser. Your values are not sent to a server.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
