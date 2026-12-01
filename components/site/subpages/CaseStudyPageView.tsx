import type { Locale } from "@/lib/site";
import { localized, records, type SanityRecord, type SubpageLabels } from "./localized";
import { SubpageHero, container, section, sectionTitle } from "./SubpageHero";

/** One case study (Sanity type caseStudy) in the site design. */
export function CaseStudyPageView({
  doc,
  locale,
  labels,
}: {
  doc: SanityRecord;
  locale: Locale;
  labels: SubpageLabels;
}) {
  const text = (key: string) => localized(doc, key, locale);
  const part = (key: string) => (doc[key] ?? {}) as SanityRecord;
  const customer = part("customer");
  const challenge = part("challenge");
  const solution = part("solution");
  const results = part("results");
  const testimonial = part("testimonial");
  const summarySource = locale === "de" && Array.isArray(doc.executiveSummaryDe) ? doc.executiveSummaryDe : doc.executiveSummary;
  const summary = Array.isArray(summarySource) ? (summarySource.filter((item) => typeof item === "string") as string[]) : [];
  const facts = [
    { value: text("timelineMetric"), label: text("timelineLabel") },
    { value: text("galleryMetric"), label: text("galleryMetricLabel") },
  ].filter((fact) => fact.value);

  return (
    <>
      <SubpageHero
        crumbs={[
          { name: labels.home, href: `/${locale}` },
          { name: labels.work, href: `/${locale}#work` },
          { name: text("title") },
        ]}
        title={text("heroHeadline") || text("title")}
        lead={[text("heroSubline")].filter(Boolean)}
        cta={labels.cta}
        aside={
          facts.length > 0 ? (
            <dl className="grid border-l border-t border-line-strong bg-ink/80 backdrop-blur-sm">
              {facts.map((fact) => (
                <div key={fact.value} className="flex flex-col gap-2 border-b border-r border-line-strong p-6">
                  <dd className="text-[clamp(2.5rem,5vw,4rem)] font-extralight leading-none tracking-[-0.05em] text-signal-bright">
                    {fact.value}
                  </dd>
                  <dt className="leading-relaxed text-fog">{fact.label}</dt>
                </div>
              ))}
            </dl>
          ) : undefined
        }
      />

      {summary.length > 0 && (
        <section className="border-b border-line">
          <div className={`${container} ${section} grid gap-5 lg:grid-cols-[1fr_1.9fr] lg:gap-12`}>
            <h2 className="text-xl font-normal tracking-[-0.02em] text-signal">{labels.summary}</h2>
            <div className="flex flex-col gap-5">
              {summary.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? "text-xl font-light leading-[1.5] sm:text-2xl" : "text-lg leading-relaxed text-fog"}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      )}

      {localized(customer, "description", locale) && (
        <section className="border-b border-line bg-surface">
          <div className={`${container} ${section} grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
            <div className="flex flex-col gap-3">
              <p className="text-sm text-mist">{labels.customer}</p>
              <h2 className={sectionTitle}>{localized(customer, "name", locale)}</h2>
            </div>
            <div className="flex flex-col gap-6">
              <p className="text-lg leading-relaxed text-fog">{localized(customer, "description", locale)}</p>
              <ul className="reveal grid gap-x-10 sm:grid-cols-2">
                {records(customer.highlights).map((item) => (
                  <li key={String(item._key)} className="border-t border-line-strong py-4">
                    <h3 className="text-lg font-normal tracking-[-0.015em]">{localized(item, "title", locale)}</h3>
                    <p className="mt-1 leading-relaxed text-fog">{localized(item, "description", locale)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {localized(challenge, "headline", locale) && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <div className="mb-8 grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
              <h2 className={sectionTitle}>{localized(challenge, "headline", locale)}</h2>
              <p className="text-fog">{localized(challenge, "intro", locale)}</p>
            </div>
            <ul className="reveal grid gap-x-10 md:grid-cols-3">
              {records(challenge.issues).map((item) => (
                <li key={String(item._key)} className="border-t border-line py-5">
                  <h3 className="text-xl font-normal tracking-[-0.02em]">{localized(item, "title", locale)}</h3>
                  <p className="mt-2 leading-relaxed text-fog">{localized(item, "description", locale)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {localized(solution, "headline", locale) && (
        <section className="border-b border-line bg-surface">
          <div className={`${container} ${section}`}>
            <div className="mb-8 grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
              <h2 className={sectionTitle}>{localized(solution, "headline", locale)}</h2>
              <p className="text-fog">{localized(solution, "intro", locale)}</p>
            </div>
            <ul className="reveal grid border-l border-t border-line-strong md:grid-cols-3">
              {records(solution.techStacks).map((item) => (
                <li key={String(item._key)} className="flex flex-col gap-2 border-b border-r border-line-strong p-5">
                  <span className="text-xs uppercase tracking-[0.08em] text-signal">{localized(item, "category", locale)}</span>
                  <h3 className="text-xl font-normal tracking-[-0.02em]">{localized(item, "name", locale)}</h3>
                  <p className="leading-relaxed text-fog">{localized(item, "description", locale)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {records(results.pillars).length > 0 && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-8`}>{localized(results, "headline", locale)}</h2>
            <ul className="reveal grid gap-x-10 md:grid-cols-3">
              {records(results.pillars).map((pillar, index) => (
                <li key={String(pillar._key)} className={`border-t py-5 ${index === 0 ? "border-signal" : "border-line-strong"}`}>
                  <h3 className="text-2xl font-light tracking-[-0.03em]">{localized(pillar, "title", locale)}</h3>
                  <ul className="mt-3 flex flex-col gap-3">
                    {records(pillar.items).map((item) => (
                      <li key={String(item._key)} className="flex gap-3 leading-relaxed text-fog">
                        <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-bright" />
                        {localized(item, "text", locale)}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {localized(testimonial, "quote", locale) && (
        <section className="border-b border-line bg-surface">
          <div className={`${container} ${section}`}>
            <figure className="max-w-4xl border-l-2 border-signal pl-5 sm:pl-8">
              <blockquote className="text-xl font-light leading-[1.45] sm:text-3xl sm:leading-[1.35]">
                «{localized(testimonial, "quote", locale)}»
              </blockquote>
              <figcaption className="mt-5 text-sm text-mist">
                <span className="text-paper">{localized(testimonial, "author", locale)}</span>
                {localized(testimonial, "role", locale) && ` · ${localized(testimonial, "role", locale)}`}
              </figcaption>
            </figure>
          </div>
        </section>
      )}
    </>
  );
}
