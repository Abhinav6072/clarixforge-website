import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy-policy" },
  description: `Privacy Policy for ${siteConfig.name} covering inquiry data handling, consent-based analytics, and user rights.`,
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
        Legal &amp; Data Protection
      </span>
      <h1 className="mt-3 font-display text-4xl font-bold text-[#F7F5F0]">Privacy Policy</h1>
      <p className="mt-2 text-xs text-[#A1A1AA]">Last Updated: December 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#D4D4D8]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">1. Information We Collect</h2>
          <p className="mt-2">
            When you submit our Contact Form or Project Inquiry Form, {siteConfig.name} collects the
            details you provide—such as your name, email, phone/WhatsApp number, company name,
            country, estimated budget, and project description.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">2. How We Use Information</h2>
          <p className="mt-2">
            We use submitted details strictly to review your project scope, communicate with you
            regarding proposals or support, and manage client onboarding. We never sell or rent your
            contact data to third parties.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">3. Analytics &amp; Cookies</h2>
          <p className="mt-2">
            Optional analytics stays disabled until you explicitly choose &ldquo;Accept
            Analytics&rdquo; in our consent dialog. Essential storage is used only to remember your
            consent preference.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">4. Security &amp; Your Rights</h2>
          <p className="mt-2">
            Form submissions are validated server-side and stored securely. You may request access,
            correction, or deletion of your inquiry data anytime by emailing{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-[#F5C77E] underline">
              {siteConfig.email}
            </a>
            .
          </p>
        </section>

        <section className="cf-surface rounded-2xl p-4 text-xs text-[#A1A1AA]">
          Note: This standard agency privacy notice is provided for operational transparency and does
          not constitute formal legal advice.
        </section>
      </div>
    </div>
  );
}
