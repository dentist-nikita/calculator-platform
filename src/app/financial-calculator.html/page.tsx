import { CategoryDirectory } from "@/components/category-directory";
import { categoryCatalog } from "@/lib/category-catalog";

export const metadata = {
  title: { absolute: "Financial Calculators" },
  description: categoryCatalog.financial.description,
  alternates: { canonical: "/financial-calculator.html" },
};

export default function FinancialCalculatorsPage() {
  return <CategoryDirectory category={categoryCatalog.financial} mobileAdAfterFirstSection />;
}
