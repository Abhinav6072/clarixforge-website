import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ExternalLink, Globe2, Shield, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  alternates: { canonical: "/about" },
  description:
    "Meet Abhinav Singh, Founder & CEO of ClarixForge Technologies in Najafgarh, Delhi—Full-Stack MERN & Next.js engineer building scalable websites, custom software, and AI solutions.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="max-w-3xl">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
          About ClarixForge Technologies
        </span>
        <h1 className="mt-3 font-display text-4xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
          Direct Founder Accountability.{" "}
          <span className="font-editorial italic font-normal text-[#F5C77E]">Zero</span> Agency
          Fluff.
        </h1>
        <p className="mt-5 text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          <strong className="text-[#F7F5F0]">{siteConfig.name}</strong> is a remote-first Software
          Development &amp; AI Solutions Agency operating out of{" "}
          <strong className="text-[#F7F5F0]">Najafgarh, Delhi, India</strong>, founded by{" "}
          <strong className="text-[#F7F5F0]">{siteConfig.founder.name}</strong> (
          {siteConfig.founder.role}). We build practical websites, e-commerce stores, custom
          software, and AI tools for local businesses across Delhi NCR / India as well as
          international clients in the US, UK, and Australia.
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        <div className="cf-surface rounded-3xl p-7">
          <Globe2 className="h-6 w-6 text-[#E89B3C]" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#F7F5F0]">
            Delhi NCR + Global Remote
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            Available 24/7 Monday to Saturday (closed Sunday). We support international clients via
            video calls and meet Delhi NCR clients in person by appointment.
          </p>
        </div>

        <div className="cf-surface rounded-3xl p-7">
          <Shield className="h-6 w-6 text-[#F5C77E]" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#F7F5F0]">
            Honest Scope Before Payment
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            Every project starts with a written breakdown of deliverables and milestones. We show
            real live projects and never invent fake credentials or awards.
          </p>
        </div>

        <div className="cf-surface rounded-3xl p-7">
          <Sparkles className="h-6 w-6 text-[#E89B3C]" />
          <h2 className="mt-4 font-display text-xl font-bold text-[#F7F5F0]">
            Production Engineering Stack
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
            Built on modern JavaScript, TypeScript, React, Next.js, Node.js, Express.js, and
            MongoDB—fast, secure, and 100% owned by you after launch.
          </p>
        </div>
      </div>

      <div className="cf-surface mt-14 rounded-3xl p-8 sm:p-10">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="font-mono-tech text-xs text-[#E89B3C]">Founder &amp; Lead Engineer</span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F7F5F0] sm:text-3xl">
              {siteConfig.founder.name} — {siteConfig.founder.role}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">
              {siteConfig.founder.bio}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={siteConfig.founder.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#E89B3C]/40 bg-[#E89B3C]/10 px-4 py-2 text-xs font-semibold text-[#F5C77E] hover:bg-[#E89B3C]/20"
              >
                View Personal Portfolio
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.founder.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#F7F5F0] hover:border-[#F5C77E]/60"
              >
                GitHub
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={siteConfig.founder.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-[#F7F5F0] hover:border-[#F5C77E]/60"
              >
                LinkedIn
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
          <ul className="space-y-3 text-sm text-[#E4E4E7]">
            {[
              "MERN & Next.js full-stack engineering across 15+ builds",
              "Real live deployments including PDI 360 Points & Kashida Home",
              "Strict protection of API keys, customer data & forms",
              "100% codebase & deployment ownership on final handover",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E89B3C]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <Link
          href="/contact#inquiry"
          data-follow-text="LET'S TALK"
          className="cf-accent-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
        >
          Discuss Your Project
          <ArrowRight className="h-4 w-4" />
        </Link>
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] hover:border-[#F5C77E]/60"
        >
          Explore Live Projects
        </Link>
      </div>
    </div>
  );
}
