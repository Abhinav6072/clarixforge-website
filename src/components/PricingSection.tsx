"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, ArrowRight } from "lucide-react";
import { pricingPackages, pricingNote } from "@/data/pricing";
import { trackEvent } from "@/lib/analytics";

export function PricingSection() {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");

  function switchCurrency(next: "INR" | "USD") {
    setCurrency(next);
    trackEvent("pricing_currency_switch", { currency: next });
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8" id="pricing">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
            Clear, Honest Pricing
          </span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F7F5F0] sm:text-4xl">
            Know What Things Cost{" "}
            <span className="font-editorial italic font-normal text-[#F5C77E]">Before</span> You
            Call
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[#A1A1AA] sm:text-base">{pricingNote}</p>
        </div>

        <div
          className="inline-flex rounded-full border border-white/15 bg-[#111115] p-1"
          role="group"
          aria-label="Currency selector"
        >
          <button
            type="button"
            onClick={() => switchCurrency("INR")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              currency === "INR" ? "bg-[#F7F5F0] text-[#09090B]" : "text-[#A1A1AA] hover:text-white"
            }`}
          >
            India (INR ₹)
          </button>
          <button
            type="button"
            onClick={() => switchCurrency("USD")}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              currency === "USD" ? "bg-[#F7F5F0] text-[#09090B]" : "text-[#A1A1AA] hover:text-white"
            }`}
          >
            Global (USD $)
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {pricingPackages.map((pkg) => (
          <div
            key={pkg.id}
            data-follow-text="SELECT PLAN"
            className={`relative flex flex-col justify-between rounded-3xl p-6 transition-transform duration-300 hover:-translate-y-1 ${
              pkg.highlighted
                ? "border border-[#E89B3C]/55 bg-[#141318] shadow-2xl shadow-[#E89B3C]/5"
                : "cf-surface"
            }`}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] text-[#A1A1AA]">{pkg.category}</span>
                {pkg.badge ? (
                  <span className="rounded-full bg-[#E89B3C]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#F5C77E]">
                    {pkg.badge}
                  </span>
                ) : null}
              </div>

              <h3 className="mt-3 font-display text-lg font-bold text-[#F7F5F0]">{pkg.name}</h3>
              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-[11px] uppercase tracking-wider text-[#A1A1AA]">From</span>
                <span className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {currency === "INR" ? pkg.inrStarting : pkg.usdStarting}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#A1A1AA]">{pkg.summary}</p>

              <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                {pkg.includes.map((line) => (
                  <li key={line} className="flex items-start gap-2 text-xs text-[#E4E4E7]">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E89B3C]" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Link
              href={`/contact?service=${encodeURIComponent(pkg.name)}#inquiry`}
              className={`mt-7 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold transition-all ${
                pkg.highlighted
                  ? "cf-accent-btn"
                  : "border border-white/15 bg-white/[0.03] text-[#F7F5F0] hover:border-[#F5C77E]/60"
              }`}
            >
              Get Exact Quote
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
