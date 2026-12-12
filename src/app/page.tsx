import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  MessageSquare,
  ShoppingBag,
  Workflow,
} from "lucide-react";
import { servicesData } from "@/data/services";
import { liveProjects } from "@/data/portfolio";
import { getWhatsAppUrl, siteConfig } from "@/data/site";
import { SilkCanvas } from "@/components/SilkCanvas";
import { HeroFounderStage } from "@/components/HeroFounderStage";
import { ScrollRevealText } from "@/components/ScrollRevealText";
import { InteractiveShowcase } from "@/components/InteractiveShowcase";
import { PricingSection } from "@/components/PricingSection";
import { CostCalculator } from "@/components/CostCalculator";
import { FaqSection } from "@/components/FaqSection";
import { WhatsAppLink } from "@/components/WhatsAppLink";

const serviceSimpleCopy: Record<string, { plainTitle: string; benefit: string; icon: React.ReactNode }> = {
  "website-development": {
    plainTitle: "Websites That Bring Calls",
    benefit: "Fast, mobile-friendly websites designed so visitors trust you and message you right away.",
    icon: <Globe className="h-5 w-5 text-[#E89B3C]" />,
  },
  "custom-software": {
    plainTitle: "Custom Business Software",
    benefit: "Booking systems, CRMs, billing & inventory dashboards built so you can stop juggling Excel sheets.",
    icon: <Code2 className="h-5 w-5 text-[#F5C77E]" />,
  },
  "ai-solutions": {
    plainTitle: "24/7 AI Chat Assistants",
    benefit: "Smart website & support bots that answer customer questions accurately even while you sleep.",
    icon: <Bot className="h-5 w-5 text-[#E89B3C]" />,
  },
  "ai-automation": {
    plainTitle: "Automatic Lead Follow-Ups",
    benefit: "Connect forms, WhatsApp alerts, and lead tracking so zero customer inquiries ever slip through.",
    icon: <Workflow className="h-5 w-5 text-[#F5C77E]" />,
  },
  ecommerce: {
    plainTitle: "Online Stores & Checkout",
    benefit: "Sell products directly with UPI, Razorpay, or Stripe—no third-party app commissions eating profit.",
    icon: <ShoppingBag className="h-5 w-5 text-[#E89B3C]" />,
  },
  "saas-development": {
    plainTitle: "SaaS Products & MVPs",
    benefit: "Turn your software idea into a live multi-user subscription product ready for real paying customers.",
    icon: <Cpu className="h-5 w-5 text-[#F5C77E]" />,
  },
};

const marqueeItems = [
  "Business Websites",
  "E-commerce Online Stores",
  "Custom CRMs & Dashboards",
  "24/7 AI Chatbots",
  "Workflow Automation",
  "Najafgarh, Delhi • Worldwide",
];

export default function HomePage() {
  return (
    <div>
      {/* 1. BESPOKE SILK HERO */}
      <section className="relative flex min-h-[86vh] items-center overflow-hidden border-b border-white/10 bg-[#09090B]">
        <SilkCanvas />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 text-xs font-medium text-[#E4E4E7] backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Najafgarh, Delhi &bull; Serving India, US, UK &amp; Australia &bull; Mon–Sat 24/7
              </div>

              <h1 className="mt-7 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#F7F5F0] sm:text-5xl lg:text-[3.75rem]">
                We build websites &amp;{" "}
                <span className="font-editorial italic font-normal text-[#F5C77E]">
                  smart software
                </span>{" "}
                that bring clients to your business.
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                No confusing tech talk. Whether you run a clinic, store, showroom, restaurant, or
                global startup, <strong className="text-[#F7F5F0]">{siteConfig.name}</strong>{" "}
                builds fast websites, online stores, and 24/7 AI assistants that save your time
                and bring real inquiries.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact#inquiry"
                  data-follow-text="FREE DISCOVERY"
                  className="cf-accent-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
                >
                  Book a Free 15-Min Call
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/portfolio"
                  data-follow-text="LIVE WORK"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-3.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:border-[#F5C77E]/60"
                >
                  View Live Projects
                </Link>
                <WhatsAppLink
                  href={getWhatsAppUrl()}
                  source="hero_cta"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20"
                >
                  <MessageSquare className="h-4 w-4" />
                  WhatsApp
                </WhatsAppLink>
              </div>

              <div className="mt-12 grid max-w-xl grid-cols-3 gap-6 border-t border-white/10 pt-6 text-left">
                <div>
                  <div className="font-display text-lg font-bold text-[#F7F5F0]">Live Work</div>
                  <div className="mt-0.5 text-xs text-[#A1A1AA]">Production sites you can click</div>
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-[#F7F5F0]">Clear Scope</div>
                  <div className="mt-0.5 text-xs text-[#A1A1AA]">Fixed quote before we start</div>
                </div>
                <div>
                  <div className="font-display text-lg font-bold text-[#F7F5F0]">100% Ownership</div>
                  <div className="mt-0.5 text-xs text-[#A1A1AA]">Full code &amp; domain control</div>
                </div>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-5 lg:justify-end">
              <HeroFounderStage />
            </div>
          </div>
        </div>
      </section>

      {/* 2. KINETIC MARQUEE */}
      <div className="overflow-hidden border-b border-white/10 bg-[#0D0D10] py-4">
        <div className="cf-marquee-track items-center gap-10">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <div key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
              <span className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#E89B3C]" />
            </div>
          ))}
        </div>
      </div>

      {/* 3. POUR-SCROLL WORD-BY-WORD MANIFESTO */}
      <section className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28 lg:px-8">
        <span className="font-mono-tech text-xs uppercase tracking-widest text-[#E89B3C]">
          Why Business Owners Choose Us
        </span>
        <ScrollRevealText
          text="Most agencies hand you a slow website full of technical buzzwords and disappear after launch. We build clear, fast digital systems designed around one simple goal: helping real customers trust you, message you, and buy from you."
          className="mt-5 font-display text-2xl font-semibold leading-[1.35] sm:text-4xl lg:text-[2.5rem]"
        />
      </section>

      {/* 4. REAL LIVE PROJECTS */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-emerald-400">
              Verified Live Work
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F7F5F0] sm:text-4xl">
              Live Websites Built &amp; Running Today
            </h2>
          </div>
          <Link href="/portfolio" className="text-sm font-semibold text-[#F5C77E] hover:underline">
            View all live projects &amp; demos &rarr;
          </Link>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {liveProjects.map((proj) => (
            <a
              key={proj.id}
              href={proj.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-follow-text="VISIT LIVE"
              className="cf-surface group flex flex-col justify-between overflow-hidden rounded-3xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400/50"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-white/10 bg-[#09090B]">
                  <Image
                    src={proj.screenshot}
                    alt={`${proj.title} live website preview`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 rounded-full border border-emerald-500/50 bg-[#09090B]/90 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300 backdrop-blur-md">
                    {proj.label}
                  </span>
                </div>
                <div className="p-6">
                  <span className="font-mono-tech text-xs text-[#A1A1AA]">{proj.category}</span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#F7F5F0] group-hover:text-[#F5C77E]">
                    {proj.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                    {proj.description}
                  </p>
                </div>
              </div>
              <div className="mx-6 mb-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-emerald-300">
                <span>Open Live Website</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 5. INTERACTIVE CLIENT DEMO SWITCHER */}
      <section id="live-demos" className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <InteractiveShowcase />
      </section>

      {/* 6. PLAIN-ENGLISH SERVICES BENTO */}
      <section className="border-y border-white/10 bg-[#0C0C0F] py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
                What We Build
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F7F5F0] sm:text-4xl">
                Simple Solutions for{" "}
                <span className="font-editorial italic font-normal text-[#F5C77E]">
                  Real Business
                </span>{" "}
                Problems
              </h2>
            </div>
            <Link href="/services" className="text-sm font-semibold text-[#F5C77E] hover:underline">
              Explore all 6 services &rarr;
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((s) => {
              const info = serviceSimpleCopy[s.slug];
              return (
                <Link
                  key={s.slug}
                  href={s.route}
                  data-follow-text="VIEW DETAILS"
                  className="cf-surface group flex flex-col justify-between rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#E89B3C]/45"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-[#09090B]">
                        {info?.icon}
                      </div>
                      <span className="font-mono-tech text-xs text-zinc-500">{s.code}</span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-bold text-[#F7F5F0] group-hover:text-[#F5C77E]">
                      {info?.plainTitle || s.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">
                      {info?.benefit || s.summary}
                    </p>
                  </div>
                  <div className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C77E]">
                    See deliverables
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. HOW WE WORK */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
            Zero Confusion Process
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#F7F5F0] sm:text-4xl">
            How Your Project Goes From Idea to Live
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Free 15-Minute Call / WhatsApp Chat",
              desc: "Tell us what slows down your business or what website/store you want. We speak plain language—no tech jargon.",
            },
            {
              step: "02",
              title: "Clear Written Scope & Fixed Quote",
              desc: "You receive an exact list of pages/features, milestone payment plan, and realistic timeline before committing.",
            },
            {
              step: "03",
              title: "Live Previews, Launch & Full Ownership",
              desc: "Test your project as we build it. When complete, we launch it on your domain and hand over 100% of the code.",
            },
          ].map((item) => (
            <div key={item.step} className="cf-surface rounded-3xl p-7">
              <span className="font-mono-tech text-sm font-bold text-[#E89B3C]">{item.step}</span>
              <h3 className="mt-4 font-display text-xl font-bold text-[#F7F5F0]">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#A1A1AA]">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. PRICING */}
      <PricingSection />

      {/* 8B. INTERACTIVE COST CALCULATOR */}
      <CostCalculator />

      {/* 9. SEO FAQ SECTION */}
      <FaqSection />

      {/* 10. EDITORIAL CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-[#E89B3C]/30 bg-gradient-to-br from-[#141318] via-[#0E0E12] to-[#1A140C] p-8 sm:p-14">
          <div className="max-w-2xl">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-[#E89B3C]">
              {siteConfig.hours.display}
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-[#F7F5F0] sm:text-4xl">
              Let&apos;s Build Something Your Customers{" "}
              <span className="font-editorial italic font-normal text-[#F5C77E]">
                Actually Enjoy Using.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA] sm:text-base">
              Share what you need in 2 minutes—or message Abhinav directly on WhatsApp (
              {siteConfig.phoneDisplay}) for a fast, no-pressure scope discussion.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Link
                href="/contact#inquiry"
                data-follow-text="START NOW"
                className="cf-accent-btn inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
              >
                Start a Project Inquiry
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#09090B]/70 px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] hover:border-[#F5C77E]"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
