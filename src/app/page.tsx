import { AdvancedCalculator } from "@/components/advanced-calculator";
import { HomepageDirectory } from "@/components/homepage-directory";
import { PageAdRailLayout } from "@/components/page-ad-rail-layout";

export const metadata = {
  title: { absolute: "World of Calculators" },
  description: "Use a free scientific calculator and browse financial, fitness and health, math, and other calculators.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <div className="page-shell home-page">
      <PageAdRailLayout>
        <section className="home-calculator" aria-labelledby="home-calculator-title">
          <header className="home-calculator__intro">
            <p className="eyebrow">CALCULATORVERSE.NET</p>
            <h1 id="home-calculator-title">Advanced Calculator</h1>
            <p>Calculate expressions with scientific functions, powers, and parentheses.</p>
          </header>
          <AdvancedCalculator />
        </section>
        <HomepageDirectory />
      </PageAdRailLayout>
    </div>
  );
}
