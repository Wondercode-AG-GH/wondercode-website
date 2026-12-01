import type { Metadata } from "next";
import type { Faq, ServiceContent } from "@/content";
import {
  company,
  hreflang,
  languageAlternates,
  localePath,
  siteUrl,
  type Locale,
} from "@/lib/site";

const openGraphLocale: Record<Locale, string> = { de: "de_CH", en: "en_US" };

/** One place for canonical, hreflang, Open Graph and Twitter tags. */
export function buildMetadata(input: {
  locale: Locale;
  path?: string;
  title: string;
  description: string;
}): Metadata {
  const { locale, path = "", title, description } = input;
  const url = localePath(locale, path);
  const image = {
    url: `${localePath(locale)}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: title,
  };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: languageAlternates(path),
    },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      locale: openGraphLocale[locale],
      alternateLocale: locale === "de" ? ["en_US"] : ["de_CH"],
      type: "website",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image.url],
    },
  };
}

const organizationId = `${siteUrl}/#organization`;

export function organizationJsonLd(locale: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "ProfessionalService"],
    "@id": organizationId,
    name: company.name,
    legalName: company.legalName,
    url: `${siteUrl}${localePath(locale)}`,
    logo: `${siteUrl}/icon.png`,
    image: `${siteUrl}${localePath(locale)}/opengraph-image`,
    description,
    email: company.email,
    taxID: company.uid,
    founder: { "@type": "Person", name: company.founder },
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      postalCode: company.postalCode,
      addressLocality: company.city,
      addressCountry: company.countryCode,
    },
    areaServed: [
      { "@type": "Country", name: "Switzerland" },
      { "@type": "Country", name: "Germany" },
      { "@type": "Country", name: "Austria" },
    ],
    knowsLanguage: ["de", "en"],
    knowsAbout: [
      "Data Warehouse",
      "Custom software development",
      "Artificial intelligence",
      "Machine learning",
      "Salesforce",
      "Agentforce",
    ],
  };
}

export function websiteJsonLd(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: company.name,
    inLanguage: hreflang[locale],
    publisher: { "@id": organizationId },
  };
}

export function serviceJsonLd(locale: Locale, service: ServiceContent) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: `${siteUrl}${localePath(locale, `/services/${service.slug}`)}`,
    inLanguage: hreflang[locale],
    provider: { "@id": organizationId },
    areaServed: { "@type": "Country", name: "Switzerland" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.offeringsTitle,
      itemListElement: service.offerings.map((offering) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: offering.title,
          description: offering.text,
        },
      })),
    },
  };
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
