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
        <Link className="brand" href="/" aria-label="Everyday Calculators home">
          <span className="brand__mark" aria-hidden="true">∑</span>
          <span>Everyday Calculators</span>
        </Link>
        <nav className="site-nav" aria-label="Main navigation">
          {sections.map((section) => <Link key={section.href} href={section.href} aria-current={section.matches(pathname) ? "page" : undefined}>{section.label}</Link>)}
        </nav>
      </div>
    </header>
  );
}
