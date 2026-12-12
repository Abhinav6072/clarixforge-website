import Link from "next/link";
import { ArrowRight, CheckCircle2, Layers } from "lucide-react";
import { ServiceItem, servicesData } from "@/data/services";
import { getWhatsAppUrl } from "@/data/site";
import { WhatsAppLink } from "@/components/WhatsAppLink";

export function ServiceDetailTemplate({ service }: { service: ServiceItem }) {
  const related = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10 bg-[#09090B] py-16 sm:py-24">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="font-mono-tech inline-flex items-center gap-2 text-xs text-[#E89B3C] hover:underline"
          >
            &larr; All Services / {service.code}
          </Link>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold tracking-tight text-[#F7F5F0] sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-3 max-w-3xl text-lg font-medium text-[#F5C77E]">{service.headline}</p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A1A1AA]">{service.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}#inquiry`}
              data-follow-text="GET QUOTE"
              className="cf-accent-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              Discuss Your {service.shortTitle} Scope
              <ArrowRight className="h-4 w-4" />
            </Link>
            <WhatsAppLink
              href={getWhatsAppUrl(`Hi Abhinav, I want to discuss ${service.title} with ClarixForge Technologies.`)}
              source={`service_${service.slug}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#111115] px-6 py-3 text-sm font-semibold text-[#F7F5F0] hover:border-[#E89B3C]/60"
            >
              WhatsApp Consultation
            </WhatsAppLink>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-bold text-[#F7F5F0]">What You Get</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <div key={item.title} className="cf-surface rounded-2xl p-6">
                  <div className="flex items-center gap-2.5 text-[#E89B3C]">
                    <Layers className="h-4 w-4" />
                    <h3 className="font-display text-lg font-semibold text-[#F7F5F0]">{item.title}</h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A1A1AA]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="space-y-6">
            <div className="cf-surface rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-[#F7F5F0]">Best Suited For</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E4E4E7]">
                {service.idealFor.map((audience) => (
                  <li key={audience} className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E89B3C]" />
                    <span>{audience}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cf-surface rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-[#F7F5F0]">Business Impact</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#E4E4E7]">
                {service.outcomes.map((o) => (
                  <li key={o} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{o}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cf-surface rounded-2xl p-6">
              <h3 className="font-display text-base font-bold text-[#F7F5F0]">Technology Used</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {service.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono-tech rounded-lg border border-white/10 bg-[#09090B] px-3 py-1 text-xs text-[#F5C77E]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="mx-auto max-w-7xl border-t border-white/10 px-4 pt-14 sm:px-6 lg:px-8">
        <h2 className="font-display text-xl font-bold text-[#F7F5F0]">Other Ways We Can Help</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={r.route}
              data-follow-text="EXPLORE"
              className="cf-surface group rounded-2xl p-5 transition-colors hover:border-[#E89B3C]/50"
            >
              <div className="font-mono-tech text-xs text-[#E89B3C]">{r.code}</div>
              <div className="mt-2 font-display text-lg font-semibold text-[#F7F5F0] group-hover:text-[#F5C77E]">
                {r.title}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">{r.summary}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
