import { CategoryDirectory } from "@/components/category-directory";
import { categoryCatalog } from "@/lib/category-catalog";

export const metadata = {
  title: { absolute: "Other Calculators" },
  description: categoryCatalog.other.description,
  alternates: { canonical: "/other-calculator.html" },
  robots: { index: false, follow: true },
};

export default function OtherCalculatorsPage() {
  return <CategoryDirectory category={categoryCatalog.other} mobileAdAfterFirstSection />;
}
