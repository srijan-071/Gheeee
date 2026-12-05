"use client";

import { MessageCircle } from "lucide-react";
import { SITE_BRAND } from "@/data/site-content";

export function WhatsAppFloat() {
  return (
    <a
      href={SITE_BRAND.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us"
      className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-[13px] md:text-[14px] px-4 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.2)] transition-transform hover:scale-[1.03]"
    >
      <MessageCircle className="w-5 h-5 fill-current" />
      <span>Chat with us</span>
    </a>
  );
}
