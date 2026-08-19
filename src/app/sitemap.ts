import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { indexablePages } from "@/config/seo-pages";

export default function sitemap(): MetadataRoute.Sitemap {
  return indexablePages.map((page) => ({
    url: `${siteConfig.url}${page.path === "/" ? "" : page.path}`,
    changeFrequency: "monthly",
    priority: page.sitemapPriority,
  }));
}
