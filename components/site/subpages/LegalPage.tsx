import Link from "next/link";
import type { ReactNode } from "react";
import type { Locale } from "@/lib/site";

/** Imprint and privacy policy: plain reading column in the site design. */
export function LegalPage({
  locale,
  home,
  title,
  children,
}: {
  locale: Locale;
  home: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <main id="content" className="bg-ink text-paper">
      <div className="mx-auto w-full max-w-[1240px] px-5 pb-20 pt-6 sm:px-8 sm:pt-10">
        <nav aria-label="Breadcrumb" className="text-sm text-mist">
          <ol className="flex flex-wrap items-center gap-x-2">
            <li>
              <Link href={`/${locale}`} className="inline-block py-2 hover:text-signal">
                {home}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-signal">
              {title}
            </li>
          </ol>
        </nav>
        <h1 className="mt-4 border-b border-line pb-8 text-[clamp(2.25rem,5vw,4.25rem)] font-light leading-[1.03] tracking-[-0.045em]">
          {title}
        </h1>
        <div className="legal-text mt-8 max-w-3xl">{children}</div>
      </div>
    </main>
  );
}
