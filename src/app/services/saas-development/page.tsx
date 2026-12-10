import { makeServiceMetadata, renderServicePage } from "@/lib/servicePageFactory";

export const metadata = makeServiceMetadata("saas-development");

export default function SaasDevelopmentPage() {
  return renderServicePage("saas-development");
}
