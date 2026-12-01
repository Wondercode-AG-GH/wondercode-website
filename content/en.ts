import type { SiteContent } from "./types";

export const en: SiteContent = {
  nav: {
    services: "Services",
    work: "Work",
    approach: "Approach",
    company: "About",
    faq: "FAQ",
    cta: "Book a call",
    menu: "Menu",
    skip: "Skip to content",
    switchLabel: "Change language",
  },
  home: {
    metaTitle: "Data Warehouse, Software & AI from Zurich | Wondercode",
    metaDescription:
      "Wondercode builds data warehouses, custom software, AI models and Salesforce solutions for Swiss companies.",
    eyebrow: "Data Warehouse · Software Development · AI Models · Salesforce",
    h1: "Software, data and AI|that move your business forward.",
    lead: "Wondercode is an engineering studio based in Zurich. We build data warehouses, custom software, AI models and Salesforce solutions that run day to day and pay off.",
    primaryCta: "Book a call",
    secondaryCta: "View services",
    logosLabel: "Companies that build with us",
    servicesTitle: "Four services. Each strong on its own.",
    servicesLead:
      "Take exactly the service you need. Each one has its own team setup, its own process and a clear result.",
    serviceLink: "View service",
    principlesTitle: "Built by engineers. Not by slide decks.",
    principlesLead: "Four things hold in every project, whichever service you choose.",
    principles: [
      {
        title: "The founders build with you",
        text: "You work directly with the people who design and program your system. No handover to a junior team.",
      },
      {
        title: "You own the code",
        text: "Source code, data model and documentation go to you. You are not tied to us.",
      },
      {
        title: "Data stays in Switzerland",
        text: "We run systems on Swiss infrastructure and align them with the Swiss data protection act (nFADP).",
      },
      {
        title: "Shipped with tests",
        text: "Automated tests, code reviews and traceable releases are standard, not an extra.",
      },
    ],
    workTitle: "Results you can measure.",
    workLead: "A selection of projects in software, AI and Salesforce.",
    workLink: "Read case study",
    work: [
      {
        client: "SAH Zürich",
        service: "Software Development · MyICT",
        metric: "1,000+",
        metricLabel: "users on one platform",
        text: "With MyICT more than 1,000 users work in the same software and manage their courses there. One platform replaces five separate systems.",
        href: "/case-studies/sah-zurich",
      },
      {
        client: "Spitex Kaufmann",
        service: "Software Development · Process optimisation",
        metric: "−8 hrs",
        metricLabel: "admin time saved per week",
        text: "A process optimisation tool takes recurring admin work off the team. Planning and documentation run in one place.",
      },
      {
        client: "Otia Health",
        service: "AI Models · Swiss German speech recognition",
        metric: "−32%",
        metricLabel: "recognition errors compared with the standard model",
        text: "An AI model we trained on Swiss German. It runs locally, and no recording leaves the building.",
      },
      {
        client: "Histocom",
        service: "Salesforce",
        metric: "−75%",
        metricLabel: "time spent per quote",
        text: "Quoting process rebuilt and automated. Go-live after 28 days.",
      },
      {
        client: "Chimpy",
        service: "Salesforce",
        metric: "−60%",
        metricLabel: "time to first response",
        text: "Requests for more than 4,000 power bank stations arrive in one place and are answered faster.",
      },
    ],
    approachTitle: "Short paths. Something running early.",
    approachLead:
      "Every project follows the same three steps. You always know where we stand and what it costs.",
    steps: [
      {
        title: "Understand",
        text: "We look at your systems, data and processes. You get a clear view of what pays off, in which order, with a quote and a cost ceiling.",
      },
      {
        title: "Build",
        text: "A small team builds in short stages. Every week you see progress in the running system and help decide.",
      },
      {
        title: "Run",
        text: "After go-live we monitor, maintain and extend the system. Or we hand it over cleanly to your team.",
      },
    ],
    companyTitle: "A small team with real depth.",
    teamPhotoAlt: "Three members of the Wondercode team in front of the Wondercode booth at an industry event",
    companyText: [
      "Wondercode AG is a technology company founded by developers and based in Zurich. We work for SMEs and mid-sized companies in the DACH region.",
      "Many projects start with the same question: how do we bring data, software and processes together so they work day to day? That is what we work on.",
    ],
    facts: [
      { value: "15+", label: "years of experience" },
      { value: "50+", label: "projects delivered" },
      { value: "4", label: "languages in our products" },
      { value: "CH", label: "hosting and data residency" },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        question: "What does Wondercode do?",
        answer:
          "Wondercode AG is an engineering studio from Zurich. We build data warehouses, custom software, AI solutions and Salesforce systems for companies in Switzerland and the DACH region. Each service can be booked on its own.",
      },
      {
        question: "Which companies do you work for?",
        answer:
          "SMEs and mid-sized companies with a concrete goal: numbers everyone trusts, an application that cannot be bought off the shelf, an AI project that needs to reach production, or a Salesforce the sales team actually uses.",
      },
      {
        question: "What does a project cost?",
        answer:
          "It depends on scope. After a first call and a short analysis you get a quote with a clear scope and a cost ceiling. You know before the start what you get and what it costs.",
      },
      {
        question: "Where is our data stored?",
        answer:
          "By default we run systems on infrastructure in Switzerland and align them with the Swiss data protection act (nFADP). If you specify another environment, such as your own cloud, we build there.",
      },
      {
        question: "Who owns the code?",
        answer:
          "You do. Source code, data model and documentation are handed over to you. You can continue with us, with your own team or with another partner.",
      },
    ],
  },
  servicePage: {
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    otherServices: "More services",
    stepLabel: "Step",
  },
  subpages: {
    industries: "Industries",
    partner: "Certified Salesforce partner",
    audienceTitle: "Who this is for",
    caseStudy: "Case study",
    problem: "Starting point",
    solution: "Solution",
    result: "Result",
    faqTitle: "Frequently asked questions",
    otherClouds: "More Salesforce clouds",
    summary: "In short",
    customer: "The client",
    imprint: "Imprint",
    privacy: "Privacy policy",
  },
  closing: {
    title: "Let's build your system|together.",
    text: "A first call with one of the founders. 30 minutes, no obligation, with an honest assessment.",
    cta: "Book a call",
    mail: "Or write to us:",
  },
  footer: {
    claim: "Engineering studio from Zurich for data warehouse, software, AI and Salesforce.",
    services: "Services",
    company: "Company",
    contact: "Contact",
    imprint: "Imprint",
    privacy: "Privacy policy",
    rights: "All rights reserved.",
  },
  services: {
    "data-warehouse": {
      slug: "data-warehouse",
      name: "Data Warehouse",
      metaTitle: "Data Warehouse Consulting Switzerland | Wondercode",
      metaDescription:
        "We build your data warehouse: all systems in one place, verified KPIs, dashboards and a data foundation for AI. From Zurich, with data residency in Switzerland.",
      eyebrow: "Data Warehouse",
      h1: "Data warehouse: numbers everyone in the company trusts.",
      lead: "We bring your data from ERP, CRM and accounting into one place and turn it into KPIs that are the same in every report.",
      definitionTitle: "What is a data warehouse?",
      definition:
        "A data warehouse is a central database in which the data from all of a company's systems is combined, cleaned and modelled consistently. It is the single source for reports, dashboards and AI applications. Instead of collecting numbers from several tools by hand in Excel, everyone queries the same verified data.",
      needsTitle: "Signs that you need one",
      needs: [
        {
          title: "Every department has different numbers",
          text: "Sales, finance and management calculate the same revenue differently. Meetings revolve around which number is right.",
        },
        {
          title: "Reporting is manual work in Excel",
          text: "Every month someone exports data from several systems and pastes it together. It takes days and depends on one person.",
        },
        {
          title: "AI fails because of the data",
          text: "Assistants and agents need clean, documented data. Without that foundation every AI project stays a pilot.",
        },
        {
          title: "The old system is reaching its end",
          text: "Queries are slow, the licence is running out or nobody understands how the numbers are produced.",
        },
      ],
      offeringsTitle: "What we build for you",
      offeringsLead:
        "From the first overview to ongoing operations. You can start with a single building block.",
      offerings: [
        {
          title: "Data check",
          text: "Within days you know where your data lives, how good it is and what the first sensible step costs.",
        },
        {
          title: "Data warehouse build",
          text: "You bring ERP, CRM and accounting into one place and work with numbers everyone relies on.",
        },
        {
          title: "Reporting and dashboards",
          text: "You replace Excel reporting with reports that update themselves.",
        },
        {
          title: "Cloud migration",
          text: "You retire your old data warehouse without a single report going missing.",
        },
        {
          title: "AI-ready data",
          text: "You create the clean, documented foundation that assistants and agents need.",
        },
        {
          title: "Operations and cost control",
          text: "You hand over operations and keep monthly platform costs under control.",
        },
      ],
      visual: {
        title: "Many data sources become one number.",
        text: "Today every system reports its own figure: the ERP, the CRM, accounting and a few Excel lists on top. Three revenue numbers end up on the table in the meeting. With a data warehouse everyone opens the same dashboard: one number, current every morning, traceable down to the single booking.",
        beforeLabel: "Today",
        afterLabel: "With a data warehouse",
        sheets: [
          { name: "CRM · Revenue per sales", value: "4.52m" },
          { name: "ERP · Invoiced revenue", value: "4.18m" },
          { name: "Excel · Management report", value: "4.37m" },
        ],
        kpiLabel: "Revenue year to date",
        kpiValue: "CHF 4.31m",
        updated: "As of today, 06:00",
        sources: [
          { name: "ERP", time: "03:12" },
          { name: "CRM", time: "03:14" },
          { name: "Accounting", time: "03:20" },
        ],
        months: "Jan–Dec",
        example: "Example figures for illustration.",
      },
      diagramTitle: "How your data flows",
      diagramText:
        "We pull data automatically from your systems, check and unify it in three layers and make it available for reports and AI.",
      flow: [
        { label: "Sources", nodes: ["ERP", "CRM", "Accounting", "Excel and files", "APIs"] },
        { label: "Data warehouse", nodes: ["Raw data", "Cleaned and checked", "KPIs"] },
        { label: "Use", nodes: ["Dashboards", "Reports", "AI and agents"] },
      ],
      stepsTitle: "How a data warehouse project runs",
      steps: [
        {
          title: "Data check",
          text: "We map your sources and the most important KPIs. You get a plan with order, platform recommendation and cost ceiling.",
        },
        {
          title: "First KPIs live",
          text: "We build the path for one area first, for example revenue. You see a real dashboard with your numbers early.",
        },
        {
          title: "Extend source by source",
          text: "We connect further systems, with automatic checks that report errors before they reach a report.",
        },
        {
          title: "Operations",
          text: "We monitor the data runs and the costs. Your team can extend reports on its own.",
        },
      ],
      stackTitle: "Technologies we build with",
      stack: [
        {
          group: "Platforms",
          items: ["Snowflake", "Databricks", "Microsoft Fabric", "Google BigQuery", "Amazon Redshift", "Azure Synapse", "PostgreSQL", "ClickHouse"],
        },
        {
          group: "Ingestion",
          items: ["Fivetran", "Airbyte", "Azure Data Factory", "Apache Kafka", "Custom connectors"],
        },
        { group: "Transformation", items: ["dbt", "SQL", "Python", "Apache Spark"] },
        { group: "Orchestration", items: ["Apache Airflow", "Dagster"] },
        { group: "Data quality", items: ["dbt tests", "Great Expectations"] },
        {
          group: "Analysis and AI",
          items: ["Power BI", "Tableau", "Looker", "Metabase", "Custom dashboards", "AI assistants on your data"],
        },
      ],
      faqTitle: "Data warehouse questions",
      faqs: [
        {
          question: "What does a data warehouse cost?",
          answer:
            "Costs depend on the number of sources and KPIs. We start with a data check and then give you a cost ceiling for the build and the expected monthly platform costs, so you decide on a clear basis.",
        },
        {
          question: "How long does it take to build?",
          answer:
            "A first dashboard with real numbers from one area is usually ready after a few weeks. After that we extend source by source. You do not have to wait for a finished overall system to get value.",
        },
        {
          question: "Do we need Microsoft Fabric, Snowflake or something else?",
          answer:
            "That depends on your existing systems, data volume and team. For many SMEs a lean solution is enough. We recommend the platform after the data check and justify the choice with cost and effort.",
        },
        {
          question: "What is the difference between a data warehouse and a data lake?",
          answer:
            "A data warehouse stores cleaned, structured data for reports and KPIs. A data lake stores raw data in any form. Modern platforms combine both. For reliable reporting you need the cleaned layer in any case.",
        },
        {
          question: "Where is the data stored?",
          answer:
            "We set up the data warehouse so that the data is stored in Switzerland or in the region you choose. Access is controlled by role and is traceable.",
        },
      ],
      home: {
        summary: "All data in one place. KPIs that are the same in every report.",
        points: ["Combine sources", "Dashboards instead of Excel", "Data foundation for AI"],
      },
    },
    "software-development": {
      slug: "software-development",
      name: "Software Development",
      metaTitle: "Custom Software Development Switzerland | Wondercode",
      metaDescription:
        "Custom web applications, portals and integrations from Zurich. Shipped with tests, hosted in Switzerland, and you own the code.",
      eyebrow: "Software Development",
      h1: "Custom software|that fits your business exactly.",
      lead: "We design, build and run web applications, portals and integrations for processes that no standard software covers.",
      definitionTitle: "What is custom software?",
      definition:
        "Custom software is an application developed specifically for a company's processes. It pays off where standard software does not fit, where several tools are connected by hand, or where the process itself is a competitive advantage. The company owns the source code and the application grows with its requirements.",
      needsTitle: "Typical starting points",
      needs: [
        {
          title: "The old application holds you back",
          text: "A system that has grown over years is business-critical but hard to maintain. Every change is a risk, and whoever built it has left.",
        },
        {
          title: "Standard software does not fit",
          text: "Your process is more specific than anything you can buy. The team works with workarounds, Excel lists and double entry.",
        },
        {
          title: "Systems do not talk to each other",
          text: "Data is moved between ERP, CRM and shop by hand. That costs time and creates errors.",
        },
        {
          title: "You lack developers",
          text: "The idea is there, the budget too, but no team to deliver it reliably and quickly.",
        },
      ],
      offeringsTitle: "What we build for you",
      offeringsLead: "From the first usable version to a multi-tenant business application.",
      offerings: [
        {
          title: "Custom software",
          text: "You get an application that fits your processes, and you own the code.",
        },
        {
          title: "Legacy modernisation",
          text: "You renew your old software step by step while the business keeps running.",
        },
        {
          title: "Customer and partner portals",
          text: "You give customers access to orders, documents and data without anyone retyping emails.",
        },
        {
          title: "Interfaces and integrations",
          text: "You connect ERP, CRM and shop so nobody transfers data by hand.",
        },
        {
          title: "MVP in weeks",
          text: "You test your idea with a first usable version before investing heavily.",
        },
        {
          title: "Takeover and maintenance",
          text: "You have a team that takes over, maintains and extends existing code.",
        },
      ],
      cases: {
        title: "Software in use at our clients",
        items: [
          {
            client: "SAH Zürich",
            project: "MyICT",
            metric: "1,000+",
            metricLabel: "users on one platform",
            text: "More than 1,000 users work in the same software and manage their courses there. Course leaders, participants and administration see the same state instead of reconciling data between several systems.",
          },
          {
            client: "Spitex Kaufmann",
            project: "Process optimisation tool",
            metric: "−8 hrs",
            metricLabel: "admin time saved per week",
            text: "The tool takes recurring administrative work off the team. Processes that used to be coordinated by hand come together in one place, and the time gained goes to the clients.",
          },
        ],
      },
      diagramTitle: "How your application is structured",
      diagramText:
        "A clear separation into interface, business logic and data keeps the application fast, secure and maintainable for years.",
      flow: [
        { label: "Interface", nodes: ["Web app", "Customer portal", "Multilingual", "Accessible"] },
        {
          label: "Business logic",
          nodes: ["Typed API", "Roles and permissions", "Background jobs", "Integrations"],
        },
        {
          label: "Data and operations",
          nodes: ["PostgreSQL", "Encryption", "Kubernetes in Switzerland", "Monitoring"],
        },
      ],
      stepsTitle: "How a software project runs",
      steps: [
        {
          title: "Understand and design",
          text: "We map your processes and show you the application as a clickable design before a line of code is written.",
        },
        {
          title: "First version",
          text: "We build the most important process first. You work with a real version early and give feedback.",
        },
        {
          title: "Extend in stages",
          text: "Each stage ends with a running, tested version. You see progress every week.",
        },
        {
          title: "Go-live and operations",
          text: "We put the application into production, monitor it and keep developing it. Or we hand it over to your team.",
        },
      ],
      stackTitle: "What we work with",
      stack: [
        { group: "Frontend", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
        { group: "Backend", items: ["Node.js", "NestJS", "PostgreSQL", "Prisma", "Redis"] },
        {
          group: "Quality and operations",
          items: ["Automated tests", "Playwright", "GitHub Actions", "Docker", "Kubernetes"],
        },
      ],
      faqTitle: "Software development questions",
      faqs: [
        {
          question: "What does custom software cost?",
          answer:
            "The price depends on scope. After the design phase you get a quote with a clear scope and a cost ceiling. We build in stages, so you can decide after each stage how to continue.",
        },
        {
          question: "Who owns the source code?",
          answer:
            "You do. The code lives in your repository, with documentation and automated tests. You can continue with your own team or another partner at any time.",
        },
        {
          question: "How long does development take?",
          answer:
            "A first usable version takes weeks, not months. Larger business applications then grow in stages. We set the schedule together after the design phase.",
        },
        {
          question: "Can you take over existing software?",
          answer:
            "Yes. We first review the code, the tests and the operations and tell you honestly what can be continued and where a renewal is cheaper.",
        },
        {
          question: "Do you use AI in development?",
          answer:
            "Yes, as a tool. Every change is reviewed by a developer and covered by automated tests. You get the speed without losing quality.",
        },
      ],
      home: {
        summary:
          "Web applications, portals and integrations for processes no standard software covers.",
        points: ["Custom software", "Legacy modernisation", "Portals and integrations"],
        quote: {
          text: "The new platform is not only technically outstanding but also incredibly user-friendly. Our coaches and participants are thrilled.",
          author: "Anna Vollenweider, Project Manager, SAH Zürich",
        },
      },
    },
    ai: {
      slug: "ai",
      name: "AI Models",
      metaTitle: "AI Model Development & Self-Hosting | Wondercode Zurich",
      metaDescription:
        "AI models, assistants and agents built on your data. Self-hosted on request with open models such as Qwen, DeepSeek or Llama. Your data stays in Switzerland.",
      eyebrow: "AI Models",
      h1: "AI models that work with your data. And stay with you.",
      lead: "We develop, train and run AI models, assistants and agents for your use case. Self-hosted on your servers or in the Swiss cloud on request, so no document leaves the building.",
      definitionTitle: "What does AI development mean for a company?",
      definition:
        "AI development means selecting, adapting and integrating a model so that it reliably performs a specific task in the company. This ranges from using existing language models to fine-tuning with your own data and training your own models. What matters is measurable quality, clear data handling and monitored operations.",
      needsTitle: "Where companies stand today",
      needs: [
        {
          title: "The pilot never reaches production",
          text: "The demo was convincing, but day to day the connection to systems, permissions and processes is missing.",
        },
        {
          title: "Uncertainty about data",
          text: "Nobody can clearly say where the data is processed and whether it flows into a provider's training.",
        },
        {
          title: "Answers you cannot trust",
          text: "The model sounds convincing but is sometimes wrong. Without measurement nobody knows how often.",
        },
        {
          title: "The right use case is missing",
          text: "There are many ideas but no calculation of which one really pays off.",
        },
      ],
      offeringsTitle: "What we build for you",
      offeringsLead: "We start with the use case, not with the model.",
      offerings: [
        {
          title: "Use case and pilot",
          text: "You know where AI pays off for you and see within a few weeks, on real data, whether the solution delivers.",
        },
        {
          title: "Knowledge assistant",
          text: "You find answers from your documents in seconds, with sources and access rights.",
        },
        {
          title: "Automated document processing",
          text: "You have invoices, orders and forms read and routed instead of typing them in.",
        },
        {
          title: "AI agents for your processes",
          text: "You hand recurring tasks to agents and keep approval in your hands.",
        },
        {
          title: "Self-hosting open models",
          text: "You run models such as Qwen, DeepSeek or Llama on your own hardware and keep full control of your data.",
        },
        {
          title: "Custom models and fine-tuning",
          text: "You get a model trained on your language and your data that runs in your environment.",
        },
      ],
      selfHosting: {
        title: "Self-hosting: open AI models on your own servers",
        text: [
          "You want the power of current language models without sending customer data, contracts or patient records to a cloud provider. Open models make that possible: they run on your hardware or in a Swiss data centre.",
          "Many of the strongest open models currently come from China, such as Qwen, DeepSeek, Kimi and GLM. Self-hosted, they are a file on your server with no connection to the maker. No prompt and no document leaves your network, and there is no cost per request.",
          "We choose the right model for your case, size the hardware, check the licence and take care of setup, monitoring and updates.",
        ],
        models: [
          { name: "Qwen", maker: "Alibaba", use: "All-rounder for text in many languages and for code" },
          { name: "DeepSeek", maker: "DeepSeek", use: "Tasks that need multi-step reasoning" },
          { name: "Kimi", maker: "Moonshot AI", use: "Long documents and programming tasks" },
          { name: "GLM", maker: "Zhipu AI", use: "Agents that operate tools and interfaces" },
          { name: "Llama", maker: "Meta", use: "Many variants and a large ecosystem" },
          { name: "Mistral", maker: "Mistral AI", use: "European maker, economical small models" },
        ],
        footnote:
          "The models move fast. We fix the recommended version at the start of the project.",
      },
      diagramTitle: "From data set to model in production",
      diagramText:
        "Every model goes through the same cycle. Measurement on real cases decides whether it goes into production.",
      flow: [
        { label: "Data", nodes: ["Your documents", "Recordings and texts", "Verified examples"] },
        { label: "Model", nodes: ["Selection", "Fine-tuning", "Measured on real cases"] },
        { label: "Operations", nodes: ["In your systems", "Human approval", "Monitoring"] },
      ],
      proof: {
        title: "A third fewer errors on Swiss German",
        text: "For Otia Health we adapted a speech recognition model with speaker separation to Swiss German. It runs fully on local hardware, so recordings never leave the building. We measured the error rate before and after fine-tuning on hand-corrected recordings.",
        bars: [
          { label: "Errors with the standard model", percent: 28.3, display: "" },
          { label: "Errors with our model", percent: 19.3, display: "−32%" },
        ],
        note: "Around a third fewer errors than the standard model. Lower is better. Measured on a small test sample.",
      },
      cases: {
        title: "AI projects we have delivered",
        items: [
          {
            client: "Otia Health",
            project: "Speech recognition for Swiss German",
            metric: "−32%",
            metricLabel: "recognition errors compared with the standard model",
            text: "We trained a speech model on Swiss German, including detection of who is speaking. Conversations turn into text reliably, and the model runs locally.",
          },
          {
            client: "Planning",
            project: "Shift and deployment planning with AI",
            metric: "Instantly",
            metricLabel: "a new plan when someone drops out at short notice",
            text: "A model optimised for planning shifts and deployments. When someone is absent at short notice, the AI replans the available resources and takes qualifications, working hours and routes into account.",
          },
        ],
      },
      useCasesTitle: "More use cases from practice",
      useCases: [
        {
          title: "Knowledge assistant for documents and archives",
          text: "Twenty years of quotes, contracts, minutes and manuals become searchable. Staff ask a question and get the answer in seconds, with a reference to the place in the document. Knowledge no longer leaves with the people who hold it.",
          setup: "Open model on your own server, search across your documents, access rights taken from the existing file share.",
        },
        {
          title: "Capture invoices and delivery notes automatically",
          text: "PDFs and scans in any format are read, matched against master data and created in the ERP. Your team only checks the documents the model is unsure about instead of typing in every single one.",
          setup: "Model with image understanding, matching against master data, review screen for uncertain cases.",
        },
      ],
      stepsTitle: "How an AI project runs",
      steps: [
        {
          title: "Clarify the use case",
          text: "Together we choose the case that pays off and define how we measure success.",
        },
        {
          title: "Pilot with real data",
          text: "We build a first solution and measure it on your cases. You see numbers, not a demo.",
        },
        {
          title: "Integrate",
          text: "We connect the solution to your systems, permissions and processes, with approvals where they are needed.",
        },
        {
          title: "Operate and improve",
          text: "We monitor quality and cost and improve the model with new examples.",
        },
      ],
      stackTitle: "What we work with",
      stack: [
        {
          group: "Self-hosted",
          items: ["Qwen", "DeepSeek", "Kimi", "GLM", "Llama", "Mistral", "Whisper"],
        },
        { group: "Hosted services", items: ["Claude", "OpenAI", "Azure OpenAI"] },
        {
          group: "Development",
          items: ["Python", "PyTorch", "Hugging Face", "LoRA fine-tuning", "FastAPI"],
        },
        {
          group: "Operations",
          items: ["On-premise or Swiss cloud", "Vector search", "Evaluation", "Monitoring"],
        },
      ],
      faqTitle: "AI project questions",
      faqs: [
        {
          question: "Is it safe to use a Chinese AI model such as Qwen or DeepSeek?",
          answer:
            "Self-hosted, yes. An open model is a file that runs on your server and opens no connection to its maker. The apps and online services of the same makers are different: there your inputs go to their servers. We do not use those for company data.",
        },
        {
          question: "What hardware does self-hosting need?",
          answer:
            "For an internal assistant with a few dozen users, one server with one or two graphics cards is often enough. We work out the requirement for your case before you invest and compare it with the cost of a hosted service.",
        },
        {
          question: "Do we need our own AI model?",
          answer:
            "Usually not at the start. Many tasks can be solved with an existing language model and your data. A custom or adapted model pays off when language, domain or data protection require it, for example for Swiss German or for data that must not leave the building.",
        },
        {
          question: "Does our data stay in Switzerland?",
          answer:
            "On request, yes. We can run models on-premise or in a Swiss cloud. With large providers' services we choose settings where your data is not used for training and document where it is processed.",
        },
        {
          question: "How do you prevent wrong answers?",
          answer:
            "They cannot be ruled out entirely, but they can be measured and limited. We test every solution on real cases, have answers backed by sources and build in human approval where an error would be costly.",
        },
        {
          question: "How long does a pilot take?",
          answer:
            "A pilot with your data usually takes a few weeks. Afterwards you have measured results and a basis for deciding whether and how the solution goes into production.",
        },
        {
          question: "What is an AI agent?",
          answer:
            "An AI agent is a program that uses a language model to complete several steps on its own, for example reading a request, looking up data and preparing a reply. You define what it may do and where a person approves.",
        },
      ],
      home: {
        summary:
          "Models, assistants and agents built on your data. Self-hosted on request, for example with Qwen or DeepSeek.",
        points: ["Self-hosting", "Knowledge assistant and agents", "Fine-tuning"],
      },
    },
    salesforce: {
      slug: "salesforce",
      name: "Salesforce",
      metaTitle: "Salesforce Implementation & Agentforce | Wondercode",
      metaDescription:
        "Implement Salesforce, clean up your org and extend it with Agentforce. Delivered by developers, go-live usually in 4–8 weeks. Wondercode AG, Zurich.",
      eyebrow: "Salesforce",
      h1: "Salesforce|your team actually uses.",
      lead: "As a certified Salesforce partner we implement Salesforce, clean up existing orgs and bring Agentforce into production. For every cloud, from Sales to Nonprofit.",
      partnerLabel: "Certified Salesforce partner",
      definitionTitle: "What does a Salesforce implementation partner do?",
      definition:
        "A Salesforce implementation partner sets up the platform so that it fits a company's processes: data model, automations, integrations and permissions. Wondercode implements Salesforce with developers who also build custom software. That pays off where the standard reaches its limits.",
      needsTitle: "When we get the call",
      needs: [
        {
          title: "The CRM becomes administration",
          text: "Sales maintains data instead of working with it. Important information still lives in emails and Excel.",
        },
        {
          title: "Agentforce is licensed but not in use",
          text: "The licence is there, but the agent does not yet handle real requests because data and processes are not ready.",
        },
        {
          title: "The org has grown for years",
          text: "Old fields, duplicate automations and nobody who knows exactly what happens when something changes.",
        },
        {
          title: "Salesforce stands alone",
          text: "ERP, accounting and website are not connected. Data is entered twice.",
        },
      ],
      offeringsTitle: "What we deliver for you",
      offeringsLead: "From the first implementation to ongoing support.",
      offerings: [
        {
          title: "Salesforce implementation",
          text: "You start with a CRM your sales team uses from day one.",
        },
        {
          title: "Agentforce into production",
          text: "You turn the licence into an agent that really handles requests.",
        },
        {
          title: "Data 360 and integration",
          text: "You connect Salesforce to ERP and data warehouse so agents and reports work on complete data.",
        },
        {
          title: "Org check and clean-up",
          text: "You get a Salesforce that is fast, understandable and maintainable again.",
        },
        {
          title: "Custom engineering",
          text: "You get portals and extensions where the standard is not enough.",
        },
        {
          title: "Support and development",
          text: "You have fixed contacts for admin, changes and new features.",
        },
      ],
      clouds: {
        title: "A solution for every Salesforce cloud",
        lead: "As a certified Salesforce partner we deliver the whole platform. You start with the cloud that solves your most urgent problem.",
        link: "View use cases",
        items: [
          { slug: "sales-cloud", name: "Sales Cloud", text: "The whole sales process in one system: from lead to quote to close, with pipeline and forecast in real time." },
          { slug: "service-cloud", name: "Service Cloud", text: "Requests from email, phone and web become cases, assigned automatically and tracked against deadlines." },
          { slug: "experience-cloud", name: "Experience Cloud", text: "Portals for customers and partners that work directly on Salesforce data instead of emails and spreadsheets." },
          { slug: "revenue-cloud", name: "Revenue Cloud", text: "From product catalogue and pricing to quote and invoice in one continuous process." },
          { slug: "marketing-cloud", name: "Marketing Cloud Next", text: "Campaigns, contacts and sales on one platform. You see which campaign led to which deal." },
          { slug: "financial-services-cloud", name: "Financial Services Cloud", text: "Households, financial accounts and relationship networks for banks, wealth managers and insurers." },
          { slug: "non-profit-cloud", name: "Nonprofit Cloud", text: "Donations, programmes and volunteers on one platform, with impact figures at the push of a button." },
          { slug: "agentforce", name: "Agentforce", text: "AI agents that handle requests with your data and hand over to people when needed." },
        ],
      },
      industries: {
        title: "Salesforce for your industry",
        lead: "Every industry has its own processes and rules. We set Salesforce up for them.",
        items: [
          { slug: "healthcare-industry", name: "Healthcare" },
          { slug: "education", name: "Education" },
          { slug: "real-estate", name: "Real estate" },
          { slug: "non-profit-organizations", name: "Nonprofit organisations" },
          { slug: "financial-services", name: "Financial services" },
          { slug: "manufacturing-industry", name: "Manufacturing" },
        ],
      },
      diagramTitle: "How Salesforce fits together",
      diagramText:
        "Agents are only as good as the data beneath them. We build from the bottom up: data first, then applications, then agents.",
      flow: [
        { label: "Data", nodes: ["Data 360", "ERP and accounting", "Data warehouse"] },
        {
          label: "Applications",
          nodes: ["Sales Cloud", "Service Cloud", "Experience Cloud", "Custom portals"],
        },
        { label: "Agents", nodes: ["Agentforce", "Automated processes", "Approval by your team"] },
      ],
      stepsTitle: "How a Salesforce project runs",
      steps: [
        {
          title: "System check",
          text: "We look at your processes and your existing system and show you what comes first.",
        },
        {
          title: "Set up",
          text: "We build the data model, automations and integrations. You test continuously with real cases.",
        },
        {
          title: "Go-live",
          text: "Usually after 4 to 8 weeks your team works in the new system. We train and support the start.",
        },
        {
          title: "Develop further",
          text: "We support the system and extend it, for example with Agentforce.",
        },
      ],
      stackTitle: "What we work with",
      stack: [
        {
          group: "Clouds",
          items: ["Sales Cloud", "Service Cloud", "Experience Cloud", "Revenue Cloud", "Marketing Cloud Next", "Financial Services Cloud", "Nonprofit Cloud", "Agentforce", "Data 360"],
        },
        { group: "Development", items: ["Apex", "Lightning Web Components", "Flow", "REST API"] },
        { group: "Integration", items: ["ERP", "Accounting", "Data warehouse", "Custom portals"] },
      ],
      faqTitle: "Salesforce questions",
      faqs: [
        {
          question: "How long does a Salesforce implementation take?",
          answer:
            "With us, go-live usually happens after 4 to 8 weeks. We start with the core your team needs immediately and extend from there.",
        },
        {
          question: "What is Agentforce?",
          answer:
            "Agentforce is Salesforce's platform for AI agents. The agents handle requests and processes directly in Salesforce, based on your data and with the permissions you define.",
        },
        {
          question: "What does Agentforce need in order to work?",
          answer:
            "Clean, connected data and clearly described processes. That is why we start with the data and a narrowly defined first use case before the agent takes on more tasks.",
        },
        {
          question: "Can you take over an existing Salesforce org?",
          answer:
            "Yes. With an org check we review the data model, automations and permissions and propose what stays, what is simplified and what is removed.",
        },
        {
          question: "Where is Salesforce data stored?",
          answer:
            "Salesforce offers data residency in European data centres and in Switzerland. We set up your environment according to your requirements and the Swiss data protection act (nFADP).",
        },
      ],
      home: {
        summary:
          "Implementation, clean-up and Agentforce. Delivered by developers, go-live usually in 4 to 8 weeks.",
        points: ["Implementation and org check", "Agentforce and Data 360", "Custom engineering"],
        quote: {
          text: "We used to build every quote from scratch. Today we select products, the price is calculated, and the PDF is ready.",
          author: "Oliver Klenner, CEO, Histocom",
        },
      },
    },
  },
};
