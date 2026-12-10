import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { isRateLimited } from "@/lib/rateLimit";

const assistantSchema = z.object({
  message: z.string().trim().min(1, "Please enter a question.").max(500),
});

const SYSTEM_GROUNDING = `You are the official AI Assistant for ClarixForge Technologies (clarixforge.com), founded by Abhinav Singh in Najafgarh, Delhi, India.
Facts you must strictly follow (never invent anything outside these facts):
- Working hours: 24/7 Monday to Saturday; closed Sunday.
- Markets served: Najafgarh / Delhi NCR, India, United States, United Kingdom, Australia, worldwide.
- WhatsApp & Phone: +91 93528 96072. Email: abhinavsingh93110@gmail.com.
- Starting editable prices (final quote confirmed after free 15-min scope discovery call):
  1) Business Website: starting ₹14,999 ($350)
  2) E-commerce Website (Online Store): starting ₹29,999 ($650)
  3) Website + AI Chatbot & Automation: starting ₹34,999 ($850)
  4) Custom Software / CRM / SaaS MVP: starting ₹59,999 ($1,500)
- Verified live websites built by Abhinav Singh: pdi360points.com (Automotive 360-point inspection platform), kashidahome.com (Luxury bedding e-commerce store), coding-adda-three.vercel.app (MERN learning platform).
- Payment milestones: Development begins after scope confirmation and advance milestone (typically 40%-50%); 100% source code ownership transfers on full settlement.
Keep answers concise (2-4 short sentences), friendly, and invite the user to message on WhatsApp (+91 93528 96072) or open the Project Inquiry Form when ready.`;

function getGroundedFallbackReply(query: string): string {
  const q = query.toLowerCase();

  if (q.includes("price") || q.includes("cost") || q.includes("rate") || q.includes("budget") || q.includes("charge") || q.includes("kitna")) {
    return "Our market-aligned starting packages are: Business Website from ₹14,999 ($350), E-commerce Online Store from ₹29,999 ($650), Website + AI Chatbot from ₹34,999 ($850), and Custom Software / CRM / SaaS MVP from ₹59,999 ($1,500). Final pricing is locked in writing after a free 15-minute scope call!";
  }
  if (q.includes("ecom") || q.includes("store") || q.includes("shop") || q.includes("payment") || q.includes("upi")) {
    return "We build fast online stores (like kashidahome.com) with product catalogs, mobile checkout, UPI/Razorpay/Stripe payments, and order management—starting from ₹29,999 ($650) with zero marketplace commissions.";
  }
  if (q.includes("ai") || q.includes("bot") || q.includes("chatbot") || q.includes("automat")) {
    return "We build 24/7 AI Customer Support & Lead-Qualification Chatbots (just like this widget!) plus automated WhatsApp/CRM lead routing—starting around ₹34,999 ($850) bundled with a custom website, or scoped separately for existing sites.";
  }
  if (q.includes("work") || q.includes("portfolio") || q.includes("project") || q.includes("demo") || q.includes("example")) {
    return "You can inspect our live production websites right now: PDI 360 Points (pdi360points.com), Kashida Home (kashidahome.com), and Coding Adda (coding-adda-three.vercel.app)—plus interactive Concept Demos on our /portfolio page.";
  }
  if (q.includes("time") || q.includes("hour") || q.includes("location") || q.includes("where") || q.includes("delhi") || q.includes("payment") || q.includes("milestone")) {
    return "ClarixForge Technologies is based in Najafgarh, Delhi (serving India, US, UK & Australia), available 24/7 Mon–Sat (closed Sunday). Projects run on milestone payments (40%–50% advance after scope sign-off) with 100% code ownership handed to you.";
  }
  return "I can help you estimate a Business Website, E-commerce Store, Custom CRM, or 24/7 AI Chatbot! Try asking about pricing, timelines, or live projects—or chat directly with Abhinav on WhatsApp (+91 93528 96072) for a free 15-minute scope call.";
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    req.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip, 20, 10 * 60 * 1000)) {
    return NextResponse.json(
      { ok: false, error: "Too many messages. Please message us on WhatsApp (+91 93528 96072)." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  const parsed = assistantSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: parsed.error.issues[0]?.message || "Please enter a question." },
      { status: 400 }
    );
  }

  const userMsg = parsed.data.message;
  const geminiKey = process.env.GEMINI_API_KEY;

  if (geminiKey) {
    try {
      const apiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(geminiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_GROUNDING }] },
            contents: [{ role: "user", parts: [{ text: userMsg }] }],
            generationConfig: { maxOutputTokens: 240, temperature: 0.4 },
          }),
        }
      );
      if (apiRes.ok) {
        const json = await apiRes.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
        if (text) {
          return NextResponse.json({ ok: true, reply: text, mode: "gemini" });
        }
      }
    } catch (err) {
      console.error("[assistant] Gemini API fallback triggered:", err);
    }
  }

  return NextResponse.json({
    ok: true,
    reply: getGroundedFallbackReply(userMsg),
    mode: "grounded_assistant",
  });
}
