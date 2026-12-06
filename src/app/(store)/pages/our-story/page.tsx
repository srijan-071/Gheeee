import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, Check } from "lucide-react";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Our Story — Rooted in Purity",
  description:
    "How Namo Narayana connects 5,000+ rural farmer families across India to bring traditional hand-churned A2 Bilona Ghee straight to your home.",
  path: "/pages/our-story",
});

const PROMISES = [
  "Native ingredients sourced from their original growing regions",
  "Traditional processing - Bilona churned, cold pressed, stone ground",
  "40+ quality checks on every single batch",
  "Fair prices that empower rural farming families",
];

export default function OurStoryPage() {
  return (
    <div className="w-full bg-[#FBF7EF]">
      {/* Dark Hero Header */}
      <section className="w-full bg-[#082617] text-white py-16 px-4 lg:px-8 text-center">
        <div className="max-w-[780px] mx-auto space-y-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFBC71]">
            Rooted in purity
          </p>
          <h1 className="font-heading text-[36px] md:text-[48px] font-semibold">
            Our Story
          </h1>
        </div>
      </section>

      <section className="max-w-[960px] mx-auto px-4 lg:px-8 py-14 space-y-10">
        <div className="rounded-[18px] bg-white border border-[#E7E1D5] p-7 sm:p-10 space-y-5 shadow-sm">
          <h2 className="font-heading text-[28px] md:text-[34px] font-semibold text-[#1C2B26]">
            From India&apos;s Heartland to Your Home
          </h2>
          <p className="text-[16px] text-[#2B211D]/85 leading-relaxed">
            Namo Narayana began with a simple belief: food should be as pure as
            it was in our grandparents&apos; kitchens. We work directly with
            5000+ farmer families across India&apos;s native regions to bring you
            ghee, oils, honey and more - made the traditional way, tested in
            certified labs, and delivered with zero preservatives.
          </p>
        </div>

        <div className="rounded-[18px] bg-white border border-[#E7E1D5] p-7 sm:p-10 space-y-5 shadow-sm">
          <h2 className="font-heading text-[26px] md:text-[32px] font-semibold text-[#1C2B26]">
            Our Promise
          </h2>
          <ul className="space-y-3">
            {PROMISES.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[15px] text-[#1C2B26] font-medium"
              >
                <span className="w-5 h-5 rounded-full bg-[#00584B] text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Check className="w-3 h-3" />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-[#EFECE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="font-heading text-[20px] italic text-[#00584B] font-semibold">
              Not high yield. Not lower cost. Just flavour, nutrition, and soul.
            </p>
            <Link
              href="/collections/all-products"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold shrink-0"
            >
              <span>Shop Pure Ghee</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
