"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SITE_BRAND } from "@/data/site-content";
import { IS_STATIC_EXPORT, staticSubmitContact } from "@/lib/static-client";

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().max(20).optional(),
  message: z.string().trim().min(5, "Please enter your message"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactPage() {
  const [statusMsg, setStatusMsg] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatusMsg(null);
    if (IS_STATIC_EXPORT) {
      const res = staticSubmitContact(values);
      setStatusMsg({ ok: res.ok, text: res.message });
      reset();
      return;
    }
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setStatusMsg({
        ok: false,
        text: data.error ?? "Could not send message. Please try again.",
      });
      return;
    }
    setStatusMsg({ ok: true, text: data.message });
    reset();
  };

  return (
    <div className="w-full bg-[#FBF7EF] py-12 px-4 lg:px-8">
      <div className="max-w-[1160px] mx-auto">
        <div className="mb-9">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65] mb-1.5">
            WE ARE HERE TO HELP
          </p>
          <h1 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26]">
            Contact
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 items-start">
          {/* Contact Form Card */}
          <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 sm:p-8 shadow-sm">
            <h2 className="font-heading text-[24px] font-semibold text-[#1C2B26] mb-2">
              Send us a message
            </h2>
            <p className="text-[14px] text-[#5C6B65] mb-6">
              We&apos;d love to hear from you! Whether you have a question about
              our products, need help with an order, or just want to say hello —
              we&apos;re here for you.
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[13px] font-semibold text-[#1C2B26] mb-1"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    placeholder="Your full name"
                    {...register("name")}
                    className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#D8D3C8] bg-white text-[14px] focus:outline-none focus:border-[#00584B]"
                  />
                  {errors.name && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[13px] font-semibold text-[#1C2B26] mb-1"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    placeholder="you@example.com"
                    {...register("email")}
                    className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#D8D3C8] bg-white text-[14px] focus:outline-none focus:border-[#00584B]"
                  />
                  {errors.email && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {errors.email.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-[13px] font-semibold text-[#1C2B26] mb-1"
                >
                  Phone number
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder="+91 99999 99999"
                  {...register("phone")}
                  className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#D8D3C8] bg-white text-[14px] focus:outline-none focus:border-[#00584B]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[13px] font-semibold text-[#1C2B26] mb-1"
                >
                  Comment / Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  placeholder="How can we help you today?"
                  {...register("message")}
                  className="w-full p-3.5 rounded-[10px] border border-[#D8D3C8] bg-white text-[14px] focus:outline-none focus:border-[#00584B]"
                />
                {errors.message && (
                  <p className="text-[12px] text-red-600 mt-1">
                    {errors.message.message}
                  </p>
                )}
              </div>

              {statusMsg && (
                <div
                  className={`rounded-[10px] px-4 py-3 text-[13px] font-medium ${
                    statusMsg.ok
                      ? "bg-[#E4F2E4] text-[#0F4D3A]"
                      : "bg-red-50 text-red-700"
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="h-[46px] px-8 rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold transition-colors cursor-pointer"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Reference Official Support Info */}
          <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 sm:p-8 space-y-6 shadow-sm">
            <div>
              <h2 className="font-heading text-[24px] font-semibold text-[#1C2B26] mb-3">
                Get in Touch
              </h2>
              <div className="space-y-3 text-[14px] text-[#2B211D]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#00584B] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Customer Support Email</p>
                    <a
                      href={`mailto:${SITE_BRAND.email}`}
                      className="text-[#00584B] underline"
                    >
                      {SITE_BRAND.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#00584B] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Phone / WhatsApp</p>
                    <p>{SITE_BRAND.phones.join(" / ")}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#00584B] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">Response Time</p>
                    <p>
                      We typically respond within 24 hours (Mon–Sat, 10 AM – 7
                      PM IST).
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#00584B] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold">
                      Registered Office ({SITE_BRAND.legalName})
                    </p>
                    <p>{SITE_BRAND.address}</p>
                    <p className="text-[12px] text-[#5C6B65] mt-1">
                      FSSAI Licence: {SITE_BRAND.fssai} · GSTIN:{" "}
                      {SITE_BRAND.gstin}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#EFECE6] space-y-3 text-[13px] text-[#5C6B65]">
              <div>
                <h3 className="font-bold text-[#1C2B26]">
                  Order Related Queries
                </h3>
                <p className="mt-1">
                  For questions about your order status, shipping, returns, or
                  refunds, please email us with your <strong>Order ID</strong>{" "}
                  and we&apos;ll get back to you promptly.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1C2B26]">
                  Business &amp; Partnerships
                </h3>
                <p className="mt-1">
                  For bulk orders, wholesale enquiries, collaborations, or media
                  requests, write to us at {SITE_BRAND.email} with the subject
                  line &ldquo;Business Enquiry&rdquo;.
                </p>
              </div>
              <div>
                <h3 className="font-bold text-[#1C2B26]">Grievance Officer</h3>
                <p className="mt-1">
                  In accordance with the Consumer Protection (E-Commerce) Rules,
                  2020: Grievance Officer: {SITE_BRAND.grievanceOfficer} · Email:{" "}
                  {SITE_BRAND.email}. All grievances will be acknowledged within
                  48 hours and resolved within 30 days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
