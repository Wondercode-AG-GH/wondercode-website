import type { Locale } from "@/lib/site";

/** Sanity documents keep English in `field` and German in `fieldDe`. */
export type SanityRecord = Record<string, unknown>;

export function localized(record: SanityRecord | undefined | null, key: string, locale: Locale): string {
  if (!record) return "";
  const german = record[`${key}De`];
  const fallback = record[key];
  const value = locale === "de" && typeof german === "string" && german.trim() ? german : fallback;
  return typeof value === "string" ? value.trim() : "";
}

/** A field in exactly this language, without falling back to the other one. Used for SEO fields. */
export function strict(record: SanityRecord | undefined | null, key: string, locale: Locale): string {
  const value = record?.[locale === "de" ? `${key}De` : key];
  return typeof value === "string" ? value.trim() : "";
}

/** Page title that always carries the brand. */
export function brandedTitle(seoTitle: string, fallback: string): string {
  if (!seoTitle) return fallback;
  return /wondercode/i.test(seoTitle) ? seoTitle : `${seoTitle} | Wondercode`;
}

export function records(value: unknown): SanityRecord[] {
  return Array.isArray(value) ? (value.filter((item) => item && typeof item === "object") as SanityRecord[]) : [];
}

export function paragraphs(text: string): string[] {
  return text
    .split(/\n{2,}/)
    .map((part) => part.trim())
    .filter(Boolean);
}

export type SubpageLabels = {
  home: string;
  services: string;
  industries: string;
  work: string;
  cta: string;
  partner: string;
  audienceTitle: string;
  caseStudy: string;
  problem: string;
  solution: string;
  result: string;
  faqTitle: string;
  otherClouds: string;
  cloudLink: string;
  clouds: { slug: string; name: string; text: string }[];
  summary: string;
  customer: string;
  stepLabel: string;
};
