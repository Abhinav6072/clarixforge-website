"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { agencyFaqs } from "@/data/faqs";

export function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8" id="faq">
      <div className="text-center">
        <span className="font-mono-tech text-xs font-semibold uppercase tracking-widest text-[#E89B3C]">
          Common Questions
        </span>
        <h2 className="mt-2 font-display text-3xl font-bold text-[#F7F5F0] sm:text-4xl">
          Everything Clients Ask{" "}
          <span className="font-editorial italic font-normal text-[#F5C77E]">Before Starting</span>
        </h2>
      </div>

      <div className="mt-10 space-y-3">
        {agencyFaqs.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.question} className="cf-surface rounded-2xl transition-colors">
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-display text-base font-semibold text-[#F7F5F0] sm:text-lg">
                  {item.question}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#F5C77E]">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              {isOpen ? (
                <div className="border-t border-white/10 px-6 pb-5 pt-3 text-sm leading-relaxed text-[#A1A1AA]">
                  {item.answer}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </section>
  );
}
