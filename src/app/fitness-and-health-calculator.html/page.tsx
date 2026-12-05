import { CategoryDirectory } from "@/components/category-directory";
import { categoryCatalog } from "@/lib/category-catalog";

export const metadata = {
  title: { absolute: "Fitness & Health Calculators" },
  description: categoryCatalog.health.description,
  alternates: { canonical: "/fitness-and-health-calculator.html" },
  robots: { index: false, follow: true },
};

export default function FitnessHealthCalculatorsPage() {
  return <CategoryDirectory category={categoryCatalog.health} mobileAdAfterFirstSection />;
}
