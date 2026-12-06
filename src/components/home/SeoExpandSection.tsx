"use client";

import { useState } from "react";
import { SEO_COPY } from "@/data/site-content";

export function SeoExpandSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="w-full bg-[#FAF7F2] py-[clamp(40px,5vw,60px)] px-4 lg:px-8 border-b border-[#E3DCCC]/60">
      <div className="max-w-[1000px] mx-auto text-center space-y-4">
        <h2 className="font-heading text-[26px] md:text-[34px] font-semibold text-[#1C2B26] leading-snug">
          {SEO_COPY.heading}
        </h2>

        <p className="text-[15px] text-[#2B211D]/85 leading-relaxed">
          {SEO_COPY.paragraphs[0]}
        </p>

        {expanded && (
          <div id="seo-expand-copy" className="space-y-4">
            {SEO_COPY.paragraphs.slice(1).map((para, i) => (
              <p
                key={i}
                className="text-[15px] text-[#2B211D]/85 leading-relaxed"
              >
                {para}
              </p>
            ))}
          </div>
        )}

        <div>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls="seo-expand-copy"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-[14px] font-bold text-[#D18C23] underline underline-offset-4 hover:text-[#00584B] cursor-pointer"
          >
            {expanded ? "See less" : "Read More"}
          </button>
        </div>
      </div>
    </section>
  );
}
