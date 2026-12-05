import { CategoryDirectory } from "@/components/category-directory";
import { categoryCatalog } from "@/lib/category-catalog";

export const metadata = {
  title: { absolute: "Math Calculators" },
  description: categoryCatalog.math.description,
  alternates: { canonical: "/math" },
};

export default function MathPage() {
  return <CategoryDirectory category={categoryCatalog.math} mobileAdAfterFirstSection />;
}
