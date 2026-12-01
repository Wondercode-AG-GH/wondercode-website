import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageView } from "@/components/site/ServicePageView";
import { getContent } from "@/content";
import { buildMetadata } from "@/lib/seo";
import { isLocale } from "@/lib/site";

const slug = "software-development" as const;

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const service = getContent(locale).services[slug];
  return buildMetadata({
    locale,
    path: `/services/${slug}`,
    title: service.metaTitle,
    description: service.metaDescription,
  });
}

export default async function ServicePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <ServicePageView locale={locale} slug={slug} content={getContent(locale)} />;
}
