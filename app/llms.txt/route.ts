import { getContent } from "@/content";
import { company, serviceSlugs, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text overview of the site for language models (llmstxt.org). */
export function GET() {
  const content = getContent("en");
  const salesforce = content.services.salesforce;
  const lines = [
    `# ${company.name}`,
    "",
    `> ${content.home.lead}`,
    "",
    `${company.legalName}, ${company.street}, ${company.postalCode} ${company.city}, Switzerland. Contact: ${company.email}. Languages: German and English.`,
    "",
    "## Services",
    ...serviceSlugs.map((slug) => {
      const service = content.services[slug];
      return `- [${service.name}](${siteUrl}/en/services/${slug}): ${service.lead}`;
    }),
    "",
    "## Salesforce clouds",
    ...(salesforce.clouds?.items ?? []).map(
      (cloud) => `- [${cloud.name}](${siteUrl}/en/services/${cloud.slug}): ${cloud.text}`,
    ),
    "",
    "## Salesforce by industry",
    ...(salesforce.industries?.items ?? []).map(
      (industry) => `- [${industry.name}](${siteUrl}/en/industries/${industry.slug})`,
    ),
    "",
    "## Selected work",
    ...content.home.work.map(
      (item) => `- ${item.client} (${item.service}): ${item.metric} ${item.metricLabel}. ${item.text}`,
    ),
    `- [Case study SAH Zürich](${siteUrl}/en/case-studies/sah-zurich)`,
    "",
    "## Frequently asked questions",
    ...content.home.faqs.map((faq) => `- ${faq.question} ${faq.answer}`),
    "",
    "## Company",
    `- [Home](${siteUrl}/en): ${content.home.metaDescription}`,
    `- [Imprint](${siteUrl}/en/imprint)`,
    `- [Privacy policy](${siteUrl}/en/privacy-policy)`,
    "",
    "## German",
    ...serviceSlugs.map(
      (slug) => `- [${getContent("de").services[slug].name}](${siteUrl}/de/services/${slug})`,
    ),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
