import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: "/terms" },
  description: `Terms & Conditions for ${siteConfig.name} covering scope discovery, milestone payments, intellectual property, and service terms.`,
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
        Service Terms
      </span>
      <h1 className="mt-3 font-display text-4xl font-bold text-[#F7F5F0]">Terms &amp; Conditions</h1>
      <p className="mt-2 text-xs text-[#A1A1AA]">Last Updated: December 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-[#D4D4D8]">
        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">1. Scope &amp; Estimates</h2>
          <p className="mt-2">
            Pricing packages displayed on {siteConfig.name} are editable starting estimates. Final
            pricing, deliverables, and delivery schedules are confirmed only in a written Statement
            of Work (SOW) or Quotation following scope discovery.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">2. Payment Milestones</h2>
          <p className="mt-2">
            Development begins only after scope confirmation and receipt of the agreed initial
            advance milestone (typically 40%–50% upfront, with remaining milestones tied to review
            and final handover).
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">3. Intellectual Property</h2>
          <p className="mt-2">
            Upon full payment of all agreed project invoices, ownership of custom client deliverables
            transfers to the client, excluding open-source third-party libraries under their
            respective licenses.
          </p>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-[#F7F5F0]">4. Concept Demos</h2>
          <p className="mt-2">
            Items labeled &ldquo;Concept Demo&rdquo; or &ldquo;Concept Architecture&rdquo; are
            internal prototypes illustrating capabilities and do not represent third-party client
            endorsements.
          </p>
        </section>

        <section className="cf-surface rounded-2xl p-4 text-xs text-[#A1A1AA]">
          Note: These baseline terms are provided for operational clarity and do not constitute
          formal legal advice.
        </section>
      </div>
    </div>
  );
}
