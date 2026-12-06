"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Mail,
  MessageCircle,
  MessageSquare,
  Send,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/common/BrandIcons";
import {
  FOOTER_COLUMNS,
  FOOTER_MARQUEE_TEXT,
  SITE_BRAND,
} from "@/data/site-content";
import {
  IS_STATIC_EXPORT,
  staticSubscribeNewsletter,
} from "@/lib/static-client";

export function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    if (IS_STATIC_EXPORT) {
      const res = staticSubscribeNewsletter(email);
      setNewsletterMsg({ ok: res.ok, text: res.message });
      if (res.ok) setEmail("");
      return;
    }
    setSubmitting(true);
    setNewsletterMsg(null);
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterMsg({
          ok: false,
          text: data.error ?? "Please enter a valid email address.",
        });
      } else {
        setNewsletterMsg({ ok: true, text: data.message });
        setEmail("");
      }
    } catch {
      setNewsletterMsg({
        ok: false,
        text: "Network error. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="nn-footer" className="w-full relative overflow-hidden">
      {/* Top Taupe Marquee */}
      <div className="w-full bg-[#DBC1B3] text-[#082617] py-2 overflow-hidden">
        <div className="nn-marquee-track flex items-center gap-8 text-[10px] font-bold uppercase tracking-[0.12em] whitespace-nowrap">
          {Array.from({ length: 10 }).map((_, idx) => (
            <span
              key={idx}
              aria-hidden={idx > 0}
              className="inline-block px-2"
            >
              {FOOTER_MARQUEE_TEXT}
            </span>
          ))}
        </div>
      </div>

      {/* Newsletter Band (#082617) matching Screenshot 151 */}
      <div className="bg-[#082617] text-white py-9 px-4 lg:px-8">
        <div className="max-w-[1280px] mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex w-12 h-12 rounded-[12px] border border-white/25 bg-white/5 items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[#FFBC71]" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-heading text-[24px] md:text-[28px] font-bold text-white leading-tight">
                Join the Namo Narayana Family
              </h2>
              <p className="text-[14px] text-white/80 mt-0.5">
                Fresh Bilona batch updates, seasonal notes, and member offers.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-auto lg:min-w-[460px]">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5"
            >
              <div className="flex-1 flex items-center h-[47px] rounded-[50px] bg-white px-4 border border-white/30">
                <Mail className="w-4 h-4 text-[#5C6B65] mr-2.5 shrink-0" />
                <input
                  id="footer-newsletter-email"
                  name="email"
                  type="email"
                  required
                  aria-label="Enter your email address"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-transparent text-[14px] text-[#1C2B26] placeholder:text-[#6B5D55] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                style={{
                  background: "linear-gradient(135deg, #ffffff, #f8f1e4)",
                }}
                className="h-[44px] px-6 rounded-[12px] text-[#082617] text-[14px] font-extrabold inline-flex items-center justify-center gap-2 hover:opacity-95 transition-opacity shrink-0 cursor-pointer"
              >
                <span>{submitting ? "Joining..." : "Join Us"}</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
            <p className="text-[11px] text-white/75 mt-2">
              🔒 No spam. Unsubscribe anytime.
            </p>
            {newsletterMsg && (
              <p
                className={`mt-1.5 text-[12px] font-medium ${
                  newsletterMsg.ok ? "text-[#FFBC71]" : "text-red-300"
                }`}
              >
                {newsletterMsg.text}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer (#F0EEE9 + seamlessly top-faded countryside watercolor) */}
      <div className="relative bg-[#F0EEE9] text-[#000000] pt-12 pb-8 px-4 lg:px-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[250px] overflow-hidden"
        >
          <Image
            src={SITE_BRAND.assets.footerPanorama}
            alt=""
            width={2000}
            height={500}
            className="w-full h-full object-cover object-bottom opacity-45"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, #F0EEE9 0%, rgba(240,238,233,0.88) 42%, rgba(240,238,233,0) 100%)",
            }}
          />
        </div>

        <div className="relative z-10 max-w-[1280px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.25fr_0.9fr_0.9fr_0.9fr_1.25fr] gap-8 pb-10">
            {/* Brand Column */}
            <div className="space-y-3">
              <Link
                href="/"
                aria-label="Namo Narayana Home"
                className="inline-block"
              >
                <Image
                  src={SITE_BRAND.assets.footerLogo}
                  alt="Namo Narayana crest emblem"
                  width={150}
                  height={72}
                  sizes="150px"
                  className="h-[68px] w-auto object-contain"
                />
              </Link>
              <p className="text-[13px] font-bold text-[#082617]">
                {SITE_BRAND.tagline}
              </p>
              <p className="text-[12px] leading-relaxed text-[#242424]/85 max-w-[260px]">
                {SITE_BRAND.description}
              </p>
            </div>

            {/* SHOP Column */}
            <div className="border-b md:border-b-0 border-black/10 pb-3 md:pb-0">
              <button
                type="button"
                aria-expanded={openAccordion === "shop"}
                onClick={() => toggleAccordion("shop")}
                className="md:hidden w-full flex items-center justify-between py-2 font-heading text-[12px] font-extrabold uppercase tracking-[1.2px]"
              >
                <span>SHOP</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === "shop" ? "rotate-180" : ""
                  }`}
                />
              </button>
              <h3 className="hidden md:block font-heading text-[12px] font-extrabold uppercase tracking-[1.2px] text-black mb-3.5">
                SHOP
              </h3>
              <ul
                className={`space-y-2.5 text-[13px] text-black/85 ${
                  openAccordion === "shop" ? "block pt-1" : "hidden md:block"
                }`}
              >
                {FOOTER_COLUMNS.shop.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#00584B] transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 opacity-60 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* POLICIES Column */}
            <div className="border-b md:border-b-0 border-black/10 pb-3 md:pb-0">
              <button
                type="button"
                aria-expanded={openAccordion === "policies"}
                onClick={() => toggleAccordion("policies")}
                className="md:hidden w-full flex items-center justify-between py-2 font-heading text-[12px] font-extrabold uppercase tracking-[1.2px]"
              >
                <span>POLICIES</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === "policies" ? "rotate-180" : ""
                  }`}
                />
              </button>
              <h3 className="hidden md:block font-heading text-[12px] font-extrabold uppercase tracking-[1.2px] text-black mb-3.5">
                POLICIES
              </h3>
              <ul
                className={`space-y-2.5 text-[13px] text-black/85 ${
                  openAccordion === "policies"
                    ? "block pt-1"
                    : "hidden md:block"
                }`}
              >
                {FOOTER_COLUMNS.policies.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#00584B] transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 opacity-60 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COMPANY Column */}
            <div className="border-b md:border-b-0 border-black/10 pb-3 md:pb-0">
              <button
                type="button"
                aria-expanded={openAccordion === "company"}
                onClick={() => toggleAccordion("company")}
                className="md:hidden w-full flex items-center justify-between py-2 font-heading text-[12px] font-extrabold uppercase tracking-[1.2px]"
              >
                <span>COMPANY</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === "company" ? "rotate-180" : ""
                  }`}
                />
              </button>
              <h3 className="hidden md:block font-heading text-[12px] font-extrabold uppercase tracking-[1.2px] text-black mb-3.5">
                COMPANY
              </h3>
              <ul
                className={`space-y-2.5 text-[13px] text-black/85 ${
                  openAccordion === "company"
                    ? "block pt-1"
                    : "hidden md:block"
                }`}
              >
                {FOOTER_COLUMNS.company.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 hover:text-[#00584B] transition-colors"
                    >
                      <ArrowRight className="w-3 h-3 opacity-60 shrink-0" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* NEED HELP Column matching Screenshot 151 */}
            <div className="space-y-3.5">
              <h3 className="font-heading text-[12px] font-extrabold uppercase tracking-[1.2px] text-black">
                NEED HELP?
              </h3>
              <div>
                <a
                  href={SITE_BRAND.whatsappPlainUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-5 rounded-[10px] bg-[#082617] hover:bg-[#00584B] text-white text-[13px] font-bold transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Contact Us</span>
                </a>
              </div>
              <p className="text-[12px] leading-relaxed text-[#242424]/85">
                {SITE_BRAND.address}
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={SITE_BRAND.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-[10px] bg-[#082617] text-white flex items-center justify-center hover:bg-[#00584B] transition-colors"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_BRAND.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-9 h-9 rounded-[10px] bg-[#082617] text-white flex items-center justify-center hover:bg-[#00584B] transition-colors"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_BRAND.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-9 h-9 rounded-[10px] bg-[#082617] text-white flex items-center justify-center hover:bg-[#00584B] transition-colors"
                >
                  <YouTubeIcon className="w-4 h-4" />
                </a>
                <a
                  href={SITE_BRAND.social.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="w-9 h-9 rounded-[10px] bg-[#082617] text-white flex items-center justify-center hover:bg-[#00584B] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* 3 Trust Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 pb-6 border-b border-black/15">
            <span className="px-4 py-1.5 rounded-full bg-white/90 border border-black/10 text-[12px] font-semibold text-[#082617]">
              🌿 100% Natural
            </span>
            <span className="px-4 py-1.5 rounded-full bg-white/90 border border-black/10 text-[12px] font-semibold text-[#082617]">
              🔬 Lab Tested
            </span>
            <span className="px-4 py-1.5 rounded-full bg-white/90 border border-black/10 text-[12px] font-semibold text-[#082617]">
              🚜 Farm Direct
            </span>
          </div>

          {/* Bottom Bar (with clean placement away from floating WhatsApp pill) */}
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-[12px] text-[#242424]/90 pr-0 md:pr-36">
            <p className="text-center md:text-left">
              © 2026 Namo Narayana. All rights reserved by{" "}
              {SITE_BRAND.copyrightName}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <span>Secure Payments:</span>
              <Image
                src={SITE_BRAND.assets.paymentStrip}
                alt="Accepted payment badges including UPI, Visa, Mastercard, RuPay, and Cash on Delivery"
                width={260}
                height={26}
                sizes="260px"
                className="h-[22px] w-auto object-contain"
              />
            </div>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-black/15 text-[12px] font-semibold text-[#082617] hover:bg-[#082617] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
