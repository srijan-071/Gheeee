import { Clock, ShieldCheck, Star, Users } from "lucide-react";
import { TESTIMONIALS, TESTIMONIAL_PILLS } from "@/data/site-content";

const PILL_ICONS = [ShieldCheck, Users, Clock, Star];

export function TestimonialsSection() {
  return (
    <section className="w-full bg-[#FFF8F0] py-[clamp(48px,6vw,76px)] px-4 lg:px-8 border-t border-[#E3DCCC]/60">
      <div className="max-w-[1320px] mx-auto">
        {/* Top Row matching Screenshot 765 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-[660px]">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#E3DCCC] text-[11px] font-bold uppercase tracking-[0.12em] text-[#082617] mb-3">
              ★ TRUSTED ACROSS INDIA ★
            </span>
            <h2 className="font-heading text-[32px] md:text-[46px] font-semibold text-[#1C2B26] leading-[1.12]">
              What Our{" "}
              <span className="text-[#00584B]">Customers Say</span>
            </h2>
            <p className="text-[16px] font-semibold text-[#1C2B26] mt-2">
              The Love We Earn, One Jar at a Time.
            </p>
            <p className="text-[14px] text-[#6B5D55] mt-1">
              From first-time tasters to multi-year pantry regulars, see why
              Indian families choose Namo Narayana A2 Gir Cow Bilona Ghee.
            </p>
          </div>

          {/* 4.9 Ring Gauge Rating Summary */}
          <div className="inline-flex items-center gap-4 px-6 py-4 rounded-[16px] bg-white border border-[#E3DCCC] shadow-sm self-start md:self-auto shrink-0">
            <div className="w-12 h-12 rounded-full border-[3.5px] border-[#00584B] flex items-center justify-center font-heading text-[17px] font-bold text-[#00584B]">
              4.9
            </div>
            <div className="text-left">
              <div
                aria-hidden="true"
                className="text-[#F5B301] text-[15px] tracking-wider leading-none"
              >
                ★★★★★
              </div>
              <span className="sr-only">4.9 out of 5 stars</span>
              <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#5C6B65] mt-1">
                OVERALL RATING
              </p>
              <p className="text-[13px] font-bold text-[#1C2B26]">
                10,000+ reviews
              </p>
            </div>
          </div>
        </div>

        {/* 3 Customer Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <article
              key={t.id}
              className={`rounded-[16px] p-6 sm:p-7 flex flex-col justify-between transition-shadow ${
                t.featured
                  ? "bg-[#00584B] text-white shadow-lg"
                  : "bg-white text-[#1C2B26] border border-[#E3DCCC] shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="text-[#F5B301] text-[15px] tracking-wide"
                    aria-label="5 out of 5 stars"
                  >
                    ★★★★★
                  </div>
                  <span
                    aria-hidden="true"
                    className={`font-serif text-[32px] leading-none ${
                      t.featured ? "text-white/20" : "text-black/10"
                    }`}
                  >
                    &ldquo;
                  </span>
                </div>

                <p
                  className={`italic text-[14.5px] leading-[1.75] tracking-[0.04em] line-clamp-6 ${
                    t.featured ? "text-white/95" : "text-[#2B211D]"
                  }`}
                >
                  {t.quote}
                </p>

                <span
                  className={`inline-block mt-4 px-3 py-1 rounded-full text-[12px] font-semibold ${
                    t.featured
                      ? "bg-white/15 text-white"
                      : "bg-[#EFF4F1] text-[#00584B]"
                  }`}
                >
                  {t.headline}
                </span>
              </div>

              <div
                className={`mt-6 pt-4 border-t flex items-center justify-between gap-3 ${
                  t.featured ? "border-white/15" : "border-[#EFECE6]"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full font-bold text-[15px] flex items-center justify-center shrink-0 ${
                      t.featured
                        ? "bg-white/15 text-white border border-white/30"
                        : "bg-[#F3EFE6] text-[#082617]"
                    }`}
                  >
                    {t.initial}
                  </div>
                  <div>
                    <p
                      className={`text-[14px] font-bold ${
                        t.featured ? "text-white" : "text-[#1C2B26]"
                      }`}
                    >
                      {t.name}
                    </p>
                    <p
                      className={`text-[11px] font-semibold ${
                        t.featured ? "text-white/80" : "text-[#00584B]"
                      }`}
                    >
                      <span aria-hidden="true">✓</span> {t.badge}
                    </p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className={`text-[11px] ${
                    t.featured ? "text-white/60" : "text-[#5C6B65]"
                  }`}
                >
                  👍 Helpful
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* 4 Bottom Trust Pills */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {TESTIMONIAL_PILLS.map((pill, idx) => {
            const Icon = PILL_ICONS[idx % PILL_ICONS.length];
            return (
              <div
                key={pill}
                className="flex items-center justify-center gap-2 px-4 py-3 rounded-[12px] bg-white border border-[#E3DCCC] text-[12px] sm:text-[13px] font-semibold text-[#1C2B26] shadow-xs"
              >
                <Icon className="w-4 h-4 text-[#00584B] shrink-0" />
                <span>{pill}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
