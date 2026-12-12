import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GitBranch } from "lucide-react";
import { caseStudyBlueprints } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Case Studies & Solution Blueprints",
  alternates: { canonical: "/case-studies" },
  description:
    "Explore step-by-step ClarixForge Technologies concept architectures showing how websites, AI assistants, and custom software help real businesses.",
};

export default function CaseStudiesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
          How We Solve Problems
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
          Step-by-Step Solution{" "}
          <span className="font-editorial italic font-normal text-[#F5C77E]">Blueprints</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
          Clearly labeled <strong className="text-[#F5C77E]">Concept Architecture</strong>, these
          breakdowns show in plain steps how we connect websites, booking tools, and AI automation
          for specific business industries.
        </p>
      </div>

      <div className="mt-12 grid gap-8">
        {caseStudyBlueprints.map((cs) => (
          <section key={cs.id} className="cf-surface rounded-3xl p-7 sm:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-tech text-xs text-[#E89B3C]">{cs.industry}</span>
              <span className="rounded-full border border-[#E89B3C]/40 bg-[#E89B3C]/10 px-3 py-0.5 text-xs font-semibold text-[#F5C77E]">
                {cs.label}
              </span>
            </div>

            <h2 className="mt-3 font-display text-2xl font-bold text-[#F7F5F0] sm:text-3xl">
              {cs.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              <strong className="text-[#F7F5F0]">The Business Problem:</strong> {cs.challenge}
            </p>

            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-[#09090B] p-5">
                <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#F5C77E]">
                  What We Build
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#E4E4E7]">
                  {cs.architecture.map((layer) => (
                    <li key={layer} className="flex items-start gap-2">
                      <GitBranch className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B3C]" />
                      <span>{layer}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#09090B] p-5">
                <h3 className="font-display text-xs font-bold uppercase tracking-widest text-[#E89B3C]">
                  How Your Customer Uses It
                </h3>
                <ol className="mt-3 space-y-2 text-sm text-[#E4E4E7]">
                  {cs.workflowSteps.map((step, i) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="font-mono-tech text-xs font-bold text-[#E89B3C]">
                        0{i + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-[#A1A1AA]">
                <strong className="text-[#F7F5F0]">Goal:</strong> {cs.expectedImpact}
              </p>
              <Link
                href={`/contact?service=${encodeURIComponent(cs.title)}#inquiry`}
                className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#F5C77E] hover:underline"
              >
                Adapt This For Your Business
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
