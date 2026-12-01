import Link from "next/link";
import type { Locale } from "@/lib/site";
import { FaqList } from "../FaqList";
import { ServiceArt } from "../ServiceArt";
import { localized, paragraphs, records, type SanityRecord, type SubpageLabels } from "./localized";
import { SubpageHero, container, section, sectionTitle } from "./SubpageHero";

const metricKeys = ["efficiency", "timeToValue", "userAdoption"] as const;

/** One Salesforce cloud (Sanity type salesforceEcosystem) in the site design. */
export function CloudPageView({
  doc,
  locale,
  labels,
}: {
  doc: SanityRecord;
  locale: Locale;
  labels: SubpageLabels;
}) {
  const text = (key: string) => localized(doc, key, locale);
  const title = text("title");
  const slug = (doc.slug as { current?: string } | undefined)?.current ?? "";
  const scope = records(doc.scopeCards);
  const audience = records(doc.targetAudience);
  const faqs = records(doc.faqItems)
    .map((item) => ({ question: localized(item, "question", locale), answer: localized(item, "answer", locale) }))
    .filter((faq) => faq.question && faq.answer);
  const metrics = (doc.caseStudyMetrics ?? {}) as SanityRecord;
  const metricItems = metricKeys
    .map((key) => ({
      value: localized(metrics, key, locale),
      heading: localized(metrics, `${key}Heading`, locale),
      label: localized(metrics, `${key}Label`, locale),
    }))
    .filter((metric) => metric.value);
  const story = [
    { label: labels.problem, text: text("caseStudyProblem") },
    { label: labels.solution, text: text("caseStudySolution") },
    { label: labels.result, text: text("caseStudyResult") },
  ].filter((part) => part.text);
  const scopeTitle = [text("scopeHeadlineWhite"), text("scopeHeadlineAccent")].filter(Boolean).join(" ") || text("scopeHeadline");
  const otherClouds = labels.clouds.filter((cloud) => cloud.slug !== slug);

  return (
    <>
      <SubpageHero
        crumbs={[
          { name: labels.home, href: `/${locale}` },
          { name: "Salesforce", href: `/${locale}/services/salesforce` },
          { name: title },
        ]}
        title={title}
        lead={paragraphs(text("heroSubline"))}
        cta={labels.cta}
        note={labels.partner}
        aside={
          <div className="art-swipe">
            <ServiceArt slug="salesforce" locale={locale} />
          </div>
        }
      />

      {text("definitionText") && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <p className="max-w-4xl text-xl font-light leading-[1.5] sm:text-2xl">{text("definitionText")}</p>
          </div>
        </section>
      )}

      {audience.length > 0 && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-8`}>{labels.audienceTitle}</h2>
            <ul className="reveal grid gap-x-12 sm:grid-cols-2">
              {audience.map((item) => (
                <li key={String(item._key)} className="flex gap-3 border-t border-line py-4 text-lg text-paper">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-signal-bright" />
                  {localized(item, "text", locale)}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {scope.length > 0 && (
        <section className="border-b border-line bg-surface">
          <div className={`${container} ${section}`}>
            {scopeTitle && <h2 className={`${sectionTitle} mb-8 max-w-3xl`}>{scopeTitle}</h2>}
            <ol className="reveal grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {scope.map((card, index) => (
                <li key={String(card._key)} className="grid grid-cols-[2rem_1fr] border-t border-line-strong py-5">
                  <span className="pt-1 text-sm tabular-nums text-mist">{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-normal tracking-[-0.02em]">{localized(card, "title", locale)}</h3>
                    <p className="mt-2 leading-relaxed text-fog">{localized(card, "description", locale)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {text("caseStudyHeadline") && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <p className="mb-3 text-sm text-signal">{text("caseStudyEyebrow") || labels.caseStudy}</p>
            <h2 className={`${sectionTitle} max-w-4xl`}>{text("caseStudyHeadline")}</h2>
            {text("caseStudySubline") && <p className="mt-3 text-fog">{text("caseStudySubline")}</p>}

            {metricItems.length > 0 && (
              <dl className="reveal mt-10 grid border-l border-t border-line-strong sm:grid-cols-3">
                {metricItems.map((metric) => (
                  <div key={metric.heading + metric.value} className="flex flex-col gap-2 border-b border-r border-line-strong p-5">
                    <dt className="text-xs uppercase tracking-[0.08em] text-mist">{metric.heading}</dt>
                    <dd className="text-[clamp(2.25rem,4.4vw,3.5rem)] font-extralight leading-none tracking-[-0.05em] text-signal-bright">
                      {metric.value}
                    </dd>
                    <dd className="text-sm leading-relaxed text-fog">{metric.label}</dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="reveal mt-10 grid gap-x-10 md:grid-cols-3">
              {story.map((part, index) => (
                <div key={part.label} className={`border-t py-5 ${index === 2 ? "border-signal" : "border-line-strong"}`}>
                  <h3 className="text-sm text-mist">{part.label}</h3>
                  <p className="mt-2 leading-relaxed text-fog">{part.text}</p>
                </div>
              ))}
            </div>

            {text("caseStudyQuoteText") && (
              <figure className="mt-10 max-w-4xl border-l-2 border-signal pl-5 sm:pl-8">
                <blockquote className="text-xl font-light leading-[1.45] sm:text-2xl">
                  «{text("caseStudyQuoteText")}»
                </blockquote>
                {text("caseStudyQuoteAuthor") && (
                  <figcaption className="mt-4 text-sm text-mist">{text("caseStudyQuoteAuthor")}</figcaption>
                )}
              </figure>
            )}
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-6`}>{labels.faqTitle}</h2>
            <FaqList faqs={faqs} />
          </div>
        </section>
      )}

      <section>
        <div className={`${container} py-10 sm:py-14`}>
          <h2 className="mb-4 text-sm text-mist">{labels.otherClouds}</h2>
          <ul className="grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
            {otherClouds.map((cloud) => (
              <li key={cloud.slug} className="border-b border-r border-line">
                <Link href={`/${locale}/services/${cloud.slug}`} className="group flex h-full flex-col gap-2 p-5 hover:bg-surface">
                  <span className="text-lg text-paper group-hover:text-signal-bright">{cloud.name} →</span>
                  <span className="text-sm leading-relaxed text-fog">{cloud.text}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
