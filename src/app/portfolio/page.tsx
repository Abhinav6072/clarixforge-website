import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Info } from "lucide-react";
import { liveProjects, portfolioDemos } from "@/data/portfolio";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";

export const metadata: Metadata = {
  title: "Portfolio — Live Projects & Concept Demos",
  alternates: { canonical: "/portfolio" },
  description:
    "Explore live websites built by Abhinav Singh (PDI 360 Points, Kashida Home, Coding Adda) alongside interactive ClarixForge Concept Demos.",
};

export default function PortfolioPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-emerald-400">
          Verified Work &amp; Interactive Prototypes
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
          Live Websites &amp;{" "}
          <span className="font-editorial italic font-normal text-[#F5C77E]">Concept Demos</span>
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
          Below are <strong className="text-emerald-300">Live Projects</strong> deployed and running
          online today, followed by internal <strong className="text-[#F5C77E]">Concept Demos</strong>{" "}
          you can test to see how we solve clinic, restaurant, and automation workflows.
        </p>
      </div>

      {/* LIVE PRODUCTION PROJECTS */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-bold text-[#F7F5F0]">
          1. Live Production Websites
        </h2>
        <div className="mt-6 grid gap-6 lg:grid-cols-3">
          {liveProjects.map((proj) => (
            <article
              key={proj.id}
              data-follow-text="LIVE SITE"
              className="cf-surface group flex flex-col justify-between overflow-hidden rounded-3xl"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#09090B]">
                  <Image
                    src={proj.screenshot}
                    alt={`${proj.title} live website screenshot`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full border border-emerald-500/50 bg-[#09090B]/90 px-3 py-0.5 text-[11px] font-semibold text-emerald-300 backdrop-blur-md">
                    {proj.label}
                  </span>
                </div>
                <div className="p-6">
                  <span className="font-mono-tech text-xs text-[#A1A1AA]">{proj.category}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F7F5F0]">{proj.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{proj.description}</p>

                  <ul className="mt-5 space-y-2">
                    {proj.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-[#E4E4E7]">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mx-6 mb-6 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {proj.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded border border-white/10 bg-[#09090B] px-2.5 py-1 text-[10px] text-[#F5C77E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={proj.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cf-accent-btn mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold"
                >
                  Visit Live Website
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* INTERACTIVE DEMO */}
      <section className="mt-16">
        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-[#E89B3C]/30 bg-[#E89B3C]/5 p-4 text-xs leading-relaxed text-[#F5C77E]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B3C]" />
          <span>
            Items below are labeled <strong>Concept Demo</strong>—internal prototypes built to show
            exact workflows for clinics, restaurants, and automation dashboards.
          </span>
        </div>
        <InteractiveShowcase />
      </section>

      {/* CONCEPT DEMO BREAKDOWNS */}
      <div className="mt-12 space-y-8">
        {portfolioDemos.map((demo, idx) => (
          <article
            key={demo.id}
            data-follow-text="CONCEPT DEMO"
            className="cf-surface grid gap-8 rounded-3xl p-6 sm:p-8 lg:grid-cols-5 lg:items-center"
          >
            <div className="lg:col-span-2">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#09090B] p-5">
                <div className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-700" />
                  </div>
                  <span className="font-mono-tech text-[10px] text-[#E89B3C]">
                    DEMO-0{idx + 1} &bull; {demo.category}
                  </span>
                </div>
                <div className="mt-4 space-y-3">
                  <div className="rounded-xl border border-white/10 bg-[#111115] p-3.5">
                    <div className="font-mono-tech text-[10px] uppercase text-[#E89B3C]">
                      Prototype Module
                    </div>
                    <div className="mt-1 font-display text-sm font-semibold text-[#F7F5F0]">
                      {demo.title}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-lg border border-white/10 bg-[#111115] p-3">
                      <div className="text-[10px] text-[#A1A1AA]">Status</div>
                      <div className="mt-1 text-xs font-semibold text-emerald-400">
                        Concept Ready
                      </div>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-[#111115] p-3">
                      <div className="text-[10px] text-[#A1A1AA]">Built With</div>
                      <div className="mt-1 text-xs font-semibold text-[#F5C77E]">
                        {demo.stack[0]} + {demo.stack[1]}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full border border-[#E89B3C]/40 bg-[#E89B3C]/10 px-3 py-0.5 text-xs font-semibold text-[#F5C77E]">
                  {demo.label}
                </span>
                <span className="font-mono-tech text-xs text-[#A1A1AA]">{demo.category}</span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#F7F5F0]">{demo.title}</h3>
              <p className="mt-3 text-sm text-[#A1A1AA]">
                <strong className="text-[#F7F5F0]">Problem It Solves:</strong> {demo.problem}
              </p>
              <p className="mt-2 text-sm text-[#E4E4E7]">
                <strong className="text-[#F5C77E]">How It Works:</strong> {demo.solution}
              </p>

              <ul className="mt-5 space-y-2">
                {demo.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-xs text-[#E4E4E7]">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E89B3C]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {demo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono-tech rounded border border-white/10 bg-[#09090B] px-2.5 py-1 text-[11px] text-[#F5C77E]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/contact?service=${encodeURIComponent(demo.title)}#inquiry`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C77E] hover:underline"
                >
                  Build Something Like This
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
