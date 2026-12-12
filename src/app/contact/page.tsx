import type { Metadata } from "next";
import { Mail, MapPin, MessageSquare, Clock, Phone } from "lucide-react";
import { ContactForms } from "@/components/ContactForms";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { getWhatsAppUrl, siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact Us",
  alternates: { canonical: "/contact" },
  description:
    "Contact ClarixForge Technologies in Najafgarh, Delhi via WhatsApp (+91 93528 96072), Project Inquiry Form, or email.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;
  const initialService = params.service || "";

  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
          Start a Conversation
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
          Tell Us What You Need{" "}
          <span className="font-editorial italic font-normal text-[#F5C77E]">Built</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
          No sales pressure. Every inquiry goes directly to {siteConfig.founder.name}, who reviews
          your business goals and replies with a clear plan and honest quote.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        <div className="space-y-5">
          <div className="cf-surface rounded-3xl p-6">
            <MessageSquare className="h-5 w-5 text-emerald-400" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#F7F5F0]">
              WhatsApp &amp; Phone
            </h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">Fastest reply for India &amp; global clients</p>
            <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-[#F7F5F0]">
              <Phone className="h-4 w-4 text-[#E89B3C]" />
              <span>{siteConfig.phoneDisplay}</span>
            </div>
            <WhatsAppLink
              href={getWhatsAppUrl()}
              source="contact_card"
              className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300"
            >
              Open WhatsApp Chat &rarr;
            </WhatsAppLink>
          </div>

          <div className="cf-surface rounded-3xl p-6">
            <Mail className="h-5 w-5 text-[#E89B3C]" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#F7F5F0]">Direct Email</h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">For proposals, RFPs &amp; international queries</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="mt-2 inline-block text-sm font-semibold text-[#F5C77E] hover:underline"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="cf-surface rounded-3xl p-6">
            <MapPin className="h-5 w-5 text-[#F5C77E]" />
            <h2 className="mt-3 font-display text-lg font-bold text-[#F7F5F0]">Location &amp; Hours</h2>
            <p className="mt-1 text-sm text-[#A1A1AA]">
              Based in <strong className="text-[#F7F5F0]">Najafgarh, Delhi, India</strong>.
              Remote-first across India, US, UK &amp; Australia. Local Delhi NCR meetings available
              by appointment.
            </p>
            <div className="mt-4 flex items-center gap-2 text-xs text-[#F5C77E]">
              <Clock className="h-4 w-4 text-[#E89B3C]" />
              <span>{siteConfig.hours.display}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <ContactForms initialService={initialService} />
        </div>
      </div>
    </div>
  );
}
