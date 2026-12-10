import { makeServiceMetadata, renderServicePage } from "@/lib/servicePageFactory";

export const metadata = makeServiceMetadata("website-development");

export default function WebsiteDevelopmentPage() {
  return renderServicePage("website-development");
}
