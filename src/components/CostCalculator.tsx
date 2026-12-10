"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Calculator, Check, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

const baseOptions = [
  { id: "business", label: "Business Website", inr: 14999, usd: 350 },
  { id: "ecommerce", label: "E-commerce Online Store", inr: 29999, usd: 650 },
  { id: "portal", label: "Custom Booking / CRM Portal", inr: 49999, usd: 1200 },
  { id: "saas", label: "SaaS MVP Platform", inr: 59999, usd: 1500 },
];

const addOnOptions = [
  { id: "ai-bot", label: "24/7 AI Customer Chatbot", inr: 12000, usd: 280 },
  { id: "payments", label: "UPI / Razorpay / Stripe Payments", inr: 6000, usd: 140 },
  { id: "whatsapp-crm", label: "WhatsApp Lead Alerts & CRM Sync", inr: 5000, usd: 120 },
  { id: "admin", label: "Custom Admin Dashboard & Staff Login", inr: 10000, usd: 240 },
];

export function CostCalculator() {
  const [currency, setCurrency] = useState<"INR" | "USD">("INR");
  const [selectedBase, setSelectedBase] = useState("business");
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>(["ai-bot"]);

  const baseObj = baseOptions.find((b) => b.id === selectedBase) || baseOptions[0];
  const chosenAddOns = addOnOptions.filter((a) => selectedAddOns.includes(a.id));

  const totalInr = baseObj.inr + chosenAddOns.reduce((sum, a) => sum + a.inr, 0);
  const totalUsd = baseObj.usd + chosenAddOns.reduce((sum, a) => sum + a.usd, 0);

  const formattedEstimate =
    currency === "INR"
      ? `₹${totalInr.toLocaleString("en-IN")}`
      : `$${totalUsd.toLocaleString("en-US")}`;

  const featureSummary = [
    baseObj.label,
    ...chosenAddOns.map((a) => a.label),
  ].join(" + ");

  function toggleAddOn(id: string) {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    trackEvent("cost_calculator_toggled", { addon: id });
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8" id="calculator">
      <div className="cf-surface rounded-3xl p-6 sm:p-10">
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
              <Calculator className="h-4 w-4" />
              10-Second Scope Estimator
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#F7F5F0] sm:text-3xl">
              Calculate Your Estimated Project Budget
            </h2>
          </div>

          <div className="inline-flex rounded-full border border-white/15 bg-[#09090B] p-1">
            <button
              type="button"
              onClick={() => setCurrency("INR")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                currency === "INR" ? "bg-[#F7F5F0] text-[#09090B]" : "text-[#A1A1AA]"
              }`}
            >
              INR ₹
            </button>
            <button
              type="button"
              onClick={() => setCurrency("USD")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                currency === "USD" ? "bg-[#F7F5F0] text-[#09090B]" : "text-[#A1A1AA]"
              }`}
            >
              USD $
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                1. What Do You Want to Build?
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {baseOptions.map((b) => {
                  const active = selectedBase === b.id;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setSelectedBase(b.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs transition-all ${
                        active
                          ? "border-[#E89B3C] bg-[#E89B3C]/10 text-[#F7F5F0]"
                          : "border-white/10 bg-[#09090B] text-[#A1A1AA] hover:border-white/25"
                      }`}
                    >
                      <span className="font-semibold">{b.label}</span>
                      <span className="font-mono-tech text-[#F5C77E]">
                        {currency === "INR" ? `₹${b.inr.toLocaleString("en-IN")}` : `$${b.usd}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-[#A1A1AA]">
                2. Optional Smart Features (Click to Add)
              </div>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {addOnOptions.map((a) => {
                  const active = selectedAddOns.includes(a.id);
                  return (
                    <button
                      key={a.id}
                      type="button"
                      onClick={() => toggleAddOn(a.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-xs transition-all ${
                        active
                          ? "border-emerald-400/60 bg-emerald-500/10 text-[#F7F5F0]"
                          : "border-white/10 bg-[#09090B] text-[#A1A1AA] hover:border-white/25"
                      }`}
                    >
                      <span className="flex items-center gap-2 font-medium">
                        <span
                          className={`flex h-4 w-4 items-center justify-center rounded border ${
                            active
                              ? "border-emerald-400 bg-emerald-400 text-[#09090B]"
                              : "border-white/25"
                          }`}
                        >
                          {active ? <Check className="h-3 w-3" /> : null}
                        </span>
                        {a.label}
                      </span>
                      <span className="font-mono-tech text-[11px] text-[#F5C77E]">
                        +{currency === "INR" ? `₹${a.inr.toLocaleString("en-IN")}` : `$${a.usd}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-3xl border border-[#E89B3C]/35 bg-[#09090B] p-6 lg:col-span-5">
            <div>
              <span className="font-mono-tech text-xs text-[#E89B3C]">ESTIMATED STARTING TOTAL</span>
              <div className="mt-2 font-display text-4xl font-bold text-[#F7F5F0]">
                {formattedEstimate}
              </div>
              <p className="mt-2 text-xs text-[#A1A1AA]">
                Selected: <strong className="text-[#E4E4E7]">{featureSummary}</strong>
              </p>
              <p className="mt-3 text-[11px] leading-relaxed text-zinc-500">
                *Indicative starting estimate only. Final quote &amp; timeline are locked in
                writing after our free 15-minute scope discovery call.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <a
                href={getWhatsAppUrl(
                  `Hi Abhinav! I used the ClarixForge estimator for: ${featureSummary} (Est: ${formattedEstimate}). Let's discuss scope!`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="cf-accent-btn flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold"
              >
                <MessageSquare className="h-4 w-4" />
                Send Estimate on WhatsApp
              </a>
              <Link
                href={`/contact?service=${encodeURIComponent(baseObj.label)}#inquiry`}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-xs font-semibold text-[#F7F5F0] hover:border-[#F5C77E]/60"
              >
                Lock Scope via Inquiry Form
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
