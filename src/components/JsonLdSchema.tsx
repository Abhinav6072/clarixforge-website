import { siteConfig } from "@/data/site";
import { agencyFaqs } from "@/data/faqs";

export function JsonLdSchema() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    url: siteConfig.url,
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
    sameAs: [
      siteConfig.social.linkedin,
      siteConfig.social.instagram,
      siteConfig.social.x,
      siteConfig.social.github,
      siteConfig.founder.portfolioUrl,
    ],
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
