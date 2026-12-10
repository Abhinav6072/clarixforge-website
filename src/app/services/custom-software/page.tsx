import { makeServiceMetadata, renderServicePage } from "@/lib/servicePageFactory";

export const metadata = makeServiceMetadata("custom-software");

export default function CustomSoftwarePage() {
  return renderServicePage("custom-software");
}
