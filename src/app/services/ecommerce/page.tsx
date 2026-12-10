import { makeServiceMetadata, renderServicePage } from "@/lib/servicePageFactory";

export const metadata = makeServiceMetadata("ecommerce");

export default function EcommercePage() {
  return renderServicePage("ecommerce");
}
