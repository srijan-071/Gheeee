"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { BILONA_STEPS } from "@/data/site-content";

export function BilonaJourneySection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [index, setIndex] = useState(0);

  const slide = (dir: number) => {
    const next = Math.min(Math.max(0, index + dir), BILONA_STEPS.length - 1);
    setIndex(next);
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: dir * 290, behavior: "smooth" });
    }
  };

  return (
    <section
      id="bilona-journey"
      className="w-full bg-[#FFF8F0] py-[clamp(48px,6vw,76px)] px-4 lg:px-8 border-t border-[#E3DCCC]/60"
    >
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-[340px_1fr] gap-8 items-center">
        {/* Left Copy Column */}
        <div className="space-y-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65]">
            OUR PROMISE
          </p>
          <h2 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26] leading-[1.15]">
            The Bilona Journey
          </h2>
          <p className="text-[15px] text-[#2B211D]/85 leading-relaxed">
            From Our Farms to Your Family&apos;s Kitchen! Every jar of Namo
            Narayana A2 Gir Cow Bilona Ghee is crafted using the traditional
            Bilona method, a time-honoured process that values patience over
            shortcuts. Every step is carefully followed to preserve purity,
            authentic taste, and natural goodness.
          </p>
          <div className="pt-1">
            <Link
              href="/pages/farm-to-fork"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[10px] bg-[#00584B] hover:bg-[#003F36] text-white text-[14px] font-bold transition-colors"
            >
              <span>Know Our Journey</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Carousel */}
        <div className="relative min-w-0">
          <button
            type="button"
            aria-label="Previous step"
            onClick={() => slide(-1)}
            className="hidden sm:flex absolute -left-4 top-[42%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E3DCCC] shadow-md items-center justify-center text-[#1C2B26] hover:border-[#00584B] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2"
          >
            {BILONA_STEPS.map((item) => (
              <div
                key={item.step}
                className="w-[240px] sm:w-[270px] shrink-0 space-y-2.5"
              >
                <div className="relative aspect-[4/3] w-full rounded-[14px] overflow-hidden bg-[#EAE4D7] border border-[#E3DCCC]">
                  <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-1 rounded-[6px] bg-black/70 text-white text-[11px] font-bold">
                    {item.step}
                  </span>
                  {item.type === "video" ? (
                    <video
                      src={item.src}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <Image
                      src={item.src}
                      alt={item.title}
                      width={400}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
                <p className="text-[13px] font-semibold text-[#1C2B26] text-center">
                  {item.title}
                </p>
              </div>
            ))}
          </div>

          <button
            type="button"
            aria-label="Next step"
            onClick={() => slide(1)}
            className="hidden sm:flex absolute -right-4 top-[42%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E3DCCC] shadow-md items-center justify-center text-[#1C2B26] hover:border-[#00584B] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
