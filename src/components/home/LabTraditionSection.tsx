"use client";

import Image from "next/image";
import { ArrowRight, FileCheck2 } from "lucide-react";
import { SITE_BRAND } from "@/data/site-content";

export function LabTraditionSection() {
  return (
    <section className="w-full bg-[#FFF8F0] py-[clamp(48px,6vw,76px)] px-4 lg:px-8 border-t border-[#E3DCCC]/60">
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 items-center">
        {/* Left Botanical Illustration */}
        <div className="rounded-[16px] overflow-hidden">
          <Image
            src={SITE_BRAND.assets.labCowIllustration}
            alt="Botanical illustration of an indigenous Indian Gir cow beneath a shade tree"
            width={720}
            height={540}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Right Editorial + Lab Card */}
        <div className="space-y-6">
          <div>
            <h2 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26] leading-[1.15]">
              Tradition, thoughtfully followed
            </h2>
            <p className="text-[16px] md:text-[18px] text-[#5C6B65] mt-2">
              From A2 milk to earthen-pot curd, hand-churned makkhan to golden ghee.
            </p>
          </div>

          <div className="flex items-center gap-4 py-2">
            <Image
              src={SITE_BRAND.assets.labEmblem}
              alt="Emerald and gold traditional wooden Bilona butter churn emblem"
              width={64}
              height={64}
              sizes="64px"
              className="w-14 h-14 object-contain shrink-0"
            />
            <p className="text-[15px] md:text-[16px] font-semibold text-[#2B211D]">
              Slow-churned with a wooden bilona in small farm batches.
            </p>
          </div>

          {/* Dark Green Lab Card */}
          <div className="rounded-[16px] bg-[#082617] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-[10px] bg-white/10 flex items-center justify-center shrink-0 mt-0.5">
                <FileCheck2 className="w-5 h-5 text-[#FFBC71]" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-heading text-[18px] sm:text-[20px] font-semibold text-white leading-snug">
                  A batch lab report with every pack.
                </h3>
                <p className="text-[13px] text-white/80 mt-1">
                  Inspect the 90+ accredited purity tests behind our ghee.
                </p>
              </div>
            </div>

            <a
              href={SITE_BRAND.assets.labReportPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white text-[#082617] hover:bg-[#FFF8F0] text-[13px] font-bold shrink-0 transition-colors"
            >
              <span>View Lab Report</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
