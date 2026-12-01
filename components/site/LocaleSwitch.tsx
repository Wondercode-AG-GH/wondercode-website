"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { locales, type Locale } from "@/lib/site";

/** Links to the same page in the other language. */
export function LocaleSwitch({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.replace(/^\/(de|en)(?=\/|$)/, "");

  return (
    <nav aria-label={label} className="flex items-center gap-1 text-sm">
      {locales.map((code, index) => (
        <span key={code} className="flex items-center gap-1">
          {index > 0 && (
            <span aria-hidden="true" className="text-line-strong">
              /
            </span>
          )}
          <Link
            href={`/${code}${rest}`}
            hrefLang={code}
            lang={code}
            aria-current={code === locale ? "true" : undefined}
            className={
              code === locale
                ? "py-3 text-paper"
                : "py-3 text-mist transition-colors hover:text-signal"
            }
          >
            {code.toUpperCase()}
          </Link>
        </span>
      ))}
    </nav>
  );
}
