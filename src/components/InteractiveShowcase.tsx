"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarCheck, MessageCircle, Sparkles, Utensils } from "lucide-react";

type DemoTabId = "clinic" | "restaurant" | "website";

export function InteractiveShowcase() {
  const [activeTab, setActiveTab] = useState<DemoTabId>("clinic");
  const [selectedSlot, setSelectedSlot] = useState("6:30 PM Today");
  const [orderItems, setOrderItems] = useState<string[]>(["Paneer Tikka Bowl", "Mint Mojito"]);

  const toggleMenuItem = (name: string) => {
    setOrderItems((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  return (
    <div className="cf-surface overflow-hidden rounded-3xl p-5 sm:p-8">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E89B3C]/30 bg-[#E89B3C]/10 px-3 py-1 font-mono-tech text-[11px] text-[#F5C77E]">
            <Sparkles className="h-3.5 w-3.5" />
            INTERACTIVE CONCEPT DEMO — CLICK TO TEST
          </div>
          <h3 className="mt-3 font-display text-2xl font-bold text-[#F7F5F0] sm:text-3xl">
            See What Your Customers Will Experience
          </h3>
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Industry demo preview">
          {[
            { id: "clinic" as const, label: "Clinic + AI Receptionist" },
            { id: "restaurant" as const, label: "Restaurant Direct Order" },
            { id: "website" as const, label: "Business Lead Site" },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? "bg-[#F7F5F0] text-[#09090B]"
                  : "border border-white/15 bg-white/[0.03] text-[#A1A1AA] hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "clinic" && (
        <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <span className="font-mono-tech text-xs text-[#E89B3C]">EXAMPLE 01 • CLINICS & DOCTORS</span>
            <h4 className="font-display text-2xl font-bold text-white">
              Never Miss a Patient Call at Night Again
            </h4>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              Instead of patients calling a closed clinic and booking somewhere else, your website
              answers clinic timings, lets them pick a real slot, and sends the booking straight to
              your reception desk.
            </p>
            <ul className="space-y-2 text-sm text-[#E4E4E7]">
              <li>• Answers fees, timings &amp; doctor availability 24/7</li>
              <li>• Prevents double-booked time slots automatically</li>
              <li>• Sends instant confirmation on WhatsApp / email</li>
            </ul>
            <Link
              href="/contact?service=Clinic%20Booking%20%26%20AI%20Assistant#inquiry"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#F5C77E] hover:underline"
            >
              Want this for your clinic? Let&apos;s build it
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            data-follow-text="TRY DEMO"
            className="rounded-2xl border border-white/10 bg-[#09090B] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <CalendarCheck className="h-4 w-4 text-[#E89B3C]" />
                CarePulse Clinic Assistant (Demo)
              </div>
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] text-emerald-300">
                Online 24/7
              </span>
            </div>
            <div className="mt-4 space-y-3 text-xs">
              <div className="ml-auto max-w-[80%] rounded-2xl rounded-tr-sm bg-white/10 px-3.5 py-2.5 text-[#F7F5F0]">
                Hi, is Dr. Mehta available this evening? And what is the consultation fee?
              </div>
              <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-[#E89B3C]/30 bg-[#E89B3C]/10 px-3.5 py-2.5 text-[#F7F5F0]">
                Yes! Dr. Mehta is available from 5:30 PM – 8:30 PM today (Fee: ₹600). Pick a slot
                below to hold your appointment:
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["5:30 PM Today", "6:30 PM Today", "7:30 PM Today"].map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => setSelectedSlot(slot)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                    selectedSlot === slot
                      ? "bg-[#E89B3C] text-[#09090B]"
                      : "border border-white/15 text-[#A1A1AA] hover:text-white"
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
            <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
              Selected slot: <strong>{selectedSlot}</strong> &rarr; Ready for 1-click WhatsApp
              confirmation.
            </div>
          </div>
        </div>
      )}

      {activeTab === "restaurant" && (
        <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <span className="font-mono-tech text-xs text-[#E89B3C]">EXAMPLE 02 • RESTAURANTS & CAFES</span>
            <h4 className="font-display text-2xl font-bold text-white">
              Take Direct Orders &amp; Keep Your Full Profit Margin
            </h4>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              Food apps charge 25%–30% commission on every order. Your own fast mobile menu lets
              repeat customers order directly or reserve a table in 2 taps via WhatsApp or UPI.
            </p>
            <ul className="space-y-2 text-sm text-[#E4E4E7]">
              <li>• Fast digital QR menu that loads cleanly on mobile</li>
              <li>• Instant WhatsApp order summary with item total</li>
              <li>• Built-in table booking form for weekend crowds</li>
            </ul>
            <Link
              href="/contact?service=Restaurant%20Direct%20Ordering#inquiry"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#F5C77E] hover:underline"
            >
              Launch your direct menu
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div
            data-follow-text="CLICK ITEMS"
            className="rounded-2xl border border-white/10 bg-[#09090B] p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <Utensils className="h-4 w-4 text-[#E89B3C]" />
                SaffronTable Menu (Demo)
              </div>
              <span className="font-mono-tech text-[11px] text-[#A1A1AA]">0% Commission</span>
            </div>
            <div className="mt-4 space-y-2.5">
              {[
                { name: "Paneer Tikka Bowl", price: "₹280" },
                { name: "Woodfire Margherita", price: "₹340" },
                { name: "Mint Mojito", price: "₹140" },
              ].map((item) => {
                const picked = orderItems.includes(item.name);
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => toggleMenuItem(item.name)}
                    className={`flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors ${
                      picked
                        ? "border-[#E89B3C]/60 bg-[#E89B3C]/10 text-white"
                        : "border-white/10 bg-white/[0.02] text-[#A1A1AA]"
                    }`}
                  >
                    <span className="font-medium">{item.name}</span>
                    <span className="font-mono-tech">
                      {item.price} • {picked ? "Added ✓" : "+ Add"}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#111115] px-4 py-3 text-xs">
              <span className="text-[#A1A1AA]">
                {orderItems.length} item(s) selected for WhatsApp checkout
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                <MessageCircle className="h-3.5 w-3.5" />
                Ready
              </span>
            </div>
          </div>
        </div>
      )}

      {activeTab === "website" && (
        <div className="mt-7 grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-4">
            <span className="font-mono-tech text-xs text-[#E89B3C]">EXAMPLE 03 • SERVICE BUSINESSES</span>
            <h4 className="font-display text-2xl font-bold text-white">
              Why Most Websites Get Visitors—But Zero Inquiries
            </h4>
            <p className="text-sm leading-relaxed text-[#A1A1AA]">
              A pretty brochure is useless if a visitor on mobile cannot understand what you do and
              contact you in 5 seconds. We structure every page to turn browsers into inquiries.
            </p>
            <Link
              href="/contact?service=Business%20Website%20Redesign#inquiry"
              className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-[#F5C77E] hover:underline"
            >
              Get a free review of your current site
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-red-500/25 bg-red-500/[0.04] p-5">
              <div className="font-mono-tech text-[11px] font-semibold text-red-400">
                COMMON OLD SITE
              </div>
              <ul className="mt-3 space-y-2.5 text-xs text-[#A1A1AA]">
                <li>✕ Takes 5+ seconds to open on mobile</li>
                <li>✕ Confusing tech jargon visitors skip</li>
                <li>✕ Hidden phone number &amp; broken contact form</li>
                <li>✕ Zero Google structure or local trust</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-emerald-500/35 bg-emerald-500/[0.06] p-5">
              <div className="font-mono-tech text-[11px] font-semibold text-emerald-300">
                CLARIXFORGE BUILD
              </div>
              <ul className="mt-3 space-y-2.5 text-xs text-[#F7F5F0]">
                <li>✓ Instant loading on any phone</li>
                <li>✓ Clear offer understood in 3 seconds</li>
                <li>✓ 1-tap WhatsApp + smart inquiry form</li>
                <li>✓ Built-in SEO &amp; clear starting prices</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
