export const locales = ["de", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "de";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Canonical origin of the production site. */
export const siteUrl = (
  process.env.NEXT_PUBLIC_BASE_URL || "https://www.wondercode.ch"
).replace(/\/$/, "");

export const bookingUrl = "https://calendar.app.google/mz1GZTzKW9rmSCY26";

export const company = {
  name: "Wondercode",
  legalName: "Wondercode AG",
  email: "info@wondercode.ch",
  street: "Auf der Mauer 7",
  postalCode: "8001",
  city: "Zürich",
  countryCode: "CH",
  uid: "CHE-184.529.198",
  founder: "Bayram Sahin",
} as const;

/** hreflang values per locale. German targets Switzerland first. */
export const hreflang: Record<Locale, string> = {
  de: "de-CH",
  en: "en",
};

export const htmlLang: Record<Locale, string> = {
  de: "de-CH",
  en: "en",
};

export const serviceSlugs = [
  "data-warehouse",
  "software-development",
  "ai",
  "salesforce",
] as const;
export type ServiceSlug = (typeof serviceSlugs)[number];

export function localePath(locale: Locale, path = ""): string {
  return `/${locale}${path}`;
}

/** Alternate language map for the Metadata API, including x-default. */
export function languageAlternates(path = ""): Record<string, string> {
  return {
    [hreflang.de]: localePath("de", path),
    [hreflang.en]: localePath("en", path),
    "x-default": localePath("en", path),
  };
}
