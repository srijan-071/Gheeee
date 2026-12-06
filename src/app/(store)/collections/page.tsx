import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { getAllCategories } from "@/lib/catalog-queries";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Product Collections",
  description:
    "Browse all Namo Narayana traditional pantry collections including Pure A2 Gir Cow Bilona Ghee packs and upcoming artisanal essentials.",
  path: "/collections",
});

export default async function CollectionsIndexPage() {
  const categories = await getAllCategories();
  const displayCats = categories.filter((c) => c.slug !== "all");

  return (
    <div className="w-full bg-[#FBF7EF] py-12 px-4 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="mb-9">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65] mb-1.5">
            SHOP BY COLLECTION
          </p>
          <h1 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26]">
            Collections
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayCats.map((cat) => {
            const thumb =
              cat.products[0]?.images[0] ?? cat.bannerImages[0] ?? null;

            return (
              <Link
                key={cat.id}
                href={`/collections/${cat.slug}`}
                className="group rounded-[14px] border border-[#E7E1D5] bg-white overflow-hidden hover:shadow-[0_10px_28px_rgba(28,43,38,0.10)] transition-all flex flex-col justify-between"
              >
                <div className="aspect-[4/3] w-full bg-[#FAF8F4] flex items-center justify-center p-4 overflow-hidden">
                  {thumb ? (
                    <Image
                      src={thumb}
                      alt={`${cat.name} collection preview jar`}
                      width={500}
                      height={375}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="text-center space-y-1">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#F5F1E8] text-[#5C6B65] text-[11px] font-bold uppercase tracking-wider">
                        Coming Soon
                      </span>
                      <p className="font-heading text-[22px] font-semibold text-[#1C2B26]">
                        {cat.name}
                      </p>
                    </div>
                  )}
                </div>

                <div className="p-5 flex items-center justify-between border-t border-[#EFECE6]">
                  <div>
                    <h2 className="font-heading text-[20px] font-semibold text-[#1C2B26] group-hover:text-[#00584B]">
                      {cat.name}
                    </h2>
                    <p className="text-[13px] text-[#5C6B65] mt-0.5">
                      {cat.products.length > 0
                        ? `${cat.products.length} products`
                        : "Coming Soon"}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#00584B] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
