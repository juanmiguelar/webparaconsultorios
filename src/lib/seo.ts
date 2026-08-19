import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import type { SeoPageConfig } from "@/config/seo-pages";

export function buildMetadata(page: SeoPageConfig): Metadata {
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: page.path,
    },
    openGraph: {
      type: "website",
      locale: "es_CR",
      url: page.path,
      siteName: siteConfig.name,
      title: page.title,
      description: page.description,
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
    },
  };
}
