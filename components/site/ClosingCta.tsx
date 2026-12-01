import type { SiteContent } from "@/content";
import { bookingUrl, company } from "@/lib/site";
import { Headline } from "./Headline";
import { SpectrumPointer } from "./SpectrumPointer";

export function ClosingCta({ content }: { content: SiteContent }) {
  return (
    <section id="contact" className="spectrum-field relative overflow-hidden border-t border-line">
      <div aria-hidden="true" className="beams beams-closing" />
      <SpectrumPointer />
      <div className="relative mx-auto flex w-full max-w-[1240px] flex-col items-start gap-6 px-5 pb-40 pt-16 sm:px-8 sm:pb-48 sm:pt-24">
        <h2 className="max-w-3xl text-[clamp(2.25rem,6vw,4.75rem)] font-light leading-[1] tracking-[-0.045em]">
          <Headline text={content.closing.title} stacked />
        </h2>
        <p className="max-w-lg text-lg text-fog">{content.closing.text}</p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="button-primary">
            {content.closing.cta}
          </a>
          <p className="text-fog">
            {content.closing.mail}{" "}
            <a
              href={`mailto:${company.email}`}
              className="inline-block py-3 text-paper underline decoration-line-strong underline-offset-4 hover:text-signal"
            >
              {company.email}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
