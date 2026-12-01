import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { VisualEditing } from "next-sanity/visual-editing";
import { JsonLd } from "@/components/site/JsonLd";
import { MobileCtaBar } from "@/components/site/MobileCtaBar";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { getContent } from "@/content";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { company, htmlLang, isLocale, locales, siteUrl } from "@/lib/site";
import { SanityLive } from "@/sanity/lib/live";
import I18nProvider from "../providers";
import "../globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic"],
  display: "swap",
  variable: "--font-serif-face",
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: company.name, template: "%s" },
  applicationName: company.name,
  authors: [{ name: company.legalName, url: siteUrl }],
  creator: company.legalName,
  publisher: company.legalName,
  formatDetection: { telephone: false },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#030303",
  colorScheme: "dark",
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const content = getContent(locale);
  const { isEnabled: isDraftMode } = await draftMode();

  return (
    <html lang={htmlLang[locale]}>
      <body className={`${geist.className} ${serif.variable} site-root bg-ink text-paper antialiased`}>
        <JsonLd data={organizationJsonLd(locale, content.home.metaDescription)} />
        <JsonLd data={websiteJsonLd(locale)} />
        <I18nProvider locale={locale}>
          <SiteHeader locale={locale} content={content} />
          {children}
          <SiteFooter locale={locale} content={content} />
          <MobileCtaBar label={content.nav.cta} />
        </I18nProvider>
        {/* Published Sanity changes revalidate the page outside draft mode;
            inside draft mode the Studio patches content in place. */}
        {!isDraftMode && <SanityLive />}
        {isDraftMode && <VisualEditing />}
      </body>
    </html>
  );
}
