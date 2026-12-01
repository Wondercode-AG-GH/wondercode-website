import type { SiteContent } from "@/content";
import type { SubpageLabels } from "./localized";

/** The few fixed words the Sanity-driven pages need, taken from the site content. */
export function subpageLabels(content: SiteContent): SubpageLabels {
  const clouds = content.services.salesforce.clouds;
  return {
    home: content.servicePage.breadcrumbHome,
    services: content.servicePage.breadcrumbServices,
    industries: content.subpages.industries,
    work: content.nav.work,
    cta: content.nav.cta,
    partner: content.subpages.partner,
    audienceTitle: content.subpages.audienceTitle,
    caseStudy: content.subpages.caseStudy,
    problem: content.subpages.problem,
    solution: content.subpages.solution,
    result: content.subpages.result,
    faqTitle: content.subpages.faqTitle,
    otherClouds: content.subpages.otherClouds,
    cloudLink: clouds?.link ?? "",
    clouds: clouds?.items ?? [],
    summary: content.subpages.summary,
    customer: content.subpages.customer,
    stepLabel: content.servicePage.stepLabel,
  };
}
