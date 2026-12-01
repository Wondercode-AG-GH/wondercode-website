import type { Locale } from "@/lib/site";
import { FaqList } from "../FaqList";
import { localized, paragraphs, records, type SanityRecord, type SubpageLabels } from "./localized";
import { SubpageHero, container, section, sectionTitle } from "./SubpageHero";

function joined(doc: SanityRecord, key: string, locale: Locale) {
  return [localized(doc, `${key}White`, locale), localized(doc, `${key}Accent`, locale)]
    .filter(Boolean)
    .join(" ")
    .replace(/\s+/g, " ");
}

/** The process of the industry as a lit path, one step after the other. */
function WorkflowPanel({ title, steps, stepLabel }: { title: string; steps: string[]; stepLabel: string }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line-strong bg-ink/80 backdrop-blur-sm">
      {title && <figcaption className="border-b border-line px-5 py-4 text-sm text-fog sm:px-6">{title}</figcaption>}
      <ol className="relative px-5 py-2 sm:px-6">
        <span aria-hidden="true" className="absolute bottom-8 left-[calc(1.25rem+11px)] top-8 w-px overflow-hidden bg-line-strong sm:left-[calc(1.5rem+11px)]">
          <span className="absolute left-0 top-0 block h-1/4 w-px bg-signal-bright [animation:signal-fall_3.2s_linear_infinite]" />
        </span>
        {steps.map((step, index) => (
          <li key={step} className="relative flex items-center gap-4 py-4">
            <span
              aria-hidden="true"
              className={`relative z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border bg-ink text-xs tabular-nums ${
                index === steps.length - 1 ? "border-signal-bright text-signal-bright" : "border-line-strong text-mist"
              }`}
            >
              {index + 1}
            </span>
            <span className="flex flex-col">
              <span className="text-xs text-mist">
                {stepLabel} {index + 1}
              </span>
              <span className="text-xl font-light tracking-[-0.02em] text-paper">{step}</span>
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

/** One industry page (Sanity type industry) in the site design. */
export function IndustryPageView({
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
  const challenges = records(doc.challenges);
  const capabilities = records(doc.capabilityCards);
  const steps = records(doc.workflowSteps)
    .map((step) => localized(step, "label", locale))
    .filter(Boolean);
  const faqs = records(doc.faqItems)
    .map((item) => ({ question: localized(item, "question", locale), answer: localized(item, "answer", locale) }))
    .filter((faq) => faq.question && faq.answer);

  return (
    <>
      <SubpageHero
        crumbs={[
          { name: labels.home, href: `/${locale}` },
          { name: labels.industries, href: `/${locale}/services/salesforce` },
          { name: title },
        ]}
        title={title}
        lead={paragraphs(text("heroSubline"))}
        cta={labels.cta}
        note={labels.partner}
        aside={
          steps.length > 0 ? (
            <WorkflowPanel title={text("useCaseTitle")} steps={steps} stepLabel={labels.stepLabel} />
          ) : undefined
        }
      />

      {text("contextHeadline") && (
        <section className="border-b border-line">
          <div className={`${container} ${section} grid gap-5 lg:grid-cols-[1fr_1.9fr] lg:gap-12`}>
            <h2 className="text-xl font-normal tracking-[-0.02em] text-signal">{text("contextHeadline")}</h2>
            <div className="flex flex-col gap-5">
              <p className="text-xl font-light leading-[1.5] sm:text-2xl">{text("contextParagraph1")}</p>
              {text("contextParagraph2") && (
                <p className="text-lg leading-relaxed text-fog">{text("contextParagraph2")}</p>
              )}
            </div>
          </div>
        </section>
      )}

      {challenges.length > 0 && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-8`}>{joined(doc, "challengesHeadline", locale)}</h2>
            <ul className="reveal grid gap-x-10 md:grid-cols-3">
              {challenges.map((item) => (
                <li key={String(item._key)} className="border-t border-line py-5">
                  <h3 className="text-xl font-normal tracking-[-0.02em]">{localized(item, "title", locale)}</h3>
                  <p className="mt-2 leading-relaxed text-fog">{localized(item, "description", locale)}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {capabilities.length > 0 && (
        <section className="border-b border-line bg-surface">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-8`}>{joined(doc, "capabilityHeadline", locale)}</h2>
            <ol className="reveal grid gap-x-10 md:grid-cols-3">
              {capabilities.map((item, index) => (
                <li key={String(item._key)} className="grid grid-cols-[2rem_1fr] border-t border-line-strong py-5">
                  <span className="pt-1 text-sm tabular-nums text-mist">{index + 1}</span>
                  <div>
                    <h3 className="text-xl font-normal tracking-[-0.02em]">{localized(item, "title", locale)}</h3>
                    <p className="mt-2 leading-relaxed text-fog">{localized(item, "description", locale)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-6`}>{joined(doc, "faqHeadline", locale) || labels.faqTitle}</h2>
            <FaqList faqs={faqs} />
          </div>
        </section>
      )}
    </>
  );
}
