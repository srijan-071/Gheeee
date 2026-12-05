"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { SITE_BRAND } from "@/data/site-content";
import { IS_STATIC_EXPORT, staticSubmitContact } from "@/lib/static-client";

const careersSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().max(20).optional(),
  comment: z.string().trim().min(5, "Please share a short note about yourself"),
});

type CareersValues = z.infer<typeof careersSchema>;

export default function CareersPage() {
  const [notice, setNotice] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CareersValues>({
    resolver: zodResolver(careersSchema),
  });

  const onSubmit = async (values: CareersValues) => {
    setNotice(null);
    if (IS_STATIC_EXPORT) {
      staticSubmitContact({
        name: values.name,
        email: values.email,
        phone: values.phone ?? "",
        message: `[Careers Inquiry] ${values.comment}`,
      });
      setNotice({
        ok: true,
        text: "Thank you for applying! Our team will review your note and get in touch.",
      });
      reset();
      return;
    }
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: values.name,
        email: values.email,
        phone: values.phone ?? "",
        message: `[Careers Inquiry] ${values.comment}`,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setNotice({ ok: false, text: data.error ?? "Failed to send." });
      return;
    }
    setNotice({
      ok: true,
      text: "Thank you for applying! Our team will review your note and get in touch.",
    });
    reset();
  };

  return (
    <div className="w-full bg-[#FBF7EF]">
      <section className="w-full bg-[#082617] text-white py-16 px-4 lg:px-8 text-center">
        <div className="max-w-[760px] mx-auto space-y-3">
          <h1 className="font-heading text-[34px] md:text-[46px] font-semibold">
            Join the Namo Narayana Family
          </h1>
          <p className="text-[16px] text-white/85">
            We&apos;re building India&apos;s most trusted pure-food brand — and
            we&apos;re always looking for people who care about purity,
            tradition, and rural livelihoods.
          </p>
        </div>
      </section>

      <section className="max-w-[780px] mx-auto px-4 lg:px-8 py-12 space-y-8">
        <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 sm:p-8 shadow-sm space-y-4">
          <p className="text-[15px] text-[#2B211D]/90 leading-relaxed">
            We hire across sourcing, quality, operations, marketing, and
            technology. If our mission speaks to you, write to us at{" "}
            <a
              href={`mailto:${SITE_BRAND.email}`}
              className="text-[#00584B] font-semibold underline"
            >
              {SITE_BRAND.email}
            </a>{" "}
            with your resume and a few lines about why you&apos;d like to join,
            or use the form below.
          </p>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[13px] font-semibold mb-1">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  {...register("name")}
                  className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                />
                {errors.name && (
                  <p className="text-[12px] text-red-600 mt-1">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[13px] font-semibold mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                />
                {errors.email && (
                  <p className="text-[12px] text-red-600 mt-1">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-[13px] font-semibold mb-1">
                Phone number
              </label>
              <input
                type="tel"
                placeholder="+91 99999 99999"
                {...register("phone")}
                className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
              />
            </div>

            <div>
              <label className="block text-[13px] font-semibold mb-1">
                Comment
              </label>
              <textarea
                rows={4}
                placeholder="Tell us about your background and the role you're interested in"
                {...register("comment")}
                className="w-full p-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
              />
              {errors.comment && (
                <p className="text-[12px] text-red-600 mt-1">
                  {errors.comment.message}
                </p>
              )}
            </div>

            {notice && (
              <p
                className={`text-[13px] font-medium ${
                  notice.ok ? "text-[#00584B]" : "text-red-600"
                }`}
              >
                {notice.text}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="px-8 h-[44px] rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold cursor-pointer"
            >
              {isSubmitting ? "Sending..." : "Send"}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
