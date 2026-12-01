import type { Locale } from "@/lib/site";
import { de } from "./de";
import { en } from "./en";
import type { SiteContent } from "./types";

const contentByLocale: Record<Locale, SiteContent> = { de, en };

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}

export type { SiteContent, ServiceContent, Faq } from "./types";
