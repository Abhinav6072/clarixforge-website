import { NextRequest } from "next/server";
import { inquirySchema } from "@/lib/validation";
import { handleSubmissionRequest } from "@/lib/submissionHandler";

export async function POST(req: NextRequest) {
  return handleSubmissionRequest(
    req,
    inquirySchema,
    "project_inquiry",
    "[ClarixForge Project Inquiry]"
  );
}
