"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from "lucide-react";
import { INFLUENTIAL_REELS } from "@/data/site-content";
import { LazyAutoVideo } from "@/components/common/LazyAutoVideo";

export function InfluentialVoicesSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [unmutedId, setUnmutedId] = useState<string | null>(null);

  const slide = (dir: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  const toggleMute = (id: string) => {
    const nextUnmuted = unmutedId === id ? null : id;
    setUnmutedId(nextUnmuted);
    INFLUENTIAL_REELS.forEach((r) => {
      const el = videoRefs.current[r.id];
      if (el) {
        el.muted = nextUnmuted !== r.id;
      }
    });
  };

  return (
    <section className="w-full bg-[#FFF8F0] py-[clamp(48px,6vw,76px)] px-4 lg:px-8">
      <div className="max-w-[1320px] mx-auto">
        <div className="text-center max-w-[740px] mx-auto mb-9">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65] mb-2">
            TRUST IN EVERY FRAME
          </p>
          <h2 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26] leading-[1.15]">
            Different Influential Voices With One Shared Choice
          </h2>
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="Previous testimonial video"
            onClick={() => slide(-1)}
            className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E3DCCC] shadow-md items-center justify-center text-[#1C2B26] hover:border-[#00584B] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            ref={trackRef}
            className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth pb-2"
          >
            {INFLUENTIAL_REELS.map((reel, idx) => {
              const isMuted = unmutedId !== reel.id;
              return (
                <div
                  key={reel.id}
                  className="relative w-[220px] sm:w-[270px] lg:w-[295px] aspect-[9/16] shrink-0 rounded-[16px] overflow-hidden bg-[#1C2B26] border border-[#E3DCCC] shadow-sm"
                >
                  <LazyAutoVideo
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                    }}
                    src={reel.videoUrl}
                    poster={reel.posterUrl}
                    ariaLabel={reel.ariaLabel}
                    muted={isMuted}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    aria-pressed={!isMuted}
                    aria-label={
                      isMuted
                        ? `Unmute reel ${idx + 1}`
                        : `Mute reel ${idx + 1}`
                    }
                    onClick={() => toggleMute(reel.id)}
                    className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Next testimonial video"
            onClick={() => slide(1)}
            className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white border border-[#E3DCCC] shadow-md items-center justify-center text-[#1C2B26] hover:border-[#00584B] cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
