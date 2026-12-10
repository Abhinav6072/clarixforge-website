import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/services",
    "/services/website-development",
    "/services/custom-software",
    "/services/ai-solutions",
    "/services/ai-automation",
    "/services/ecommerce",
    "/services/saas-development",
    "/portfolio",
    "/case-studies",
    "/contact",
    "/privacy-policy",
    "/terms",
  ];

  const now = new Date();
  return routes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/services") ? 0.9 : 0.7,
  }));
}
