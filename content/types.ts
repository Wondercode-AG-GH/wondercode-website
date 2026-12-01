import type { ServiceSlug } from "@/lib/site";

export type Faq = { question: string; answer: string };

export type TitledText = { title: string; text: string };

export type FlowColumn = { label: string; nodes: string[] };

export type ProofBar = { label: string; percent: number; display: string };

export type ServiceContent = {
  slug: ServiceSlug;
  name: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  lead: string;
  definitionTitle: string;
  definition: string;
  needsTitle: string;
  needs: TitledText[];
  offeringsTitle: string;
  offeringsLead: string;
  offerings: TitledText[];
  diagramTitle: string;
  diagramText: string;
  flow: FlowColumn[];
  proof?: {
    title: string;
    text: string;
    bars: ProofBar[];
    note: string;
  };
  stepsTitle: string;
  steps: TitledText[];
  stackTitle: string;
  stack: { group: string; items: string[] }[];
  faqTitle: string;
  faqs: Faq[];
  home: { summary: string; points: string[]; quote?: { text: string; author: string } };
  /** Before/after picture for the data warehouse page. Figures are illustrative. */
  visual?: {
    title: string;
    text: string;
    beforeLabel: string;
    afterLabel: string;
    sheets: { name: string; value: string }[];
    kpiLabel: string;
    kpiValue: string;
    updated: string;
    sources: { name: string; time: string }[];
    months: string;
    example: string;
  };
  /** Short line under the hero button, e.g. partner status. */
  partnerLabel?: string;
  cases?: {
    title: string;
    items: { client: string; project: string; metric: string; metricLabel: string; text: string }[];
  };
  clouds?: {
    title: string;
    lead: string;
    link: string;
    items: { slug: string; name: string; text: string }[];
  };
  industries?: {
    title: string;
    lead: string;
    items: { slug: string; name: string }[];
  };
  useCasesTitle?: string;
  useCases?: { title: string; text: string; setup: string }[];
  selfHosting?: {
    title: string;
    text: string[];
    models: { name: string; maker: string; use: string }[];
    footnote: string;
  };
};

export type SiteContent = {
  nav: {
    services: string;
    work: string;
    approach: string;
    company: string;
    faq: string;
    cta: string;
    menu: string;
    skip: string;
    switchLabel: string;
  };
  home: {
    metaTitle: string;
    metaDescription: string;
    eyebrow: string;
    h1: string;
    lead: string;
    primaryCta: string;
    secondaryCta: string;
    logosLabel: string;
    servicesTitle: string;
    servicesLead: string;
    serviceLink: string;
    principlesTitle: string;
    principlesLead: string;
    principles: TitledText[];
    workTitle: string;
    workLead: string;
    workLink: string;
    work: {
      client: string;
      service: string;
      metric: string;
      metricLabel: string;
      text: string;
      href?: string;
    }[];
    approachTitle: string;
    approachLead: string;
    steps: TitledText[];
    companyTitle: string;
    teamPhotoAlt: string;
    companyText: string[];
    facts: { value: string; label: string }[];
    faqTitle: string;
    faqs: Faq[];
  };
  servicePage: {
    breadcrumbHome: string;
    breadcrumbServices: string;
    otherServices: string;
    stepLabel: string;
  };
  subpages: {
    industries: string;
    partner: string;
    audienceTitle: string;
    caseStudy: string;
    problem: string;
    solution: string;
    result: string;
    faqTitle: string;
    otherClouds: string;
    summary: string;
    customer: string;
    imprint: string;
    privacy: string;
  };
  closing: { title: string; text: string; cta: string; mail: string };
  footer: {
    claim: string;
    services: string;
    company: string;
    contact: string;
    imprint: string;
    privacy: string;
    rights: string;
  };
  services: Record<ServiceSlug, ServiceContent>;
};
