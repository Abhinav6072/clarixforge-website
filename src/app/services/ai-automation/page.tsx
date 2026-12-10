import { makeServiceMetadata, renderServicePage } from "@/lib/servicePageFactory";

export const metadata = makeServiceMetadata("ai-automation");

export default function AiAutomationPage() {
  return renderServicePage("ai-automation");
}
