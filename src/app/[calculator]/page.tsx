import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type CategoryId, PageAdRailLayout } from "@/components/page-ad-rail-layout";
import { categoryRoutes, getCatalogCalculator, getPlannedCalculatorPaths } from "@/lib/category-catalog";

type CalculatorPageProps = { params: Promise<{ calculator: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPlannedCalculatorPaths().map((path) => ({ calculator: path.slice(1) }));
}

export async function generateMetadata({ params }: CalculatorPageProps): Promise<Metadata> {
  const { calculator: path } = await params;
  const entry = getCatalogCalculator(path);
  if (!entry) return {};

  return {
    title: { absolute: entry.calculator.name },
    description: `${entry.calculator.name} is in our calculator catalog and will be available after its formula, inputs, and examples are reviewed.`,
    alternates: { canonical: `/${entry.calculator.path}` },
    robots: { index: false, follow: true },
  };
}

export default async function PlannedCalculatorPage({ params }: CalculatorPageProps) {
  const { calculator: path } = await params;
  const entry = getCatalogCalculator(path);
  if (!entry) notFound();

  const categoryPath = categoryRoutes[entry.category.id];

  return (
    <div className="page-shell inner-page planned-calculator-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href={categoryPath}>{entry.category.title}</Link><span aria-hidden="true">/</span><span aria-current="page">{entry.calculator.name}</span></nav>
      <header className="page-intro page-intro--tool">
        <div>
          <p className="eyebrow">PLANNED CALCULATOR</p>
          <h1>{entry.calculator.name}</h1>
          <p>This calculator is in the catalog and will be implemented after its formula, inputs, and examples are reviewed.</p>
        </div>
      </header>
      <PageAdRailLayout categoryId={entry.category.id as CategoryId} currentPath={entry.calculator.path}>
        <section className="content-card planned-calculator-card" aria-labelledby="planned-status-heading">
          <h2 id="planned-status-heading">This calculator is coming soon</h2>
          <p>The page and address are reserved, but calculation results are not available yet.</p>
          <Link href={categoryPath}>Browse {entry.category.title}<span aria-hidden="true"> →</span></Link>
        </section>
      </PageAdRailLayout>
    </div>
  );
}
