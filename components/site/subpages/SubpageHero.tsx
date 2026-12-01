import Link from "next/link";
import type { ReactNode } from "react";
import { bookingUrl } from "@/lib/site";
import { SpectrumPointer } from "../SpectrumPointer";

export const container = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
export const section = "py-11 sm:py-20";
export const sectionTitle =
  "text-[clamp(1.75rem,3.4vw,2.875rem)] font-light leading-[1.08] tracking-[-0.035em]";

export type Crumb = { name: string; href?: string };

/** Same page head as the four service pages: breadcrumb, h1, lead, button, picture. */
export function SubpageHero({
  crumbs,
  title,
  lead,
  cta,
  note,
  aside,
}: {
  crumbs: Crumb[];
  title: string;
  lead: string[];
  cta: string;
  note?: string;
  aside?: ReactNode;
}) {
  return (
    <section className="spectrum-field relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="beams beams-page opacity-35" />
      <SpectrumPointer />
      <div
        className={`${container} relative grid gap-8 pb-14 pt-6 sm:pb-20 sm:pt-10 ${
          aside ? "lg:grid-cols-[1.05fr_1fr] lg:items-center" : ""
        }`}
      >
        <div className="flex flex-col items-start gap-5">
          <nav aria-label="Breadcrumb" className="text-sm text-mist">
            <ol className="flex flex-wrap items-center gap-x-2">
              {crumbs.map((crumb, index) => (
                <li key={crumb.name} className="flex items-center gap-x-2">
                  {index > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href ? (
                    <Link href={crumb.href} className="inline-block py-2 hover:text-signal">
                      {crumb.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-signal">
                      {crumb.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 className="max-w-3xl text-[clamp(2rem,5vw,4.25rem)] font-light leading-[1.03] tracking-[-0.045em]">
            {title}
          </h1>
          {lead.map((paragraph, index) => (
            <p
              key={paragraph}
              className={index === 0 ? "max-w-xl text-lg leading-relaxed text-fog" : "max-w-xl leading-relaxed text-mist"}
            >
              {paragraph}
            </p>
          ))}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
              {cta}
            </a>
            {note && (
              <span className="flex items-center gap-2 text-sm text-fog">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal-bright" />
                {note}
              </span>
            )}
          </div>
        </div>
        {aside && <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:justify-self-end">{aside}</div>}
      </div>
    </section>
  );
}
