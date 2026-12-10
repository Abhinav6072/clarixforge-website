export interface PricingPackage {
  id: string;
  name: string;
  category: string;
  badge?: string;
  inrStarting: string;
  usdStarting: string;
  summary: string;
  includes: string[];
  highlighted?: boolean;
}

// Editable starting prices benchmarked to 2025-2026 India & international agency market rates.
// Update figures anytime without modifying UI components.
export const pricingPackages: PricingPackage[] = [
  {
    id: "business-website",
    name: "Business Website",
    category: "Clinics, Shops & Local Brands",
    inrStarting: "₹14,999",
    usdStarting: "$350",
    summary:
      "Clean, fast 5-page mobile website designed to build instant trust and bring WhatsApp & phone inquiries.",
    includes: [
      "Up to 5 custom mobile-friendly pages",
      "1-tap WhatsApp, Call & Inquiry form",
      "Google SEO structure, sitemap & speed tuning",
      "SSL setup, security headers & analytics consent",
    ],
  },
  {
    id: "ecommerce-website",
    name: "E-commerce Website (Online Store)",
    category: "D2C, Retail & Local Stores",
    inrStarting: "₹29,999",
    usdStarting: "$650",
    summary:
      "Your own online store to sell products directly without losing 25%–30% commission to marketplace apps.",
    includes: [
      "Product catalog, variants, search & cart",
      "UPI, Razorpay / Stripe payment integration",
      "Admin order, stock & status management",
      "Shipping-ready structure & mobile checkout",
    ],
  },
  {
    id: "website-ai-automation",
    name: "Website + AI Chatbot & Automation",
    category: "Lead Capture + 24/7 AI",
    badge: "Most Popular",
    highlighted: true,
    inrStarting: "₹34,999",
    usdStarting: "$850",
    summary:
      "High-converting website paired with a 24/7 AI assistant that answers FAQs, books slots & saves leads automatically.",
    includes: [
      "Up to 10 custom Next.js / TypeScript pages",
      "24/7 AI customer support & lead-capture bot",
      "Database-backed inquiry & CRM sync",
      "Automated email/WhatsApp-ready lead alerts",
    ],
  },
  {
    id: "custom-software-saas",
    name: "Custom Software / CRM / SaaS MVP",
    category: "Portals, Dashboards & Apps",
    inrStarting: "₹59,999",
    usdStarting: "$1,500",
    summary:
      "Tailored CRM, booking system, inventory ERP, or multi-user SaaS product built around your exact workflow.",
    includes: [
      "Written architecture & milestone blueprint",
      "Role-based login, admin panel & MongoDB",
      "Payment gateways & third-party APIs",
      "100% source code handover & deployment",
    ],
  },
];

export const pricingNote =
  "Market-aligned editable starting prices. Final cost and delivery timeline are confirmed only in a written quote after our free 15-minute scope call.";
