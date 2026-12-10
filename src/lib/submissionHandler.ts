import { NextRequest, NextResponse } from "next/server";
import { ZodSchema } from "zod";
import { isRateLimited } from "./rateLimit";
import { saveSubmission } from "./storage";
import { sendNotificationEmail } from "./mailer";

export async function handleSubmissionRequest<T extends Record<string, unknown>>(
  req: NextRequest,
  schema: ZodSchema<T>,
  type: "contact" | "project_inquiry",
  emailSubjectPrefix: string
) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please wait a few minutes or message us on WhatsApp." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Please check your form fields.",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 }
    );
  }

  const cleanData = { ...parsed.data };
  delete (cleanData as Record<string, unknown>).websiteHoneypot;

  const saved = await saveSubmission(type, cleanData);
  const summaryLines = Object.entries(cleanData)
    .map(([k, v]) => `${k}: ${String(v)}`)
    .join("\n");

  const emailSent = await sendNotificationEmail(
    `${emailSubjectPrefix} — ${String(cleanData.name || "New Lead")}`,
    `Submission ID: ${saved.id}\nStorage: ${saved.storage}\n\n${summaryLines}`
  );

  return NextResponse.json(
    {
      ok: true,
      id: saved.id,
      emailSent,
      message: "Thank you! Your submission has been received. We will review your scope and respond shortly.",
    },
    { status: 201 }
  );
}
