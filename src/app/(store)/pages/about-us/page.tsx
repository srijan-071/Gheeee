import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { BILONA_STEPS, SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata, getAbsoluteUrl } from "@/lib/seo";
import { LazyAutoVideo } from "@/components/common/LazyAutoVideo";

export const metadata: Metadata = buildRouteMetadata({
  title: "About Namo Narayana — Traditional Bilona Ghee",
  description:
    "Discover how Namo Narayana (Himani Foods Pvt. Ltd.) partners with Indian farm families to hand-churn pure A2 Gir Cow Bilona Ghee tested across 90+ checks.",
  path: "/pages/about-us",
  imageUrl: SITE_BRAND.assets.aboutHeroBanner,
  imageAlt:
    "Tradition in Every Spoon — Gir cow and calf beside brass dairy vessels on an indigenous Indian farm",
});

const ABOUT_VIDEOS = [
  BILONA_STEPS[1].src,
  BILONA_STEPS[3].src,
  "https://namonarayana.com/cdn/shop/videos/c/vp/e60e9e9216384286ad7445ea474c6420/e60e9e9216384286ad7445ea474c6420.HD-1080p-7.2Mbps-90130411.mp4?v=0",
  BILONA_STEPS[7].src,
];

export default function AboutUsPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Namo Narayana",
    url: getAbsoluteUrl("/pages/about-us"),
    description:
      "At Namo Narayana (Himani Foods Pvt. Ltd.), we partner with native dairy farms to prepare A2 Gir Cow Bilona Ghee using slow traditional churning.",
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getAbsoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About Us",
        item: getAbsoluteUrl("/pages/about-us"),
      },
    ],
  };

  return (
    <div className="w-full bg-[#FBF7EF]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero Banner */}
      <section className="w-full bg-[#FAF6EE]">
        <div className="max-w-[1600px] mx-auto">
          <Image
            src={SITE_BRAND.assets.aboutHeroBanner}
            alt="Tradition in Every Spoon — Indigenous Gir cow and calf beside traditional brass milk vessels"
            width={2400}
            height={1000}
            sizes="(max-width: 1600px) 100vw, 1600px"
            priority
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* Our Story Split with Video Pair */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-8 py-14 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div className="grid grid-cols-2 gap-4">
          {ABOUT_VIDEOS.slice(0, 2).map((src, idx) => (
            <div
              key={src}
              className="aspect-[9/14] rounded-[16px] overflow-hidden bg-[#1C2B26] border border-[#E7E1D5] shadow-sm"
            >
              <LazyAutoVideo
                src={src}
                ariaLabel={`Namo Narayana Bilona farm story clip ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#00584B]">
            OUR HERITAGE
          </p>
          <h1 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26] leading-tight">
            Our Story
          </h1>
          <p className="text-[15px] font-semibold text-[#1C2B26]">
            Pure Goodness, Just the Way Nature Intended
          </p>
          <p className="text-[15px] text-[#2B211D]/85 leading-relaxed">
            At Namo Narayana, we believe good health begins with pure food. That
            belief inspired us to bring back the kind of desi ghee our
            grandparents trusted, made with patience, tradition, and honesty. In
            a world full of shortcuts, we chose the longer path because we
            believe purity is always worth the effort.
          </p>
          <p className="text-[15px] text-[#2B211D]/85 leading-relaxed">
            For generations, ghee has been more than just food in Indian homes.
            It has been a part of our traditions, festivals, and everyday meals.
            Over time, many products became commercial, losing the authentic
            taste and goodness that once made them special. That&apos;s why Namo
            Narayana was created — to bring back real A2 Gir Cow Ghee made the
            traditional Bilona way, without compromising on quality or purity.
          </p>
          <div className="pt-2">
            <Link
              href="/pages/our-story"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold transition-colors"
            >
              <span>Read Full Story</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Secondary Story Banner & Farm Source */}
      <section className="w-full bg-white py-14 px-4 lg:px-8 border-t border-[#E3DCCC]">
        <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5 order-2 lg:order-1">
            <div>
              <h2 className="font-heading text-[26px] md:text-[34px] font-semibold text-[#1C2B26]">
                Made the Traditional Bilona Way
              </h2>
              <p className="text-[15px] text-[#2B211D]/85 leading-relaxed mt-2">
                Every jar of Namo Narayana Ghee starts with fresh A2 milk from
                indigenous Gir cows. The milk is naturally turned into curd,
                hand-churned using the traditional Bilona method, and slow-cooked
                to create rich, aromatic, golden ghee. No shortcuts. No
                preservatives. No artificial additives.
              </p>
            </div>

            <div>
              <h3 className="font-heading text-[22px] font-semibold text-[#1C2B26]">
                Pure from the Source
              </h3>
              <p className="text-[15px] text-[#2B211D]/85 leading-relaxed mt-1.5">
                Our Gir cows are raised with care and allowed to graze naturally.
                We use only A2 milk, known for its traditional nutritional value
                and wholesome goodness. Every batch is carefully tested to
                ensure it meets the highest standards of quality before it
                reaches your home.
              </p>
            </div>

            <div className="p-5 rounded-[14px] bg-[#082617] text-white space-y-2">
              <p className="text-[14px] text-white/90">
                Namo Narayana is more than a ghee brand. Every product we make
                reflects one simple belief:
              </p>
              <p className="font-heading text-[18px] italic text-[#FFBC71]">
                &ldquo;If it isn&apos;t good enough for our own family, it
                isn&apos;t good enough for yours.&rdquo;
              </p>
              <p className="text-[13px] font-bold uppercase tracking-wider text-white/80 pt-1">
                Namo Narayana — Pure by Promise · Traditional by Heart
              </p>
            </div>
          </div>

          <div className="rounded-[16px] overflow-hidden border border-[#E7E1D5] order-1 lg:order-2">
            <Image
              src={SITE_BRAND.assets.aboutSecondaryBanner}
              alt="Traditional wooden Bilona ghee preparation craft at Namo Narayana"
              width={1200}
              height={900}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
