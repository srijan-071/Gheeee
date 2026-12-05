import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Droplet, Leaf, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { getAllProductsSorted } from "@/lib/catalog-queries";
import {
  HOMEPAGE_FAQS,
  PRESS_PUBLICATIONS,
  SITE_BRAND,
  STATS_ITEMS,
  TRUST_MARQUEE_ITEMS,
} from "@/data/site-content";
import { BestSellersSection } from "@/components/home/BestSellersSection";
import { LabTraditionSection } from "@/components/home/LabTraditionSection";
import { BilonaJourneySection } from "@/components/home/BilonaJourneySection";
import { SeoExpandSection } from "@/components/home/SeoExpandSection";
import { ProductSpotlightSection } from "@/components/home/ProductSpotlightSection";
import { InfluentialVoicesSection } from "@/components/home/InfluentialVoicesSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FaqAccordion } from "@/components/common/FaqAccordion";

export const metadata: Metadata = {
  title: "Buy Pure A2 Gir Cow Bilona Ghee Online - Namo Narayana",
  description:
    "Order 100% pure A2 Gir Cow Bilona Ghee online. Traditional hand-churned ghee with 90+ quality checks and lab reports. Free COD pan India.",
  alternates: {
    canonical: "/",
  },
};

const MARQUEE_ICONS = [Droplet, ShieldCheck, Leaf, Sparkles, Truck];

export default async function HomePage() {
  const products = await getAllProductsSorted("best-selling");

  return (
    <div className="w-full overflow-x-hidden">
      {/* Section 3: Hero Banner */}
      <section className="w-full bg-[#FFF8F0]">
        <div className="max-w-[1600px] mx-auto">
          <Link
            href="/products/pure-desi-cow-ghee-5-litre"
            aria-label="Shop Pure A2 Gir Cow Bilona Ghee"
            className="block w-full"
          >
            <Image
              src={SITE_BRAND.assets.heroBanner}
              alt="Namo Narayana Pure A2 Gir Cow Bilona Ghee"
              width={1920}
              height={1015}
              priority
              className="w-full h-auto object-cover"
            />
          </Link>
        </div>
      </section>

      {/* Section 4: Trust Feature Marquee with outline icons matching reference */}
      <section
        aria-label="Key quality highlights"
        className="w-full bg-[#FFF8F0] border-y border-[#E3DCCC] py-3 overflow-hidden"
      >
        <div className="nn-marquee-track flex items-center gap-8 whitespace-nowrap text-[13px] md:text-[14px] font-semibold text-[#082617]">
          {[0, 1, 2, 3].map((repeatIdx) => (
            <React.Fragment key={repeatIdx}>
              {TRUST_MARQUEE_ITEMS.map((item, itemIdx) => {
                const Icon = MARQUEE_ICONS[itemIdx % MARQUEE_ICONS.length];
                return (
                  <span
                    key={`${repeatIdx}-${item}`}
                    className="inline-flex items-center gap-2.5 px-2"
                  >
                    <Icon className="w-4 h-4 text-[#00584B]" />
                    <span>{item}</span>
                    <span className="text-[#5C6B65] pl-4" aria-hidden="true">
                      •
                    </span>
                  </span>
                );
              })}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Section 5: Best Sellers Grid/Carousel */}
      <BestSellersSection products={products} />

      {/* Section 6: Stats Counter Banner */}
      <section
        className="relative w-full py-12 md:py-16 px-4 lg:px-8 text-white overflow-hidden"
        style={{
          backgroundColor: "#082617",
          backgroundImage: `url('${SITE_BRAND.assets.counterBg}')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-[1280px] mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0">
          {STATS_ITEMS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`text-center px-4 py-2 ${
                idx < STATS_ITEMS.length - 1
                  ? "lg:border-r lg:border-white/20"
                  : ""
              }`}
            >
              <p className="font-heading text-[32px] sm:text-[40px] md:text-[48px] font-bold leading-none text-white">
                {stat.number}
                <span className="text-white">{stat.suffix}</span>
              </p>
              <p className="text-[13px] sm:text-[14px] font-medium text-white/90 mt-2">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 7: Tradition & Lab Split */}
      <LabTraditionSection />

      {/* Section 8: The Bilona Journey Carousel */}
      <BilonaJourneySection />

      {/* Section 9: Why Choose Banner */}
      <section className="w-full bg-[#082617]">
        <div className="max-w-[1600px] mx-auto">
          <Image
            src={SITE_BRAND.assets.whyChooseBanner}
            alt="Why Choose Namo Narayan Ghee — 100% Pure & Natural, No Added Preservatives, 100% Vegetarian Product, Trusted by Thousands"
            width={2400}
            height={780}
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Section 10: SEO Rich Text Expandable */}
      <SeoExpandSection />

      {/* Section 11: Product Spotlight Split */}
      <ProductSpotlightSection products={products} />

      {/* Section 12: Press Strip Marquee matching Screenshot 760 */}
      <section className="w-full bg-[#082617] text-white py-11 overflow-hidden">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 text-center mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#FFBC71] mb-1.5">
            IN THE SPOTLIGHT
          </p>
          <h2 className="font-heading text-[28px] md:text-[38px] font-semibold text-white">
            Trusted and Loved Across India
          </h2>
        </div>

        <div className="nn-marquee-track flex items-center gap-14 whitespace-nowrap px-4">
          {[0, 1, 2].map((repeatIdx) => (
            <React.Fragment key={repeatIdx}>
              {PRESS_PUBLICATIONS.map((name) => (
                <span
                  key={`${repeatIdx}-${name}`}
                  className="font-heading text-[20px] sm:text-[24px] md:text-[26px] font-bold tracking-tight text-white/95"
                >
                  {name}
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* Section 13: Influential Voices Reels */}
      <InfluentialVoicesSection />

      {/* Section 14: Testimonials */}
      <TestimonialsSection />

      {/* Section 15: Homepage FAQ */}
      <FaqAccordion items={HOMEPAGE_FAQS} />
    </div>
  );
}
