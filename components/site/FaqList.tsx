import type { Faq } from "@/content";

/** Native disclosure list. Answers are in the HTML, so crawlers can read them. */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group border-b border-line">
          <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-4">
            <h3 className="text-lg font-normal tracking-[-0.015em] text-paper sm:text-xl">
              {faq.question}
            </h3>
            <span
              aria-hidden="true"
              className="shrink-0 text-2xl font-light text-signal transition-transform duration-300 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="max-w-3xl pb-6 leading-relaxed text-fog">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
