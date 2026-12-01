import type { MetadataRoute } from "next";
import { liveCalculatorPaths } from "@/lib/category-catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.NEXT_PUBLIC_SITE_INDEXABLE !== "true" || !siteUrl) return [];

  const hubRoutes = [
    "/",
    "/math",
    "/financial-calculator.html",
    "/fitness-and-health-calculator.html",
    "/other-calculator.html",
  ];
  const allRoutes = [...hubRoutes, ...liveCalculatorPaths];

  return allRoutes.map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : hubRoutes.includes(route) ? 0.8 : 0.9,
  }));
}
