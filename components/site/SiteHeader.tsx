import { MobileMenu } from "./MobileMenu";
import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/content";
import { bookingUrl, serviceSlugs, type Locale } from "@/lib/site";
import { LocaleSwitch } from "./LocaleSwitch";

export function SiteHeader({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}) {
  const links = [
    ...serviceSlugs.map((slug) => ({
      href: `/${locale}/services/${slug}`,
      label: content.services[slug].name,
    })),
    { href: `/${locale}#work`, label: content.nav.work },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-ink/75 backdrop-blur-xl">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-ink"
      >
        {content.nav.skip}
      </a>
      <div className="mx-auto flex w-full max-w-[1240px] items-center justify-between gap-4 px-5 py-2 sm:px-8">
        <Link href={`/${locale}`} aria-label="Wondercode" className="shrink-0 py-2">
          <Image
            src="/Wondercode_logo.svg"
            alt="Wondercode"
            width={150}
            height={32}
            priority
            unoptimized
            className="h-6 w-auto sm:h-7"
          />
        </Link>

        <nav
          aria-label={content.nav.services}
          className="hidden items-center gap-8 text-[15px] lg:flex"
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="py-3 text-fog transition-colors hover:text-paper"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-5">
          <LocaleSwitch locale={locale} label={content.nav.switchLabel} />
          <span className="hidden sm:block">
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button-quiet !min-h-11 !text-sm"
            >
              {content.nav.cta}
            </a>
          </span>
          <MobileMenu>
            <summary className="flex min-h-11 cursor-pointer items-center rounded-md border border-line-strong px-4 text-sm text-paper">
              {content.nav.menu}
            </summary>
            <nav
              aria-label={content.nav.menu}
              className="absolute right-0 top-full mt-3 flex w-[min(20rem,calc(100vw-2.5rem))] max-h-[calc(100dvh-5.5rem)] flex-col overflow-y-auto rounded-lg border border-line-strong bg-surface p-2 shadow-2xl"
            >
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="rounded-md px-4 py-3.5 text-lg text-paper hover:bg-white/5"
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button-primary mt-2"
              >
                {content.nav.cta}
              </a>
            </nav>
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
