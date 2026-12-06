"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  items: FaqItem[];
}

export function FaqAccordion({
  eyebrow = "GOT QUESTIONS?",
  heading = "Frequently Asked Questions",
  subtitle = "Everything you need to know about our ghee, our process, and our promise of purity.",
  items,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="w-full bg-[#FFF8F0] py-[clamp(48px,6vw,76px)] px-4 lg:px-8 border-t border-[#E3DCCC]/60">
      <div className="max-w-[920px] mx-auto">
        <div className="text-center mb-9">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65] mb-2">
            {eyebrow}
          </p>
          <h2 className="font-heading text-[30px] md:text-[40px] font-semibold text-[#1C2B26] leading-[1.15]">
            {heading}
          </h2>
          <p className="text-[15px] text-[#6B5D55] mt-2">{subtitle}</p>
        </div>

        <div className="space-y-3">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.question}
                className="rounded-[12px] border border-[#E3DCCC] bg-white overflow-hidden"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left text-[15px] sm:text-[16px] font-semibold text-[#1C2B26] hover:text-[#00584B] cursor-pointer"
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <X className="w-5 h-5 shrink-0 text-[#00584B]" aria-hidden="true" />
                  ) : (
                    <Plus className="w-5 h-5 shrink-0 text-[#00584B]" aria-hidden="true" />
                  )}
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-label={item.question}
                    className="px-5 pb-4 text-[14px] sm:text-[15px] text-[#2B211D]/85 leading-relaxed border-t border-[#EFECE6] pt-3"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
