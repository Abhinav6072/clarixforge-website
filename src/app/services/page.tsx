import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { servicesData } from "@/data/services";
import { PricingSection } from "@/components/PricingSection";
import { CostCalculator } from "@/components/CostCalculator";

export const metadata: Metadata = {
  title: "Services",
  alternates: { canonical: "/services" },
  description:
    "Explore Website Development, Custom Software, AI Solutions, Business Automation, E-commerce, and SaaS Development services by ClarixForge Technologies.",
};

export default function ServicesPage() {
  return (
    <div>
      <section className="border-b border-white/10 bg-[#09090B] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
            What We Can Build For You
          </span>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
            Clear Software &amp; AI Services Built for{" "}
            <span className="font-editorial italic font-normal text-[#F5C77E]">Growth</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">
            Pick what fits your business stage—from a fast lead-generating website to custom
            internal dashboards, 24/7 AI assistants, or full SaaS products.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2">
          {servicesData.map((s) => (
            <div key={s.slug} className="cf-surface flex flex-col justify-between rounded-3xl p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-xs text-[#E89B3C]">SERVICE {s.code}</span>
                  <div className="flex flex-wrap gap-1.5">
                    {s.techStack.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="font-mono-tech rounded border border-white/10 bg-[#09090B] px-2 py-0.5 text-[10px] text-[#A1A1AA]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-[#F7F5F0]">{s.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">{s.summary}</p>

                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {s.deliverables.map((d) => (
                    <li key={d.title} className="flex items-center gap-2 text-xs text-[#E4E4E7]">
                      <Check className="h-3.5 w-3.5 shrink-0 text-[#E89B3C]" />
                      <span>{d.title}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                <Link
                  href={s.route}
                  data-follow-text="VIEW SCOPE"
                  className="cf-accent-btn inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  See Full Scope
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(s.title)}#inquiry`}
                  className="inline-flex items-center rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold text-[#F7F5F0] hover:border-[#F5C77E]/60"
                >
                  Request Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <PricingSection />
      <CostCalculator />
    </div>
  );
}
