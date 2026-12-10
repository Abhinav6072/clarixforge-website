"use client";

import { FormEvent, useEffect, useState } from "react";
import { CheckCircle2, Loader2, Send, MessageSquare } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";
import { servicesData } from "@/data/services";
import { trackEvent } from "@/lib/analytics";

export function ContactForms({ initialService = "" }: { initialService?: string }) {
  const [tab, setTab] = useState<"inquiry" | "contact">("inquiry");
  const [submitting, setSubmitting] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const [contactState, setContactState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    message: "",
    websiteHoneypot: "",
  });

  const [inquiryState, setInquiryState] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    country: "India",
    service: initialService || servicesData[0].title,
    budget: "₹15,000 – ₹35,000 ($350 – $750)",
    timeline: "2 – 4 Weeks",
    details: "",
    websiteHoneypot: "",
  });

  useEffect(() => {
    if (initialService) {
      setInquiryState((prev) => ({ ...prev, service: initialService }));
    }
  }, [initialService]);

  async function submitContact(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactState),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatusMsg({ ok: false, text: json.error || "Could not submit contact message." });
      } else {
        setStatusMsg({ ok: true, text: `${json.message} (Ref: ${json.id})` });
        trackEvent("contact_submitted", { id: String(json.id || "") });
        setContactState({ name: "", email: "", phone: "", company: "", message: "", websiteHoneypot: "" });
      }
    } catch {
      setStatusMsg({ ok: false, text: "Network error. Please try WhatsApp directly." });
    } finally {
      setSubmitting(false);
    }
  }

  async function submitInquiry(e: FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiryState),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        setStatusMsg({ ok: false, text: json.error || "Could not submit project inquiry." });
      } else {
        setStatusMsg({ ok: true, text: `${json.message} (Ref: ${json.id})` });
        trackEvent("project_inquiry_submitted", { service: inquiryState.service });
        setInquiryState((prev) => ({
          ...prev,
          name: "",
          email: "",
          phone: "",
          company: "",
          details: "",
          websiteHoneypot: "",
        }));
      }
    } catch {
      setStatusMsg({ ok: false, text: "Network error. Please try WhatsApp directly." });
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls =
    "mt-1.5 w-full rounded-xl border border-white/15 bg-[#09090B] px-4 py-2.5 text-sm text-[#F7F5F0] placeholder-zinc-500 focus:border-[#E89B3C] focus:outline-none";

  return (
    <div id="inquiry" className="cf-surface rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="inline-flex rounded-full border border-white/15 bg-[#09090B] p-1">
          <button
            type="button"
            onClick={() => {
              setTab("inquiry");
              setStatusMsg(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "inquiry" ? "bg-[#F7F5F0] text-[#09090B]" : "text-[#A1A1AA] hover:text-white"
            }`}
          >
            Project Inquiry Form
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("contact");
              setStatusMsg(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
              tab === "contact" ? "bg-[#F7F5F0] text-[#09090B]" : "text-[#A1A1AA] hover:text-white"
            }`}
          >
            Quick Message
          </button>
        </div>

        <a
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/20"
        >
          <MessageSquare className="h-4 w-4" />
          Instant WhatsApp Chat
        </a>
      </div>

      {statusMsg ? (
        <div
          className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
            statusMsg.ok
              ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
              : "border-red-500/40 bg-red-500/10 text-red-200"
          }`}
        >
          {statusMsg.ok ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : null}
          <span>{statusMsg.text}</span>
        </div>
      ) : null}

      {tab === "inquiry" ? (
        <form onSubmit={submitInquiry} className="mt-6 space-y-5">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={inquiryState.websiteHoneypot}
            onChange={(e) => setInquiryState({ ...inquiryState, websiteHoneypot: e.target.value })}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Full Name *
              <input
                required
                value={inquiryState.name}
                onChange={(e) => setInquiryState({ ...inquiryState, name: e.target.value })}
                placeholder="e.g. Rohan Sharma"
                className={inputCls}
              />
            </label>
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Work / Business Email *
              <input
                required
                type="email"
                value={inquiryState.email}
                onChange={(e) => setInquiryState({ ...inquiryState, email: e.target.value })}
                placeholder="you@company.com"
                className={inputCls}
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Phone / WhatsApp *
              <input
                required
                value={inquiryState.phone}
                onChange={(e) => setInquiryState({ ...inquiryState, phone: e.target.value })}
                placeholder="+91 98XXXXXXXX"
                className={inputCls}
              />
            </label>
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Business / Brand Name
              <input
                value={inquiryState.company}
                onChange={(e) => setInquiryState({ ...inquiryState, company: e.target.value })}
                placeholder="Optional"
                className={inputCls}
              />
            </label>
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Country / Market *
              <input
                required
                value={inquiryState.country}
                onChange={(e) => setInquiryState({ ...inquiryState, country: e.target.value })}
                placeholder="India, US, UK, AU..."
                className={inputCls}
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <label className="block text-xs font-medium text-[#E4E4E7]">
              What Do You Need? *
              <select
                value={inquiryState.service}
                onChange={(e) => setInquiryState({ ...inquiryState, service: e.target.value })}
                className={inputCls}
              >
                {servicesData.map((s) => (
                  <option key={s.slug} value={s.title}>
                    {s.title}
                  </option>
                ))}
                <option value="Business Website">Business Website</option>
                <option value="E-commerce Website (Online Store)">E-commerce Website (Online Store)</option>
                <option value="Website + AI Chatbot & Automation">Website + AI Chatbot &amp; Automation</option>
                <option value="Custom Software / CRM / SaaS MVP">Custom Software / CRM / SaaS MVP</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-[#E4E4E7]">
              Estimated Budget *
              <select
                value={inquiryState.budget}
                onChange={(e) => setInquiryState({ ...inquiryState, budget: e.target.value })}
                className={inputCls}
              >
                <option>₹10,000 – ₹15,000 ($250 – $350)</option>
                <option>₹15,000 – ₹35,000 ($350 – $750)</option>
                <option>₹35,000 – ₹75,000 ($750 – $1,800)</option>
                <option>₹75,000+ ($1,800+)</option>
                <option>Need Estimate After Call</option>
              </select>
            </label>

            <label className="block text-xs font-medium text-[#E4E4E7]">
              Target Timeline
              <select
                value={inquiryState.timeline}
                onChange={(e) => setInquiryState({ ...inquiryState, timeline: e.target.value })}
                className={inputCls}
              >
                <option>Urgent (1 – 2 Weeks)</option>
                <option>2 – 4 Weeks</option>
                <option>1 – 2 Months</option>
                <option>Flexible</option>
              </select>
            </label>
          </div>

          <label className="block text-xs font-medium text-[#E4E4E7]">
            Tell Us About Your Business &amp; Goal *
            <textarea
              required
              rows={4}
              value={inquiryState.details}
              onChange={(e) => setInquiryState({ ...inquiryState, details: e.target.value })}
              placeholder="Explain in simple words what you want to build or fix—e.g. 'I run a dental clinic and want online appointment booking + WhatsApp reminders.'"
              className={inputCls}
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="cf-accent-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold disabled:opacity-60 sm:w-auto"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Send Project Inquiry
          </button>
        </form>
      ) : (
        <form onSubmit={submitContact} className="mt-6 space-y-5">
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={contactState.websiteHoneypot}
            onChange={(e) => setContactState({ ...contactState, websiteHoneypot: e.target.value })}
            className="hidden"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Your Name *
              <input
                required
                value={contactState.name}
                onChange={(e) => setContactState({ ...contactState, name: e.target.value })}
                placeholder="Your full name"
                className={inputCls}
              />
            </label>
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Email Address *
              <input
                required
                type="email"
                value={contactState.email}
                onChange={(e) => setContactState({ ...contactState, email: e.target.value })}
                placeholder="you@example.com"
                className={inputCls}
              />
            </label>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Phone / WhatsApp
              <input
                value={contactState.phone}
                onChange={(e) => setContactState({ ...contactState, phone: e.target.value })}
                placeholder="Optional"
                className={inputCls}
              />
            </label>
            <label className="block text-xs font-medium text-[#E4E4E7]">
              Company
              <input
                value={contactState.company}
                onChange={(e) => setContactState({ ...contactState, company: e.target.value })}
                placeholder="Optional"
                className={inputCls}
              />
            </label>
          </div>

          <label className="block text-xs font-medium text-[#E4E4E7]">
            Message *
            <textarea
              required
              rows={4}
              value={contactState.message}
              onChange={(e) => setContactState({ ...contactState, message: e.target.value })}
              placeholder="How can we help your business?"
              className={inputCls}
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="cf-accent-btn inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold disabled:opacity-60 sm:w-auto"
          >
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Send Message
          </button>
        </form>
      )}
    </div>
  );
}
