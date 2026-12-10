import { makeServiceMetadata, renderServicePage } from "@/lib/servicePageFactory";

export const metadata = makeServiceMetadata("ai-solutions");

export default function AiSolutionsPage() {
  return renderServicePage("ai-solutions");
}
