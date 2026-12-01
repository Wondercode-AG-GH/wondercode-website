import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ClosingCta } from "@/components/site/ClosingCta";
import { JsonLd } from "@/components/site/JsonLd";
import { subpageLabels } from "@/components/site/subpages/labels";
import { brandedTitle, localized, records, strict, type SanityRecord } from "@/components/site/subpages/localized";
import { getContent } from "@/content";
import { breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import { isLocale } from "@/lib/site";
import { client } from "@/sanity/lib/client";
import { sanityFetch } from "@/sanity/lib/live";
import { allServiceSlugsQuery, serviceBySlugQuery } from "@/sanity/lib/sanity.queries";
import ServiceDetailLive from "./ServiceDetailLive";

type PageProps = { params: Promise<{ locale: string; slug: string }> };

/**
 * sanityFetch tags the result for the Live Content API, so an edit in the
 * Studio revalidates this page.
 */
async function getService(slug: string): Promise<SanityRecord | null> {
  if (!slug) return null;
  const { data } = await sanityFetch({ query: serviceBySlugQuery, params: { slug } });
  return (data as SanityRecord | null) ?? null;
}

export async function generateStaticParams() {
  const slugs: { slug: string }[] = await client.fetch(allServiceSlugsQuery);
  return slugs.map((item) => ({ slug: item.slug }));
}

const firstSentences = (text: string) => (text.length > 158 ? `${text.slice(0, 155).trimEnd()}…` : text);

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const document = await getService(slug);
  if (!document) return {};
  const text = (key: string) => localized(document, key, locale);
  const title = brandedTitle(strict(document, "seoTitle", locale), locale === "de" ? `${text("title")}: Einführung | Wondercode` : `${text("title")} Implementation | Wondercode`);
  const description = firstSentences(strict(document, "seoDescription", locale) || text("listDescription") || text("heroSubline"));
  return buildMetadata({ locale, path: `/services/${slug}`, title, description });
}

export default async function Page({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const document = await getService(slug);
  if (!document) notFound();
  const content = getContent(locale);
  const labels = subpageLabels(content);

  const faqs = records(document.faqItems)
    .map((item) => ({ question: localized(item, "question", locale), answer: localized(item, "answer", locale) }))
    .filter((faq) => faq.question && faq.answer);

  return (
    <main id="content" className="bg-ink text-paper">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: labels.home, path: `/${locale}` },
          { name: "Salesforce", path: `/${locale}/services/salesforce` },
          { name: localized(document, "title", locale), path: `/${locale}/services/${slug}` },
        ])}
      />
      {faqs.length > 0 && <JsonLd data={faqJsonLd(faqs)} />}
      <ServiceDetailLive service={document} locale={locale} labels={labels} />
      <ClosingCta content={content} />
    </main>
  );
}
