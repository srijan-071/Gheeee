"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { ANNOUNCEMENT_TEXT } from "@/data/site-content";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <div
      id="nn-abar"
      className="relative w-full bg-[#082617] text-white text-[13px] font-semibold leading-[1.4] tracking-[0.03em] py-[9px] px-10 flex items-center justify-center"
    >
      <div className="flex items-center justify-center gap-[7px] text-center">
        <span
          aria-hidden="true"
          className="text-[11px] font-bold tracking-wider opacity-90"
        >
          🇮🇳
        </span>
        <span>{ANNOUNCEMENT_TEXT}</span>
      </div>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Close announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
