import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ClientLogos } from "@/components/site/ClientLogos";
import { ClosingCta } from "@/components/site/ClosingCta";
import { FaqList } from "@/components/site/FaqList";
import { Headline } from "@/components/site/Headline";
import { JsonLd } from "@/components/site/JsonLd";
import { ServiceArt } from "@/components/site/ServiceArt";
import { SpectrumPointer } from "@/components/site/SpectrumPointer";
import { getContent } from "@/content";
import { buildMetadata, faqJsonLd } from "@/lib/seo";
import { bookingUrl, isLocale, serviceSlugs } from "@/lib/site";

type PageProps = { params: Promise<{ locale: string }> };

const container = "mx-auto w-full max-w-[1240px] px-5 sm:px-8";
const section = "py-11 sm:py-20";
const sectionTitle =
  "text-[clamp(1.875rem,3.8vw,3.25rem)] font-light leading-[1.05] tracking-[-0.04em]";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { home } = getContent(locale);
  return buildMetadata({ locale, title: home.metaTitle, description: home.metaDescription });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);
  const { home } = content;

  return (
    <main id="content" className="bg-ink text-paper">
      <JsonLd data={faqJsonLd(home.faqs)} />

      <section className="spectrum-field relative overflow-hidden">
        <div aria-hidden="true" className="beams beams-hero" />
        <SpectrumPointer />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-signal/15"
        />
        <div className={`${container} relative pb-32 pt-10 sm:pb-52 sm:pt-20 lg:min-h-[640px]`}>
          <div className="flex max-w-4xl flex-col items-start gap-6">
            <p className="label-mono text-signal">{home.eyebrow}</p>
            <h1 className="text-[clamp(2rem,6.4vw,5.25rem)] font-light leading-[1] tracking-[-0.05em]">
              <Headline text={home.h1} stacked />
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-fog sm:text-xl">{home.lead}</p>
            <div className="flex flex-wrap items-center gap-3">
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
                {home.primaryCta}
              </a>
              <a href="#services" className="button-quiet bg-ink/60">
                {home.secondaryCta}
              </a>
            </div>
          </div>
        </div>
      </section>

      <ClientLogos label={home.logosLabel} />

      <section id="services" className="scroll-mt-16">
        <div className={`${container} ${section}`}>
          <div className="mb-6 grid gap-3 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-12">
            <h2 className={sectionTitle}><Headline text={home.servicesTitle} /></h2>
            <p className="text-fog">{home.servicesLead}</p>
          </div>
          <ul>
            {serviceSlugs.map((slug, index) => {
              const service = content.services[slug];
              const sketchLeft = index % 2 === 1;
              return (
                <li key={slug} className="border-t border-line">
                  <Link
                    href={`/${locale}/services/${slug}`}
                    className="group grid items-center gap-x-12 gap-y-6 py-9 md:grid-cols-2 lg:py-14"
                  >
                    <div className={`flex flex-col gap-3 ${sketchLeft ? "md:order-2" : ""}`}>
                      <span className="label-mono text-mist">0{index + 1} · {service.eyebrow}</span>
                      <h3 className="text-[clamp(2rem,4.6vw,3.75rem)] font-light leading-none tracking-[-0.045em] transition-colors group-hover:text-signal-bright">
                        {service.name}
                      </h3>
                      <p className="max-w-md text-lg leading-relaxed text-fog">{service.home.summary}</p>
                      <p className="text-sm text-mist">{service.home.points.join(" · ")}</p>
                      {service.home.quote && (
                        <span className="mt-2 block border-l-2 border-signal pl-4">
                          <span className="accent-serif block max-w-md text-2xl !leading-[1.25] text-paper">
                            «{service.home.quote.text}»
                          </span>
                          <span className="label-mono mt-3 block text-mist">{service.home.quote.author}</span>
                        </span>
                      )}
                      <span className="mt-1 text-signal">{home.serviceLink} →</span>
                    </div>
                    <div className={`reveal relative mx-auto w-full max-w-[560px] ${sketchLeft ? "md:order-1 md:mr-auto md:ml-0" : "md:ml-auto md:mr-0"}`}>
                      <div className="art-swipe">
                        <ServiceArt slug={slug} locale={locale} />
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="company" className="scroll-mt-16 border-y border-line bg-surface">
        <div className={`${container} ${section} grid gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
          <div className="flex flex-col gap-8">
            <h2 className={sectionTitle}><Headline text={home.companyTitle} /></h2>
            <figure className="reveal">
              <div className="overflow-hidden rounded-lg border border-line-strong">
                <Image
                  src="/team/wondercode-team.jpg"
                  alt={home.teamPhotoAlt}
                  width={2000}
                  height={1561}
                  sizes="(min-width: 1024px) 460px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            </figure>
          </div>
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-4">
              {home.companyText.map((paragraph, index) => (
                <p
                  key={paragraph}
                  className={index === 0 ? "text-xl leading-relaxed sm:text-2xl sm:leading-[1.45]" : "text-lg leading-relaxed text-fog"}
                >
                  {paragraph}
                </p>
              ))}
            </div>
            <dl className="reveal grid grid-cols-2 border-l border-t border-line-strong sm:grid-cols-4">
              {home.facts.map((fact) => (
                <div key={fact.label} className="flex flex-col-reverse gap-2 border-b border-r border-line-strong p-4 sm:p-5">
                  <dt className="text-sm text-mist">{fact.label}</dt>
                  <dd className="text-4xl font-extralight leading-none tracking-[-0.05em] text-signal-bright sm:text-5xl">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section>
        <div className={`${container} ${section} grid gap-8 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
          <div className="flex flex-col gap-3">
            <h2 className={sectionTitle}><Headline text={home.principlesTitle} /></h2>
            <p className="text-fog">{home.principlesLead}</p>
          </div>
          <ul className="reveal grid gap-x-10 sm:grid-cols-2">
            {home.principles.map((principle) => (
              <li key={principle.title} className="border-t border-line py-5">
                <h3 className="text-xl font-normal tracking-[-0.02em]">{principle.title}</h3>
                <p className="mt-2 leading-relaxed text-fog">{principle.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="work" className="scroll-mt-16 border-t border-line">
        <div className={`${container} pb-6 pt-14 sm:pt-20`}>
          <div className="grid gap-3 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-12">
            <h2 className={sectionTitle}><Headline text={home.workTitle} /></h2>
            <p className="text-fog">{home.workLead}</p>
          </div>
        </div>
        <ul>
          {home.work.map((item) => {
            const row = (
              <div className={`${container} grid items-baseline gap-x-10 gap-y-2 py-7 md:grid-cols-[1fr_1.2fr] lg:grid-cols-[0.9fr_1.2fr_220px]`}>
                <p className="flex flex-col gap-1">
                  <span className="text-[clamp(2.75rem,6vw,4.75rem)] font-extralight leading-none tracking-[-0.05em]">
                    {item.metric}
                  </span>
                  <span className="text-fog">{item.metricLabel}</span>
                </p>
                <div>
                  <h3 className="text-2xl font-normal tracking-[-0.025em]">{item.client}</h3>
                  <p className="mt-1 max-w-md leading-relaxed text-fog">{item.text}</p>
                </div>
                <p className="text-sm text-mist lg:text-right">
                  {item.service}
                  {item.href && <span className="mt-1 block text-signal">{home.workLink} →</span>}
                </p>
              </div>
            );
            return (
              <li key={item.client} className="border-t border-line">
                {item.href ? (
                  <Link href={`/${locale}${item.href}`} className="block hover:bg-surface">
                    {row}
                  </Link>
                ) : (
                  row
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <section id="approach" className="scroll-mt-16 border-t border-line bg-surface">
        <div className={`${container} ${section}`}>
          <div className="mb-8 grid gap-3 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-12">
            <h2 className={sectionTitle}><Headline text={home.approachTitle} /></h2>
            <p className="text-fog">{home.approachLead}</p>
          </div>
          <ol className="reveal grid gap-x-10 md:grid-cols-3">
            {home.steps.map((step, index) => (
              <li
                key={step.title}
                className={`border-t py-5 ${index === 0 ? "border-signal" : "border-line-strong"}`}
              >
                <span className="label-mono text-mist">
                  {content.servicePage.stepLabel} {index + 1}
                </span>
                <h3 className="mt-1 text-2xl font-light tracking-[-0.03em]">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-fog">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="faq" className="scroll-mt-16 border-t border-line">
        <div className={`${container} ${section} grid gap-6 lg:grid-cols-[1fr_1.5fr] lg:gap-16`}>
          <h2 className={sectionTitle}><Headline text={home.faqTitle} /></h2>
          <FaqList faqs={home.faqs} />
        </div>
      </section>

      <ClosingCta content={content} />
    </main>
  );
}
