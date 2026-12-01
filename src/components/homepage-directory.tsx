import Link from "next/link";
import { categoryRoutes, categoryCatalog, liveCalculatorPaths } from "@/lib/category-catalog";

const featuredSections = [
  { id: "financial", paths: ["mortgage-calculator.html", "loan-calculator.html", "auto-loan-calculator.html", "interest-calculator.html", "payment-calculator.html", "retirement-calculator.html", "amortization-calculator.html", "investment-calculator.html", "inflation-calculator.html", "finance-calculator.html", "tax-calculator.html", "compound-interest-calculator.html", "salary-calculator.html", "interest-rate-calculator.html", "sales-tax-calculator.html"] },
  { id: "health", paths: ["bmi-calculator.html", "calorie-calculator.html", "body-fat-calculator.html", "bmr-calculator.html", "ideal-weight-calculator.html", "pace-calculator.html", "pregnancy-calculator.html", "pregnancy-conception-calculator.html", "due-date-calculator.html"] },
  { id: "math", paths: ["scientific-calculator.html", "fraction-calculator.html", "percent-calculator.html", "random-number-generator.html", "triangle-calculator.html", "standard-deviation-calculator.html"] },
  { id: "other", paths: ["age-calculator.html", "date-calculator.html", "time-calculator.html", "hours-calculator.html", "gpa-calculator.html", "grade-calculator.html", "concrete-calculator.html", "ip-subnet-calculator.html", "password-generator.html", "conversion-calculator.html"] },
] as const;

export function HomepageDirectory() {
  return (
    <div className="homepage-directory" aria-label="Calculator categories and tools">
      {featuredSections.map((group) => {
        const category = categoryCatalog[group.id];
        const tools = group.paths.map((path) => category.sections.flatMap((section) => section.tools).find((tool) => tool.path === path)).filter((tool) => tool !== undefined);

        return (
          <section className="homepage-category" key={group.id} aria-labelledby={`homepage-${group.id}-heading`}>
            <header className="homepage-category__heading">
              <h2 id={`homepage-${group.id}-heading`}><Link href={categoryRoutes[group.id]}>{category.title}</Link></h2>
              <Link className="homepage-category__all" href={categoryRoutes[group.id]}>View all <span aria-hidden="true">→</span></Link>
            </header>
            <ul className="homepage-category__tools">
              {tools.map((tool) => <li key={tool.path}><Link href={`/${tool.path}`}>{tool.name}{!liveCalculatorPaths.has(`/${tool.path}`) && <small>Coming soon</small>}</Link></li>)}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
