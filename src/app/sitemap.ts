import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.NEXT_PUBLIC_SITE_INDEXABLE !== "true" || !siteUrl) return [];

  return ["/", "/math", "/percent-calculator.html"].map((route) => ({
    url: new URL(route, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: route === "/" ? 1 : route === "/math" ? 0.8 : 0.9,
  }));
}
