"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, Minus, Plus, ShoppingBag } from "lucide-react";
import type { ProductDTO } from "@/lib/catalog-queries";
import { useStore } from "@/context/StoreContext";
import { SITE_BRAND } from "@/data/site-content";
import { formatINR } from "@/lib/format";

interface ProductSpotlightSectionProps {
  products: ProductDTO[];
}

const SPOTLIGHT_HIGHLIGHTS = [
  "Traditional Wooden Bilona Churned",
  "90+ Accredited Lab Checks",
  "Zero Preservatives or Essence",
  "Batch Lab Report Verified",
];

export function ProductSpotlightSection({
  products,
}: ProductSpotlightSectionProps) {
  const { addToCart, updateQuantity, isCartLoading, getCartItemByProduct } =
    useStore();

  return (
    <section className="w-full bg-[#FBF7EF] py-[clamp(48px,6vw,76px)] px-4 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center max-w-[680px] mx-auto mb-10">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65] mb-2">
            THE PRODUCT IN FOCUS
          </p>
          <h2 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26] leading-[1.15]">
            Explore our Ghee collection
          </h2>
          <p className="text-[15px] text-[#5C6B65] mt-2">
            Explore our range of A2 cow ghee, crafted from Gir cow milk for
            everyday goodness
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 items-start">
          {/* Left Hero Jar Photo */}
          <div className="rounded-[18px] overflow-hidden border border-[#E7E1D5] bg-white shadow-sm">
            <Image
              src={SITE_BRAND.assets.spotlightImage}
              alt="Namo Narayana Pure A2 Gir Cow Bilona Ghee glass jars arranged with traditional brass serving bowls"
              width={900}
              height={900}
              sizes="(max-width: 1024px) 100vw, 52vw"
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Right Spotlight Selector Card */}
          <div className="rounded-[18px] bg-white border border-[#E7E1D5] p-5 sm:p-7 shadow-sm space-y-5">
            <div>
              <span className="inline-block rounded-full bg-[#E4F2E4] text-[#00584B] text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 mb-2.5">
                BEST SELLER
              </span>
              <h3 className="font-heading text-[26px] md:text-[30px] font-semibold text-[#1C2B26]">
                Pure A2 Gir Cow Bilona Ghee
              </h3>
              <p className="text-[14px] text-[#5C6B65] mt-1">
                Cultured from whole A2 milk of indigenous Gir cows and
                hand-churned slowly for Vitamins A, D, E, and K.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
                {SPOTLIGHT_HIGHLIGHTS.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-[13px] font-medium text-[#1C2B26]"
                  >
                    <span className="w-4 h-4 rounded-full bg-[#00584B] text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4 Inline SKU Quick-Add Rows */}
            <div className="space-y-2.5 pt-2 border-t border-[#EFECE6]">
              {products.slice(0, 4).map((p) => {
                const cartItem = getCartItemByProduct(p.id);
                const qty = cartItem?.quantity ?? 0;

                return (
                  <div
                    key={p.id}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-[12px] border border-[#EAE5DC] hover:border-[#00584B] bg-[#FAF8F4]/70 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Link
                        href={`/products/${p.slug}`}
                        className="w-12 h-12 rounded-[8px] bg-white border border-[#EFECE6] shrink-0 p-1"
                      >
                        <Image
                          src={p.images[0]}
                          alt={`${p.name} pack thumbnail`}
                          width={70}
                          height={70}
                          sizes="48px"
                          className="w-full h-full object-contain"
                        />
                      </Link>
                      <div className="min-w-0">
                        <Link
                          href={`/products/${p.slug}`}
                          className="block text-[13px] sm:text-[14px] font-semibold text-[#1C2B26] hover:text-[#00584B] truncate"
                        >
                          {p.name}
                        </Link>
                        <div className="flex items-center gap-1.5 text-[11px] text-[#5C6B65]">
                          <span className="text-[#F5A623]">★★★★★</span>
                          <span className="font-bold text-[#1C2B26]">
                            {p.rating}
                          </span>
                          <span>({p.reviewCount})</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5 text-[12px]">
                          <span className="font-bold text-[#1C2B26]">
                            {formatINR(p.price)}
                          </span>
                          <s className="text-[#888]">
                            {formatINR(p.compareAtPrice)}
                          </s>
                          <span className="text-[10px] font-bold text-[#00584B]">
                            {p.discountPercent}% OFF
                          </span>
                        </div>
                      </div>
                    </div>

                    {qty > 0 && cartItem ? (
                      <div className="shrink-0 h-[34px] rounded-[8px] border border-[#082617] bg-white flex items-center px-1.5 gap-2">
                        <button
                          type="button"
                          disabled={isCartLoading}
                          onClick={() => void updateQuantity(cartItem.id, qty - 1)}
                          aria-label={`Decrease quantity for ${p.name}`}
                          className="p-1 text-[#082617] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-[13px] font-bold text-[#082617]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          disabled={isCartLoading}
                          onClick={() => void updateQuantity(cartItem.id, qty + 1)}
                          aria-label={`Increase quantity for ${p.name}`}
                          className="p-1 text-[#082617] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isCartLoading}
                        onClick={() =>
                          void addToCart(p.id, p.defaultVariantId, 1, false)
                        }
                        aria-label={`Add ${p.name} to cart`}
                        className="shrink-0 h-[34px] px-3.5 rounded-[8px] bg-[#00584B] hover:bg-[#003F36] text-white text-[12px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Add</span>
                      </button>
                    )}
                  </div>
                );
              })}
            </div>

            <Link
              href="/collections/all-products"
              className="w-full h-[46px] rounded-[10px] bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold flex items-center justify-center gap-2 transition-colors"
            >
              <span>See All Products</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
