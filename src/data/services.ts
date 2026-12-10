export interface ServiceItem {
  slug: string;
  route: string;
  code: string;
  title: string;
  shortTitle: string;
  headline: string;
  summary: string;
  idealFor: string[];
  deliverables: {
    title: string;
    description: string;
  }[];
  techStack: string[];
  outcomes: string[];
}

export const servicesData: ServiceItem[] = [
  {
    slug: "website-development",
    route: "/services/website-development",
    code: "01",
    title: "Website Development",
    shortTitle: "Websites",
    headline: "Conversion-focused websites built for speed, SEO, and international trust.",
    summary:
      "We engineer responsive, high-performance websites tailored to attract inbound leads—moving far beyond slow generic templates.",
    idealFor: [
      "Clinics & Healthcare Practices",
      "Restaurants & Hospitality",
      "Coaching Institutes & Real Estate",
      "Growing B2B & International Brands",
    ],
    deliverables: [
      {
        title: "Business Websites",
        description:
          "Clear service positioning, WhatsApp & inquiry capture, and mobile-first layouts engineered to convert visitors into calls.",
      },
      {
        title: "Corporate Websites",
        description:
          "Multi-page brand architecture with structured technical SEO, security headers, and enterprise-grade visual polish.",
      },
      {
        title: "High-Converting Landing Pages",
        description:
          "Focused campaign and product launch pages designed around clear value propositions and measurable lead capture.",
      },
      {
        title: "Portfolio Websites",
        description:
          "Fast, interactive showcase sites for founders, creators, consultants, and studios.",
      },
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "SEO Schema"],
    outcomes: [
      "Sub-second page transitions and mobile-first responsiveness",
      "Clean technical SEO metadata, sitemap, and structured headings",
      "Direct WhatsApp, email, and database-backed lead capture",
    ],
  },
  {
    slug: "custom-software",
    route: "/services/custom-software",
    code: "02",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    headline: "Internal systems and client portals built around your exact operations.",
    summary:
      "Replace scattered spreadsheets and manual approvals with secure, role-based web software designed around how your team actually works.",
    idealFor: [
      "Service Businesses & Clinics",
      "Distributors & Inventory Teams",
      "Automobile & Real Estate Agencies",
      "Growing Multi-Staff Operations",
    ],
    deliverables: [
      {
        title: "CRM Systems",
        description:
          "Track leads, follow-up dates, deal values, and team notes in one clean interface.",
      },
      {
        title: "ERP Systems",
        description:
          "Unified operational modules connecting billing, staff roles, inventory, and reporting.",
      },
      {
        title: "Admin Dashboards",
        description:
          "Real-time KPI visibility, approval queues, user permissions, and audit logs.",
      },
      {
        title: "Booking Systems",
        description:
          "Slot scheduling, automated confirmations, and calendar conflict prevention.",
      },
      {
        title: "Customer Portals",
        description:
          "Self-service client dashboards for project milestones, invoices, and support tickets.",
      },
      {
        title: "Inventory Management",
        description:
          "Live stock tracking, low-stock alerts, supplier logs, and movement history.",
      },
    ],
    techStack: ["Next.js", "Node.js", "TypeScript", "MongoDB", "REST APIs"],
    outcomes: [
      "Eliminates spreadsheet errors and duplicated manual entry",
      "Role-based access control and validated server-side inputs",
      "Built modularly so new features can be added as you grow",
    ],
  },
  {
    slug: "ai-solutions",
    route: "/services/ai-solutions",
    code: "03",
    title: "AI Solutions",
    shortTitle: "AI Solutions",
    headline: "Practical AI assistants grounded in your real business data.",
    summary:
      "Deploy reliable AI chatbots, support assistants, and API integrations that answer customer questions accurately and route high-intent leads to your team.",
    idealFor: [
      "Customer Support Heavy Teams",
      "Coaching & EdTech Platforms",
      "E-commerce & Service Agencies",
      "SaaS Products Adding AI Features",
    ],
    deliverables: [
      {
        title: "AI Chatbots",
        description:
          "24/7 website and messaging assistants trained on your services, FAQs, and qualification logic.",
      },
      {
        title: "AI Customer Support",
        description:
          "Instant first-response triage with seamless escalation to human staff for complex issues.",
      },
      {
        title: "AI API Integration",
        description:
          "Secure server-side LLM orchestration with prompt guardrails, rate limiting, and cost controls.",
      },
      {
        title: "Knowledge-Base Assistants",
        description:
          "Document search and Q&A assistants grounded in your SOPs, manuals, and catalogs.",
      },
    ],
    techStack: ["TypeScript", "Node.js", "LLM APIs", "RAG Pipelines", "Vector Search"],
    outcomes: [
      "Instant 24/7 response for local and international time zones",
      "Structured lead capture directly inside chat conversations",
      "Server-side API key protection and predictable token usage",
    ],
  },
  {
    slug: "ai-automation",
    route: "/services/ai-automation",
    code: "04",
    title: "AI & Business Automation",
    shortTitle: "AI Automation",
    headline: "Automate repetitive follow-ups, routing, and back-office workflows.",
    summary:
      "Connect your forms, CRM, notifications, and content pipelines so routine operational work runs reliably without manual copy-pasting.",
    idealFor: [
      "Sales & Lead-Driven Businesses",
      "Agencies & Content Teams",
      "Clinics, Restaurants & Coaching Centers",
      "Operations Managers",
    ],
    deliverables: [
      {
        title: "Lead Management Automation",
        description:
          "Instant lead scoring, CRM insertion, and structured status tracking from every inquiry source.",
      },
      {
        title: "Workflow Automation",
        description:
          "Automated multi-step pipelines linking web forms, databases, documents, and internal approvals.",
      },
      {
        title: "Smart Notifications",
        description:
          "Real-time email, WhatsApp-ready, and dashboard alerts when leads arrive or tasks stall.",
      },
      {
        title: "Business Process Automation",
        description:
          "Custom scripts, scheduled jobs, and human-in-the-loop approval dashboards.",
      },
    ],
    techStack: ["Node.js", "Python", "Webhooks", "Official APIs", "MongoDB"],
    outcomes: [
      "Faster lead response times with zero dropped inquiries",
      "Human-in-the-loop approval gates before external actions",
      "Compliant API-first integrations without risky scraping bots",
    ],
  },
  {
    slug: "ecommerce",
    route: "/services/ecommerce",
    code: "05",
    title: "E-commerce Development",
    shortTitle: "E-commerce",
    headline: "Fast online storefronts engineered for checkout trust and easy management.",
    summary:
      "Launch modern digital storefronts with clean product discovery, secure payment gateway integration, and structured order management.",
    idealFor: [
      "D2C & Retail Brands",
      "Specialty Food & Hospitality",
      "Digital Products & Courses",
      "B2B Wholesale Catalogs",
    ],
    deliverables: [
      {
        title: "Online Stores",
        description:
          "Mobile-optimized storefronts with fast filtering, clean product pages, and cart persistence.",
      },
      {
        title: "Payment Gateway Integration",
        description:
          "Secure checkout flows supporting Razorpay, Stripe, UPI, and international cards via verified webhooks.",
      },
      {
        title: "Product Management",
        description:
          "Admin tools for variants, pricing, SKU inventory, and promotional visibility.",
      },
      {
        title: "Order Management",
        description:
          "End-to-end order lifecycle tracking, invoice triggers, and customer status updates.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Razorpay / Stripe", "MongoDB", "Tailwind CSS"],
    outcomes: [
      "Smooth mobile checkout designed to reduce cart abandonment",
      "Server-verified payment webhooks and clean order audit trails",
      "No bloated plugins slowing down mobile shoppers",
    ],
  },
  {
    slug: "saas-development",
    route: "/services/saas-development",
    code: "06",
    title: "SaaS Development",
    shortTitle: "SaaS MVP",
    headline: "Launch scalable multi-user SaaS products from MVP to recurring revenue.",
    summary:
      "We partner with founders and agencies to architect, build, and ship clean multi-tenant SaaS applications with authentication and subscriptions built in.",
    idealFor: [
      "Early-Stage Tech Founders",
      "Domain Experts Launching Software",
      "International Agencies Needing Dev Capacity",
      "B2B Tool Builders",
    ],
    deliverables: [
      {
        title: "MVP Development",
        description:
          "Focused, launch-ready v1 products built with clean architecture so you can validate with real users fast.",
      },
      {
        title: "Subscription Systems",
        description:
          "Recurring billing plans, usage tiers, webhook sync, and self-serve billing portals.",
      },
      {
        title: "Multi-User Platforms",
        description:
          "Organization workspaces, team invites, role-based access control, and tenant data isolation.",
      },
    ],
    techStack: ["Next.js", "TypeScript", "Node.js", "MongoDB", "Stripe / Auth"],
    outcomes: [
      "Clean maintainable codebase you fully own after handover",
      "Tenant-safe authentication and validated API boundaries",
      "Milestone-driven execution aligned with founder budget",
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
