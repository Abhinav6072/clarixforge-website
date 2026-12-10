import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetailTemplate } from "@/components/ServiceDetailTemplate";
import { getServiceBySlug } from "@/data/services";

export function makeServiceMetadata(slug: string): Metadata {
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service" };
  return {
    title: service.title,
    description: service.summary,
  };
}

export function renderServicePage(slug: string) {
  const service = getServiceBySlug(slug);
  if (!service) notFound();
  return <ServiceDetailTemplate service={service} />;
}
