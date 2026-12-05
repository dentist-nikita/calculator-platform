import Link from "next/link";
import { Fragment } from "react";
import { BasicCalculator } from "@/components/basic-calculator";
import { AdPlaceholder } from "@/components/page-ad-rail-layout";
import { CategoryCatalog, liveCalculatorPaths } from "@/lib/category-catalog";

export function CategoryDirectory({
  category,
  mobileAdAfterFirstSection = false,
}: {
  category: CategoryCatalog;
  mobileAdAfterFirstSection?: boolean;
}) {
  const total = category.sections.reduce((count, section) => count + section.tools.length, 0);
  const available = category.sections.reduce((count, section) => count + section.tools.filter((tool) => liveCalculatorPaths.has(`/${tool.path}`)).length, 0);
  const showBasicCalculator = category.id === "math";

  return (
    <div className="page-shell inner-page math-library-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{category.title}</span></nav>
      <header className="page-intro math-library-intro">
        <p className="eyebrow">CALCULATOR LIBRARY</p>
        <h1>{category.title}</h1>
        <p>{category.description}</p>
      </header>
      <div className={`math-library-layout${mobileAdAfterFirstSection ? " math-library-layout--mobile-ad-after-first" : ""}`}>
        <div className="math-library-groups">
          {category.sections.map((section, index) => (
            <Fragment key={section.id}>
              <section className="math-tool-group" aria-labelledby={`${section.id}-heading`}>
                <div className="math-tool-group__heading"><h2 id={`${section.id}-heading`}>{section.title}</h2><span>{section.tools.length} tools</span></div>
                <ul className="math-tool-list">
                  {section.tools.map((tool) => (
                    <li key={tool.path}>
                      <Link href={`/${tool.path}`} className={liveCalculatorPaths.has(`/${tool.path}`) ? undefined : "math-tool-list__planned"}>
                        {tool.name}
                        {liveCalculatorPaths.has(`/${tool.path}`) ? <span aria-hidden="true">↗</span> : <small>Coming soon</small>}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
              {mobileAdAfterFirstSection && index === 0 && (
                <div className="math-library-mobile-ad">
                  <AdPlaceholder />
                </div>
              )}
            </Fragment>
          ))}
          <p className="math-library-status">{total} tools listed · {available} available now</p>
        </div>
        <aside className={`math-library-rail${showBasicCalculator ? " math-library-rail--with-quick-calculator" : ""}`} aria-label={showBasicCalculator ? "Quick calculator and advertising" : "Advertising space"}>
          {showBasicCalculator && <BasicCalculator />}
          <div className="math-library-rail__ad"><AdPlaceholder /></div>
        </aside>
      </div>
    </div>
  );
}
