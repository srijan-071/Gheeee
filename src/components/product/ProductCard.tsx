"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Crown, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import type { ProductDTO } from "@/lib/catalog-queries";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

interface ProductCardProps {
  product: ProductDTO;
  rankLabel?: string;
  showPopularity?: boolean;
  onAddOpenDrawer?: boolean;
}

export function ProductCard({
  product,
  rankLabel,
  showPopularity = true,
  onAddOpenDrawer = false,
}: ProductCardProps) {
  const {
    addToCart,
    updateQuantity,
    isCartLoading,
    wishlistSlugs,
    toggleWishlist,
    getCartItemByProduct,
  } = useStore();

  const cartItem = getCartItemByProduct(product.id);
  const inCartQty = cartItem?.quantity ?? 0;
  const isWishlisted = wishlistSlugs.includes(product.slug);
  const isRankOne = rankLabel === "#1";

  const popularityWidth =
    product.bestSellerRank === 1
      ? "100%"
      : product.bestSellerRank === 2
      ? "92%"
      : product.bestSellerRank === 3
      ? "84%"
      : "76%";

  return (
    <article
      className={`group flex flex-col justify-between rounded-[12px] bg-white overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_28px_rgba(28,43,38,0.10)] ${
        inCartQty > 0
          ? "border-2 border-[#082617]"
          : "border border-[#E7E1D5]"
      }`}
    >
      <div>
        {/* Media Area */}
        <div className="relative aspect-square w-full bg-[#FAF8F4] overflow-hidden">
          {rankLabel && (
            <span
              className={`absolute top-2.5 left-2.5 z-10 inline-flex items-center gap-1 rounded-full text-[11px] font-extrabold px-2.5 py-0.5 shadow-sm ${
                isRankOne
                  ? "bg-[#E9B949] text-[#1C2B26]"
                  : "bg-[#EAE5DB] text-[#5C564D]"
              }`}
            >
              {isRankOne && <Crown className="w-3 h-3 fill-current" />}
              <span>{rankLabel}</span>
            </span>
          )}

          {product.packBadge && !rankLabel && (
            <span className="absolute top-2.5 left-2.5 z-10 inline-flex items-center justify-center rounded-full bg-[#E9A13B] text-[#1C2B26] text-[10px] font-extrabold px-2.5 py-0.5 uppercase tracking-wide">
              {product.packBadge}
            </span>
          )}

          <button
            type="button"
            aria-label={
              isWishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            aria-pressed={isWishlisted}
            onClick={() => toggleWishlist(product.slug)}
            className={`absolute top-2.5 right-2.5 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-sm cursor-pointer ${
              isWishlisted
                ? "bg-[#FCE8EA] text-[#082617]"
                : "bg-white/90 text-[#1C2B26] hover:text-[#D72638]"
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
            />
          </button>

          <Link
            href={`/products/${product.slug}`}
            className="block w-full h-full p-2 sm:p-3"
          >
            <Image
              src={product.images[0]}
              alt={`Namo Narayana ${product.name} — Pure A2 Bilona Ghee pack`}
              width={500}
              height={500}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-300"
            />
          </Link>
        </div>

        {/* Info */}
        <div className="p-3 sm:p-4 pb-1 space-y-2">
          <Link
            href={`/products/${product.slug}`}
            className="block text-[14px] sm:text-[15px] font-semibold text-[#242424] hover:text-[#00584B] leading-snug line-clamp-2 min-h-[40px]"
          >
            {product.name}
          </Link>

          {/* Rating matching Screenshot 618 */}
          <div className="flex items-center gap-1.5 text-[12px]">
            <span className="text-[#0B7A43] tracking-tight" aria-hidden="true">
              ★★★★★
            </span>
            <span className="sr-only">
              Rated {product.rating} out of 5 stars based on{" "}
              {product.reviewCount} reviews
            </span>
            <span className="text-[#5C6B65] font-medium">
              ({product.reviewCount})
            </span>
          </div>

          {/* Popularity Bar */}
          {showPopularity && (
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-[#5C6B65]">
                Popularity
              </div>
              <div
                role="progressbar"
                aria-label={`${product.name} popularity`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Number.parseInt(popularityWidth, 10)}
                className="h-[4px] w-full rounded-full bg-[#EFECE6] overflow-hidden"
              >
                <div
                  className="h-full rounded-full bg-[#082617]"
                  style={{ width: popularityWidth }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Price + ADD CTA Row matching Screenshot 618 */}
      <div className="p-3 sm:p-4 pt-2 space-y-2">
        <div className="flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[15px] sm:text-[16px] font-extrabold text-[#1C2B26] leading-tight">
              {formatINR(product.price)}
            </p>
            <div className="flex flex-wrap items-baseline gap-1.5 mt-0.5">
              <s className="text-[11px] text-[#7A827E]">
                {formatINR(product.compareAtPrice)}
              </s>
              <span className="text-[11px] font-extrabold text-[#082617]">
                {product.discountPercent}% OFF
              </span>
            </div>
          </div>

          {inCartQty > 0 && cartItem ? (
            <div className="h-[38px] rounded-[10px] border-[1.5px] border-[#082617] bg-white inline-flex items-center px-1 shrink-0">
              <button
                type="button"
                disabled={isCartLoading}
                onClick={() => void updateQuantity(cartItem.id, inCartQty - 1)}
                aria-label="Decrease"
                className="w-7 h-full flex items-center justify-center text-[#082617] hover:bg-[#F5F1E8] rounded cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="px-2 text-[13px] font-extrabold text-[#082617]">
                {inCartQty}
              </span>
              <button
                type="button"
                disabled={isCartLoading}
                onClick={() => void updateQuantity(cartItem.id, inCartQty + 1)}
                aria-label="Increase"
                className="w-7 h-full flex items-center justify-center text-[#082617] hover:bg-[#F5F1E8] rounded cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              disabled={isCartLoading}
              onClick={() =>
                void addToCart(
                  product.id,
                  product.defaultVariantId,
                  1,
                  onAddOpenDrawer
                )
              }
              aria-label={`Add ${product.name} to cart`}
              className="h-[38px] px-4 rounded-[10px] bg-[#082617] hover:bg-[#00584B] text-white text-[12px] font-extrabold tracking-[0.04em] inline-flex items-center justify-center gap-1.5 shrink-0 transition-colors cursor-pointer"
            >
              <span>ADD</span>
              <ShoppingBag className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
