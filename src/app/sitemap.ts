import type { MetadataRoute } from "next";
import { getCategories, getPublishedSlugs } from "@/features/catalog/queries";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://roqa.flyasp.net";

// Read the catalogue on every request. Prerendered at build time the list went
// stale: it shipped with 14 of the 15 published products, missing the sold-out
// one, because it was generated from the build database rather than the live one.
// A sitemap is a handful of URLs, so generating it per request costs nothing.
export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const fixed: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/shop`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
  ];

  // A database hiccup should never cost the site its sitemap: fall back to the
  // fixed pages instead of throwing.
  try {
    const [categories, slugs] = await Promise.all([getCategories(), getPublishedSlugs()]);
    return [
      ...fixed,
      ...categories.map((category) => ({
        url: `${SITE}/shop?category=${category.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...slugs.map((slug) => ({
        url: `${SITE}/product/${slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.8,
      })),
    ];
  } catch {
    return fixed;
  }
}
