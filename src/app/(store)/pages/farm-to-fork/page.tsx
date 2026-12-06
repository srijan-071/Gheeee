import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Farm to Fork Process",
  description:
    "Follow our 4-step Farm to Fork standard: indigenous sourcing, wooden Bilona churning, multi-layer accredited lab testing, and fresh sealed delivery.",
  path: "/pages/farm-to-fork",
});

const STEPS = [
  {
    num: "01",
    title: "Native Sourcing",
    desc: "We source from indigenous farms in each ingredient's original growing region - the right soil, altitude, and season.",
  },
  {
    num: "02",
    title: "Traditional Processing",
    desc: "Bilona churning for ghee, wooden cold-pressing for oils, stone grinding for flours. Slow methods that preserve nutrition.",
  },
  {
    num: "03",
    title: "Three Layers of Testing",
    desc: "Every batch is tested at sourcing, during processing, and before packaging - 40+ lab checks for purity, adulteration, and nutrition.",
  },
  {
    num: "04",
    title: "Fresh to Your Door",
    desc: "Small batches, sealed at source, and shipped across India in secure packaging within days of production.",
  },
];

export default function FarmToForkPage() {
  return (
    <div className="w-full bg-[#FBF7EF]">
      <section className="w-full bg-[#082617] text-white py-16 px-4 lg:px-8 text-center">
        <div className="max-w-[780px] mx-auto space-y-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFBC71]">
            Farm to fork
          </p>
          <h1 className="font-heading text-[36px] md:text-[48px] font-semibold">
            Farm to Fork
          </h1>
          <p className="text-[16px] text-white/85">
            Every Namo Narayana product travels a carefully guarded path from
            farm to your family&apos;s plate.
          </p>
        </div>
      </section>

      <section className="max-w-[1060px] mx-auto px-4 lg:px-8 py-14 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {STEPS.map((st) => (
            <article
              key={st.num}
              className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 sm:p-8 shadow-sm space-y-3"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-[#E4F2E4] text-[#00584B] text-[12px] font-extrabold tracking-wider">
                {st.num}
              </span>
              <h2 className="font-heading text-[24px] font-semibold text-[#1C2B26]">
                {st.title}
              </h2>
              <p className="text-[15px] text-[#2B211D]/85 leading-relaxed">
                {st.desc}
              </p>
            </article>
          ))}
        </div>

        <div className="text-center pt-4">
          <Link
            href="/collections/all-products"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold transition-colors"
          >
            <span>Explore Our Bilona Ghee</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
