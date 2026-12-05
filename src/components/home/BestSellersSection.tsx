"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ProductDTO } from "@/lib/catalog-queries";
import { ProductCard } from "@/components/product/ProductCard";

interface BestSellersSectionProps {
  products: ProductDTO[];
}

export function BestSellersSection({ products }: BestSellersSectionProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollByCard = (dir: number) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section className="w-full bg-white py-[clamp(48px,6vw,72px)] px-4 lg:px-8">
      <div className="max-w-[1360px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="max-w-[680px]">
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65] mb-2">
              CUSTOMERS’ FAVOURITE
            </p>
            <h2 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#242424] leading-[1.15]">
              Best Seller
            </h2>
            <p className="text-[15px] text-[#6B5D55] mt-2 leading-relaxed">
              Loved for its rich aroma, authentic taste and everyday use, our
              gir cow ghee is a customer favorite. Adding a wholesome richness
              and flavor to every meal, it brings out the best in everything.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/collections/all-products"
              className="inline-flex items-center gap-1.5 text-[14px] font-bold text-[#00584B] hover:underline mr-2"
            >
              <span>View all</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label="Previous products"
              className="w-10 h-10 rounded-full border border-[#D8D3C8] bg-white hover:border-[#00584B] text-[#1C2B26] flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label="Next products"
              className="w-10 h-10 rounded-full border border-[#D8D3C8] bg-white hover:border-[#00584B] text-[#1C2B26] flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 2 columns on mobile (390px), 4 columns on desktop */}
        <div
          ref={scrollRef}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
        >
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              rankLabel={`#${product.bestSellerRank}`}
              showPopularity
            />
          ))}
        </div>

        <div className="mt-6 flex md:hidden justify-center">
          <Link
            href="/collections/all-products"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-[#00584B] text-[#00584B] text-[14px] font-bold"
          >
            <span>View all</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
