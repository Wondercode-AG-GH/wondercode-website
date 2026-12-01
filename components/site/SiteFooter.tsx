import Image from "next/image";
import Link from "next/link";
import type { SiteContent } from "@/content";
import { company, serviceSlugs, type Locale } from "@/lib/site";

export function SiteFooter({
  locale,
  content,
}: {
  locale: Locale;
  content: SiteContent;
}) {
  const year = new Date().getFullYear();

  const salesforce = content.services.salesforce;
  return (
    <footer className="border-t border-line bg-ink text-[15px] text-fog">
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-2 gap-x-6 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
          <Image
            src="/Wondercode_logo.svg"
            alt="Wondercode"
            width={150}
            height={32}
            unoptimized
            className="h-7 w-auto self-start"
          />
          <p className="max-w-xs">{content.footer.claim}</p>
        </div>

        <nav aria-label={content.footer.services} className="flex flex-col gap-1">
          <h2 className="mb-2 text-sm text-mist">{content.footer.services}</h2>
          {serviceSlugs.map((slug) => (
            <Link
              key={slug}
              href={`/${locale}/services/${slug}`}
              className="py-2.5 text-paper sm:py-1.5 transition-colors hover:text-signal"
            >
              {content.services[slug].name}
            </Link>
          ))}
        </nav>

        <nav aria-label={content.footer.company} className="flex flex-col gap-1">
          <h2 className="mb-2 text-sm text-mist">{content.footer.company}</h2>
          <Link href={`/${locale}#company`} className="py-2.5 text-paper sm:py-1.5 transition-colors hover:text-signal">
            {content.nav.company}
          </Link>
          <Link href={`/${locale}#work`} className="py-2.5 text-paper sm:py-1.5 transition-colors hover:text-signal">
            {content.nav.work}
          </Link>
          <Link href={`/${locale}/imprint`} className="py-2.5 text-paper sm:py-1.5 transition-colors hover:text-signal">
            {content.footer.imprint}
          </Link>
          <Link href={`/${locale}/privacy-policy`} className="py-2.5 text-paper sm:py-1.5 transition-colors hover:text-signal">
            {content.footer.privacy}
          </Link>
        </nav>

        <address className="col-span-2 flex flex-col gap-1 not-italic md:col-span-1">
          <h2 className="mb-2 text-sm text-mist">{content.footer.contact}</h2>
          <span className="text-paper">{company.legalName}</span>
          <span>{company.street}</span>
          <span>
            {company.postalCode} {company.city}
          </span>
          <a
            href={`mailto:${company.email}`}
            className="mt-2 py-2.5 text-paper sm:py-1.5 transition-colors hover:text-signal"
          >
            {company.email}
          </a>
        </address>
      </div>
      {(salesforce.clouds || salesforce.industries) && (
        <div className="border-t border-line">
          <div className="mx-auto grid w-full max-w-[1240px] gap-x-10 gap-y-6 px-5 py-8 sm:px-8 md:grid-cols-2">
            {salesforce.clouds && (
              <nav aria-label={salesforce.clouds.title}>
                <h2 className="mb-2 text-sm text-mist">Salesforce Clouds</h2>
                <ul className="flex flex-wrap gap-x-5">
                  {salesforce.clouds.items.map((cloud) => (
                    <li key={cloud.slug}>
                      <Link href={`/${locale}/services/${cloud.slug}`} className="inline-block py-2 text-sm text-fog transition-colors hover:text-signal sm:py-1">
                        {cloud.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {salesforce.industries && (
              <nav aria-label={salesforce.industries.title}>
                <h2 className="mb-2 text-sm text-mist">{content.subpages.industries}</h2>
                <ul className="flex flex-wrap gap-x-5">
                  {salesforce.industries.items.map((industry) => (
                    <li key={industry.slug}>
                      <Link href={`/${locale}/industries/${industry.slug}`} className="inline-block py-2 text-sm text-fog transition-colors hover:text-signal sm:py-1">
                        {industry.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </div>
      )}
      <div className="border-t border-line">
        <div className="mx-auto flex w-full max-w-[1240px] flex-wrap justify-between gap-2 px-5 pb-24 pt-5 text-sm text-mist sm:px-8 sm:pb-5">
          <span>
            © {year} {company.legalName}. {content.footer.rights}
          </span>
          <span>UID {company.uid}</span>
        </div>
      </div>
    </footer>
  );
}
