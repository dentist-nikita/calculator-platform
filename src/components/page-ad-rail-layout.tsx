import Link from "next/link";
import type { ReactNode } from "react";
import { categoryCatalog, categoryRoutes, liveCalculatorPaths } from "@/lib/category-catalog";

export type CategoryId = "financial" | "health" | "math" | "other";

export function AdPlaceholder() {
  return (
    <div className="ad-placeholder" aria-label="Advertising space reserved">
      <span>Advertisement</span>
      <p>Space reserved for an ad placement</p>
    </div>
  );
}

function RailCategoryLinks({
  categoryId,
  currentPath,
}: {
  categoryId: CategoryId;
  currentPath?: string;
}) {
  const category = categoryCatalog[categoryId];
  const categoryHref = categoryRoutes[categoryId];
  if (!category || !categoryHref) return null;

  const allTools = category.sections.flatMap((section) => section.tools);
  const liveTools = allTools.filter((tool) => liveCalculatorPaths.has(`/${tool.path}`));
  const plannedTools = allTools.filter((tool) => !liveCalculatorPaths.has(`/${tool.path}`));
  const featuredTools = [...liveTools, ...plannedTools].slice(0, 18);

  return (
    <nav className="rail-category-card" aria-label={`${category.title} navigation`}>
      <Link className="rail-category-card__title" href={categoryHref}>
        {category.title}
      </Link>
      <ul className="rail-category-card__list">
        {featuredTools.map((tool) => {
          const isCurrent = currentPath === tool.path;
          const isLive = liveCalculatorPaths.has(`/${tool.path}`);
          return (
            <li key={tool.path}>
              <Link
                href={`/${tool.path}`}
                aria-current={isCurrent ? "page" : undefined}
                className={isCurrent ? "is-current" : isLive ? undefined : "is-planned"}
              >
                {tool.name.replace(/ Calculator$/, "")}
              </Link>
            </li>
          );
        })}
      </ul>
      <Link className="rail-category-card__more" href={categoryHref}>
        More {category.title} <span aria-hidden="true">→</span>
      </Link>
    </nav>
  );
}

export function PageAdRailLayout({
  children,
  railTop,
  railLabel,
  categoryId,
  currentPath,
}: {
  children: ReactNode;
  railTop?: ReactNode;
  railLabel?: string;
  categoryId?: CategoryId;
  currentPath?: string;
}) {
  return (
    <div className="page-rail-layout">
      <div className="page-rail-layout__main">{children}</div>
      <aside
        className="page-rail-layout__rail"
        aria-label={railLabel ?? (railTop ? "Page tools and advertising" : "Advertising space")}
      >
        {railTop}
        <AdPlaceholder />
        {categoryId && <RailCategoryLinks categoryId={categoryId} currentPath={currentPath} />}
      </aside>
    </div>
  );
}
