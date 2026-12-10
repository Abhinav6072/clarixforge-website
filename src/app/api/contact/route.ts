import { NextRequest } from "next/server";
import { contactSchema } from "@/lib/validation";
import { handleSubmissionRequest } from "@/lib/submissionHandler";

export async function POST(req: NextRequest) {
  return handleSubmissionRequest(req, contactSchema, "contact", "[ClarixForge Contact]");
}
