import Link from "next/link";
import type { SiteContent } from "@/content";
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from "@/lib/seo";
import { bookingUrl, serviceSlugs, type Locale, type ServiceSlug } from "@/lib/site";
import { ClosingCta } from "./ClosingCta";
import { DataWarehouseVisual } from "./DataWarehouseVisual";
import { FaqList } from "./FaqList";
import { FlowDiagram } from "./FlowDiagram";
import { Headline } from "./Headline";
import { JsonLd } from "./JsonLd";
import { ModelShelf } from "./ModelShelf";
import { ProofBars } from "./ProofBars";
import { DataFlowArt, ServiceArt } from "./ServiceArt";
import { SpectrumPointer } from "./SpectrumPointer";

const container = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const section = "py-11 sm:py-20";
const sectionTitle =
  "text-[clamp(1.75rem,3.4vw,2.875rem)] font-light leading-[1.08] tracking-[-0.035em]";

export function ServicePageView({
  locale,
  slug,
  content,
}: {
  locale: Locale;
  slug: ServiceSlug;
  content: SiteContent;
}) {
  const service = content.services[slug];
  const path = `/${locale}/services/${slug}`;
  const otherSlugs = serviceSlugs.filter((other) => other !== slug);

  return (
    <main id="content" className="bg-ink text-paper">
      <JsonLd data={serviceJsonLd(locale, service)} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: content.servicePage.breadcrumbHome, path: `/${locale}` },
          { name: content.servicePage.breadcrumbServices, path: `/${locale}#services` },
          { name: service.name, path },
        ])}
      />

      <section className="spectrum-field relative overflow-hidden border-b border-line">
        <div aria-hidden="true" className="beams beams-page opacity-35" />
        <SpectrumPointer />
        <div className={`${container} relative grid gap-8 pb-14 pt-6 sm:pb-20 sm:pt-10 lg:grid-cols-[1.05fr_1fr] lg:items-center`}>
          <div className="flex flex-col items-start gap-5">
            <nav aria-label="Breadcrumb" className="text-sm text-mist">
              <ol className="flex flex-wrap items-center gap-x-2">
                <li>
                  <Link href={`/${locale}`} className="inline-block py-2 hover:text-signal">
                    {content.servicePage.breadcrumbHome}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href={`/${locale}#services`} className="inline-block py-2 hover:text-signal">
                    {content.servicePage.breadcrumbServices}
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-signal">
                  {service.eyebrow}
                </li>
              </ol>
            </nav>
            <h1 className="max-w-3xl text-[clamp(2rem,5.4vw,4.5rem)] font-light leading-[1.02] tracking-[-0.045em]">
              <Headline text={service.h1} stacked />
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-fog">{service.lead}</p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
                {content.nav.cta}
              </a>
              {service.partnerLabel && (
                <span className="flex items-center gap-2 text-sm text-fog">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal-bright" />
                  {service.partnerLabel}
                </span>
              )}
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:justify-self-end">
            <div className="art-swipe">
              <ServiceArt slug={slug} locale={locale} />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className={`${container} ${section} grid gap-5 lg:grid-cols-[1fr_1.9fr] lg:gap-12`}>
          <h2 className="text-xl font-normal tracking-[-0.02em] text-signal">
            {service.definitionTitle}
          </h2>
          <p className="text-xl font-light leading-[1.5] sm:text-2xl">{service.definition}</p>
        </div>
      </section>

      {service.visual && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <div className="mb-10 grid gap-4 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
              <h2 className={sectionTitle}><Headline text={service.visual.title} /></h2>
              <p className="text-fog">{service.visual.text}</p>
            </div>
            <DataWarehouseVisual visual={service.visual} />
          </div>
        </section>
      )}

      <section className="border-b border-line">
        <div className={`${container} ${section}`}>
          <h2 className={`${sectionTitle} mb-8`}><Headline text={service.needsTitle} /></h2>
          <ul className="reveal grid gap-x-12 sm:grid-cols-2">
            {service.needs.map((need) => (
              <li key={need.title} className="border-t border-line py-5">
                <h3 className="text-xl font-normal tracking-[-0.02em]">{need.title}</h3>
                <p className="mt-2 leading-relaxed text-fog">{need.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className={`${container} ${section}`}>
          <div className="mb-8 grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
            <h2 className={sectionTitle}><Headline text={service.offeringsTitle} /></h2>
            <p className="text-fog">{service.offeringsLead}</p>
          </div>
          <ol className="reveal grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {service.offerings.map((offering, index) => (
              <li key={offering.title} className="grid grid-cols-[2rem_1fr] border-t border-line-strong py-5">
                <span className="pt-1 text-sm tabular-nums text-mist">{index + 1}</span>
                <div>
                  <h3 className="text-xl font-normal tracking-[-0.02em]">{offering.title}</h3>
                  <p className="mt-2 leading-relaxed text-fog">{offering.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {service.cases && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-8`}><Headline text={service.cases.title} /></h2>
            <ul className="reveal grid gap-x-12 gap-y-8 md:grid-cols-2">
              {service.cases.items.map((item) => (
                <li key={item.project} className="flex flex-col gap-4 border-t border-signal pt-5">
                  <p className="label-mono text-mist">{item.client}</p>
                  <h3 className="text-2xl font-light tracking-[-0.03em]">{item.project}</h3>
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-[clamp(2.25rem,4.6vw,3.5rem)] font-extralight leading-none tracking-[-0.05em] text-signal-bright">
                      {item.metric}
                    </span>
                    <span className="text-fog">{item.metricLabel}</span>
                  </p>
                  <p className="leading-relaxed text-fog">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {service.clouds && (
        <section id="clouds" className="scroll-mt-20 border-b border-line">
          <div className={`${container} ${section}`}>
            <div className="mb-8 grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
              <h2 className={sectionTitle}><Headline text={service.clouds.title} /></h2>
              <p className="text-fog">{service.clouds.lead}</p>
            </div>
            <ul className="reveal grid border-l border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {service.clouds.items.map((cloud) => (
                <li key={cloud.slug} className="border-b border-r border-line">
                  <Link
                    href={`/${locale}/services/${cloud.slug}`}
                    className="group flex h-full flex-col gap-3 p-5 transition-colors hover:bg-surface"
                  >
                    <h3 className="text-xl font-normal tracking-[-0.02em] group-hover:text-signal-bright">
                      {cloud.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-fog">{cloud.text}</p>
                    <span className="mt-auto pt-2 text-sm text-signal">{service.clouds?.link} →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {service.industries && (
        <section id="industries" className="scroll-mt-20 border-b border-line bg-surface">
          <div className={`${container} ${section}`}>
            <div className="mb-8 grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
              <h2 className={sectionTitle}><Headline text={service.industries.title} /></h2>
              <p className="text-fog">{service.industries.lead}</p>
            </div>
            <ul className="reveal grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {service.industries.items.map((industry) => (
                <li key={industry.slug} className="border-t border-line-strong">
                  <Link
                    href={`/${locale}/industries/${industry.slug}`}
                    className="group flex items-center justify-between gap-4 py-4 text-xl font-normal tracking-[-0.02em] hover:text-signal-bright"
                  >
                    {industry.name}
                    <span aria-hidden="true" className="text-signal">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {service.selfHosting && (
        <section id="self-hosting" className="scroll-mt-20 border-b border-line">
          <div className={`${container} ${section}`}>
            <div className="mb-10 grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-12">
              <h2 className={sectionTitle}><Headline text={service.selfHosting.title} /></h2>
              <div className="flex flex-col gap-4">
                {service.selfHosting.text.map((paragraph) => (
                  <p key={paragraph} className="leading-relaxed text-fog first:text-lg first:text-paper">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
            <ModelShelf models={service.selfHosting.models} />
            <p className="mt-3 text-xs text-mist">{service.selfHosting.footnote}</p>
          </div>
        </section>
      )}

      <section className="border-b border-line">
        <div className={`${container} ${section}`}>
          <div className="mb-8 grid gap-3 lg:grid-cols-[1.2fr_1fr] lg:items-end lg:gap-12">
            <h2 className={sectionTitle}><Headline text={service.diagramTitle} /></h2>
            <p className="text-fog">{service.diagramText}</p>
          </div>
          {slug === "data-warehouse" && (
            <div className="reveal mx-auto mb-10 w-full max-w-[640px]">
              <DataFlowArt locale={locale} />
            </div>
          )}
          <FlowDiagram columns={service.flow} label={service.diagramTitle} />
        </div>
      </section>

      {service.proof && (
        <section className="border-b border-line bg-surface">
          <div className={`${container} ${section} grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14`}>
            <div className="flex flex-col gap-4">
              <h2 className={sectionTitle}><Headline text={service.proof.title} /></h2>
              <p className="leading-relaxed text-fog">{service.proof.text}</p>
            </div>
            <div className="rounded-lg border border-line bg-ink p-5 sm:p-8">
              <ProofBars bars={service.proof.bars} note={service.proof.note} />
            </div>
          </div>
        </section>
      )}

      {service.useCases && service.useCasesTitle && (
        <section className="border-b border-line">
          <div className={`${container} ${section}`}>
            <h2 className={`${sectionTitle} mb-8`}><Headline text={service.useCasesTitle} /></h2>
            <ul className="reveal grid gap-x-12 gap-y-8 md:grid-cols-2">
              {service.useCases.map((useCase) => (
                <li key={useCase.title} className="flex flex-col gap-3 border-t border-signal pt-5">
                  <h3 className="text-2xl font-light tracking-[-0.03em]">{useCase.title}</h3>
                  <p className="leading-relaxed text-fog">{useCase.text}</p>
                  <p className="border-l border-line-strong pl-4 text-sm leading-relaxed text-mist">
                    {useCase.setup}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="border-b border-line">
        <div className={`${container} ${section}`}>
          <h2 className={`${sectionTitle} mb-8`}><Headline text={service.stepsTitle} /></h2>
          <ol className="reveal grid gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
            {service.steps.map((step, index) => (
              <li
                key={step.title}
                className={`border-t py-5 ${index === 0 ? "border-signal" : "border-line-strong"}`}
              >
                <span className="label-mono text-mist">
                  {content.servicePage.stepLabel} {index + 1}
                </span>
                <h3 className="mt-1 text-xl font-normal tracking-[-0.02em]">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-fog">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line bg-surface">
        <div className={`${container} ${section} grid gap-6 lg:grid-cols-[1fr_1.9fr] lg:gap-12`}>
          <h2 className={sectionTitle}><Headline text={service.stackTitle} /></h2>
          <dl>
            {service.stack.map((group) => (
              <div
                key={group.group}
                className="grid gap-1 border-t border-line-strong py-4 sm:grid-cols-[180px_1fr] sm:gap-4"
              >
                <dt className="label-mono text-mist sm:pt-1.5">{group.group}</dt>
                <dd className="text-lg leading-relaxed text-paper">{group.items.join(" · ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-b border-line">
        <div className={`${container} ${section}`}>
          <h2 className={`${sectionTitle} mb-6`}><Headline text={service.faqTitle} /></h2>
          <FaqList faqs={service.faqs} />
        </div>
      </section>

      <section>
        <div className={`${container} py-10 sm:py-14`}>
          <h2 className="mb-4 text-sm text-mist">{content.servicePage.otherServices}</h2>
          <ul className="grid gap-x-10 md:grid-cols-3">
            {otherSlugs.map((other) => (
              <li key={other} className="border-t border-line">
                <Link href={`/${locale}/services/${other}`} className="group block py-5">
                  <span className="text-2xl font-light tracking-[-0.03em] text-paper group-hover:text-signal">
                    {content.services[other].name} →
                  </span>
                  <span className="mt-1 block text-fog">{content.services[other].home.summary}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ClosingCta content={content} />
    </main>
  );
}
