import { siteConfig } from "@/data/site";
import { agencyFaqs } from "@/data/faqs";

export function JsonLdSchema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}/opengraph-image`,
    logo: `${siteConfig.url}/brand/social-avatar.png`,
    priceRange: "₹14,999 – ₹1,50,000+",
    description:
      "Software Development, Website Development, E-commerce, Custom CRM, and AI Solutions Agency serving Najafgarh, Delhi, India, US, UK, and Australia.",
    founder: {
      "@type": "Person",
      name: siteConfig.founder.name,
      jobTitle: siteConfig.founder.role,
      url: siteConfig.founder.portfolioUrl,
    },
    telephone: "+91-9352896072",
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Najafgarh",
      addressRegion: "Delhi",
      addressCountry: "IN",
    },
    areaServed: ["Najafgarh", "Delhi NCR", "India", "United States", "United Kingdom", "Australia"],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software & AI Development Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Business Website Development",
            url: `${siteConfig.url}/services/website-development`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "E-commerce Online Store Development",
            url: `${siteConfig.url}/services/ecommerce`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Custom Software, CRM & ERP Development",
            url: `${siteConfig.url}/services/custom-software`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Chatbots & Knowledge-Base Assistants",
            url: `${siteConfig.url}/services/ai-solutions`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "AI Business Workflow Automation",
            url: `${siteConfig.url}/services/ai-automation`,
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "SaaS MVP Development",
            url: `${siteConfig.url}/services/saas-development`,
          },
        },
      ],
    },
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.instagram,
      siteConfig.social.x,
      siteConfig.social.github,
      siteConfig.founder.portfolioUrl,
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    inLanguage: "en",
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: agencyFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
