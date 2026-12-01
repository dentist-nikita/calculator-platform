import type { ReactNode } from "react";

export function AdPlaceholder() {
  return (
    <div className="ad-placeholder" aria-label="Advertising space reserved">
      <span>Advertisement</span>
      <p>Space reserved for an ad placement</p>
    </div>
  );
}

export function PageAdRailLayout({
  children,
  railTop,
  railLabel,
}: {
  children: ReactNode;
  railTop?: ReactNode;
  railLabel?: string;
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
      </aside>
    </div>
  );
}
