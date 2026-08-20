import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { indexablePages } from "@/config/seo-pages";

const legalPages = [
  { path: "/politica-privacidad", priority: 0.3 },
  { path: "/terminos", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const seoEntries = indexablePages.map((page) => ({
    url: `${siteConfig.url}${page.path === "/" ? "" : page.path}`,
    changeFrequency: "monthly" as const,
    priority: page.sitemapPriority,
  }));

  const legalEntries = legalPages.map((page) => ({
    url: `${siteConfig.url}${page.path}`,
    changeFrequency: "yearly" as const,
    priority: page.priority,
  }));

  return [...seoEntries, ...legalEntries];
}
