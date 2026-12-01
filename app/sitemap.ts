import type { MetadataRoute } from "next";
import { client } from "@/sanity/lib/client";
import {
  allCaseStudySlugsQuery,
  allIndustrySlugsQuery,
  allServiceSlugsQuery,
} from "@/sanity/lib/sanity.queries";
import { hreflang, locales, serviceSlugs, siteUrl } from "@/lib/site";

type SlugRow = { slug?: string };

function entry(
  path: string,
  priority: number,
  changeFrequency: "weekly" | "monthly" | "yearly",
): MetadataRoute.Sitemap {
  return locales.map((locale) => ({
    url: `${siteUrl}/${locale}${path}`,
    changeFrequency,
    priority,
    alternates: {
      languages: {
        [hreflang.de]: `${siteUrl}/de${path}`,
        [hreflang.en]: `${siteUrl}/en${path}`,
        "x-default": `${siteUrl}/en${path}`,
      },
    },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [services, industries, caseStudies] = await Promise.all([
    client.fetch<SlugRow[]>(allServiceSlugsQuery),
    client.fetch<SlugRow[]>(allIndustrySlugsQuery),
    client.fetch<SlugRow[]>(allCaseStudySlugsQuery),
  ]);

  const newServiceSlugs = new Set<string>(serviceSlugs);

  return [
    ...entry("", 1, "weekly"),
    ...serviceSlugs.flatMap((slug) => entry(`/services/${slug}`, 0.9, "monthly")),
    ...services
      .filter((row) => row.slug && !newServiceSlugs.has(row.slug))
      .flatMap((row) => entry(`/services/${row.slug}`, 0.6, "monthly")),
    ...industries
      .filter((row) => row.slug)
      .flatMap((row) => entry(`/industries/${row.slug}`, 0.5, "monthly")),
    ...caseStudies
      .filter((row) => row.slug)
      .flatMap((row) => entry(`/case-studies/${row.slug}`, 0.7, "monthly")),
    ...entry("/imprint", 0.2, "yearly"),
    ...entry("/privacy-policy", 0.2, "yearly"),
  ];
}
