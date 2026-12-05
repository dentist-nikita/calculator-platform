"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function SiteHeader() {
  const pathname = usePathname();
  const sections = [
    { label: "Financial", href: "/financial-calculator.html", matches: (path: string) => path === "/financial-calculator.html" },
    { label: "Fitness & Health", href: "/fitness-and-health-calculator.html", matches: (path: string) => path === "/fitness-and-health-calculator.html" },
    { label: "Math", href: "/math", matches: (path: string) => path === "/math" || path === "/percent-calculator.html" },
    { label: "Other", href: "/other-calculator.html", matches: (path: string) => path === "/other-calculator.html" },
  ];

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link className="brand" href="/" aria-label="CalculatorVerse.net — World of Calculators home">
          <svg className="brand__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#13785f" />
            <ellipse
              cx="16"
              cy="16"
              rx="13.2"
              ry="5.4"
              transform="rotate(-26 16 16)"
              stroke="#ffffff"
              strokeOpacity="0.48"
              strokeWidth="1.6"
            />
            <rect x="10" y="7" width="12" height="18" rx="2.8" fill="#ffffff" />
            <rect x="12" y="9.4" width="8" height="3" rx="1" fill="#13785f" />
            <circle cx="13.7" cy="15.8" r="1.25" fill="#13785f" />
            <circle cx="18.3" cy="15.8" r="1.25" fill="#13785f" />
            <circle cx="13.7" cy="19.8" r="1.25" fill="#13785f" />
            <circle cx="18.3" cy="19.8" r="1.25" fill="#0c614b" />
            <circle cx="26.4" cy="9.6" r="1.5" fill="#ffffff" />
          </svg>
          <span>CalculatorVerse<span className="brand__tld">.net</span></span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {sections.map((section) => <Link key={section.href} href={section.href} aria-current={section.matches(pathname) ? "page" : undefined}>{section.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
