"use client";

import { FormEvent, useState } from "react";
import { Bot, Send, X, MessageSquare, Sparkles } from "lucide-react";
import { getWhatsAppUrl } from "@/data/site";
import { trackEvent } from "@/lib/analytics";

interface ChatMsg {
  role: "assistant" | "user";
  text: string;
}

const quickPrompts = [
  "Website cost?",
  "E-commerce store details",
  "AI Chatbot for my business",
  "Show live websites",
];

export function AiAssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      role: "assistant",
      text: "Hi! I'm the ClarixForge AI Assistant. Ask me about website pricing, online stores, AI chatbots, or our live projects!",
    },
  ]);

  async function sendMessage(question: string) {
    const clean = question.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", text: clean }]);
    setInput("");
    setLoading(true);
    trackEvent("ai_assistant_question", { query_length: clean.length });

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.ok
            ? data.reply
            : data.error || "Please message Abhinav directly on WhatsApp (+91 93528 96072).",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Connection hiccup—please tap WhatsApp below to chat directly with Abhinav!",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <>
      {/* Floating AI Assistant Toggle Pill positioned cleanly above WhatsApp button */}
      {!open ? (
        <button
          type="button"
          onClick={() => {
            setOpen(true);
            trackEvent("ai_assistant_opened");
          }}
          data-follow-text="TRY AI BOT"
          aria-label="Open ClarixForge AI Assistant"
          className="fixed bottom-20 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#E89B3C]/50 bg-[#141318]/95 px-4 py-2.5 text-xs font-semibold text-[#F5C77E] shadow-2xl backdrop-blur-md transition-transform hover:scale-105"
        >
          <Bot className="h-4 w-4 text-[#E89B3C]" />
          <span>Ask AI Assistant</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label="ClarixForge AI Assistant"
          className="fixed bottom-20 right-4 z-50 flex w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0D0D10]/95 shadow-2xl backdrop-blur-xl sm:right-5"
        >
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141318] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#E89B3C]/45 bg-[#E89B3C]/10">
                <Sparkles className="h-4 w-4 text-[#E89B3C]" />
              </div>
              <div>
                <div className="font-display text-xs font-bold text-[#F7F5F0]">
                  ClarixForge AI Assistant
                </div>
                <div className="text-[10px] text-emerald-400">Live Demo &bull; Instant Answers</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI Assistant"
              className="rounded-lg p-1.5 text-[#A1A1AA] hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[300px] space-y-3 overflow-y-auto p-4 text-xs">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto rounded-tr-sm bg-[#F7F5F0] text-[#09090B] font-medium"
                    : "rounded-tl-sm border border-white/10 bg-[#16161B] text-[#E4E4E7]"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading ? (
              <div className="max-w-[70%] rounded-2xl rounded-tl-sm border border-white/10 bg-[#16161B] px-3.5 py-2 text-[#A1A1AA]">
                Thinking...
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2.5">
            {quickPrompts.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendMessage(qp)}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] text-[#F5C77E] hover:border-[#E89B3C]/50"
              >
                {qp}
              </button>
            ))}
          </div>

          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about price, timeline, AI..."
              className="w-full rounded-xl border border-white/15 bg-[#09090B] px-3 py-2 text-xs text-[#F7F5F0] placeholder-zinc-500 focus:border-[#E89B3C] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="cf-accent-btn flex h-8 w-8 shrink-0 items-center justify-center rounded-xl disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>

          <a
            href={getWhatsAppUrl("Hi Abhinav, I chatted with the ClarixForge AI Assistant and want to discuss a project.")}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 border-t border-white/10 bg-emerald-500/10 py-2 text-[11px] font-semibold text-emerald-300 hover:bg-emerald-500/20"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            Talk to Abhinav on WhatsApp &rarr;
          </a>
        </div>
      )}
    </>
  );
}
