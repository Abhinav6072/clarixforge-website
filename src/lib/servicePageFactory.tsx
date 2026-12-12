import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { getServiceBySlug } from "@/data/services";
import { siteConfig } from "@/data/site";

export function makeServiceMetadata(slug: string): Metadata {
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service" };
  const canonicalPath = `/services/${service.slug}`;
  return {
    title: `${service.title} | ${siteConfig.shortName}`,
    description: service.summary,
    alternates: { canonical: canonicalPath },
    openGraph: {
      title: `${service.title} — ${siteConfig.name}`,
      description: service.summary,
      url: `${siteConfig.url}${canonicalPath}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} — ${siteConfig.name}`,
      description: service.summary,
    },
  };
}

export function renderServicePage(slug: string) {
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: `${siteConfig.url}/services/${service.slug}`,
    provider: {
      "@type": "ProfessionalService",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    areaServed: ["Najafgarh", "Delhi NCR", "India", "United States", "United Kingdom", "Australia"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <ServiceDetailTemplate service={service} />
    </>
  );
}
