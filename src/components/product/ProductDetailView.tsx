"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Check, Minus, Play, Plus } from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import type { ProductDTO } from "@/lib/catalog-queries";
import { useStore } from "@/context/StoreContext";
import { PDP_FAQS, SITE_BRAND } from "@/data/site-content";
import { formatINR, formatShortDate } from "@/lib/format";
import { getProductGalleryAlt } from "@/lib/seo";
import {
  IS_STATIC_EXPORT,
  staticGetExtraReviews,
  staticSubmitReview,
} from "@/lib/static-client";
import { ProductCard } from "@/components/product/ProductCard";
import { FaqAccordion } from "@/components/common/FaqAccordion";

export interface ProductReviewItem {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  body: string;
  verifiedBuyer: boolean;
  createdAt: string;
}

interface ProductDetailViewProps {
  product: ProductDTO;
  allPacks: ProductDTO[];
  initialReviews: ProductReviewItem[];
}

const reviewFormSchema = z.object({
  authorName: z.string().trim().min(2, "Please enter your name"),
  authorEmail: z.string().trim().email("Please enter a valid email"),
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().min(2, "Please enter a review title"),
  body: z.string().trim().min(5, "Please share your experience"),
});

type ReviewFormValues = z.infer<typeof reviewFormSchema>;

export function ProductDetailView({
  product,
  allPacks,
  initialReviews,
}: ProductDetailViewProps) {
  const router = useRouter();
  const { addToCart, isCartLoading } = useStore();

  const mediaItems = [
    ...product.images.map((url, idx) => ({
      id: `img-${idx}`,
      type: "image" as const,
      src: url,
      thumb: url,
    })),
    ...(product.videoUrl && product.videoThumbUrl
      ? [
          {
            id: "video-main",
            type: "video" as const,
            src: product.videoUrl,
            thumb: product.videoThumbUrl,
          },
        ]
      : []),
  ];

  const [activeMediaIndex, setActiveMediaIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [showStickyBar, setShowStickyBar] = useState(false);

  const [reviews, setReviews] = useState<ProductReviewItem[]>(initialReviews);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewNotice, setReviewNotice] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema),
    defaultValues: {
      rating: 5,
      authorName: "",
      authorEmail: "",
      title: "",
      body: "",
    },
  });

  const selectedRating = useWatch({ control, name: "rating" });

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 560);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    if (IS_STATIC_EXPORT) {
      void Promise.resolve().then(() => {
        const saved = staticGetExtraReviews(product.id);
        if (saved.length > 0) {
          setReviews([...saved, ...initialReviews]);
        }
      });
    }
    return () => window.removeEventListener("scroll", onScroll);
  }, [product.id, initialReviews]);

  const activeMedia = mediaItems[activeMediaIndex] ?? mediaItems[0];

  const handleAdd = async () => {
    await addToCart(product.id, product.defaultVariantId, quantity, true);
  };

  const handleBuyNow = async () => {
    await addToCart(product.id, product.defaultVariantId, quantity, false);
    router.push("/checkout");
  };

  const onSubmitReview = async (values: ReviewFormValues) => {
    setReviewNotice(null);
    if (IS_STATIC_EXPORT) {
      const created = staticSubmitReview({ ...values, productId: product.id });
      setReviews((prev) => [created, ...prev]);
      setReviewNotice("Thank you! Your review has been published.");
      setShowReviewForm(false);
      reset();
      return;
    }
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...values, productId: product.id }),
    });
    const data = await res.json();
    if (!res.ok) {
      setReviewNotice(data.error ?? "Failed to submit review.");
      return;
    }
    setReviews((prev) => [data.review as ProductReviewItem, ...prev]);
    setReviewNotice("Thank you! Your review has been published.");
    setShowReviewForm(false);
    reset();
  };

  // Sort pack grid matching reference size ascending: 500 ml, 1L, 2.5L, 5L
  const orderedPacks = [...allPacks].sort(
    (a, b) => a.bestSellerRank - b.bestSellerRank
  );

  return (
    <div className="w-full bg-white cp-scope pb-12">
      {/* Breadcrumb */}
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-5">
        <nav
          aria-label="Breadcrumb"
          className="text-[12px] text-[#7A827E] flex flex-wrap items-center gap-1.5"
        >
          <Link href="/" className="hover:text-[#0F4D3A]">
            Home
          </Link>
          <span>/</span>
          <Link href="/collections/ghee" className="hover:text-[#0F4D3A]">
            Ghee
          </Link>
          <span>/</span>
          <span className="text-[#1F2B25] font-medium">{product.name}</span>
        </nav>
      </div>

      {/* Main 2-Column PDP Buybox */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-5 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-8 lg:gap-12 items-start">
          {/* Left Sticky Gallery */}
          <div className="lg:sticky lg:top-[88px] space-y-3.5">
            <div className="relative aspect-square w-full rounded-[14px] border border-[#E3E3E3] bg-[#FAF8F4] overflow-hidden flex items-center justify-center p-4">
              {activeMedia?.type === "video" ? (
                <video
                  src={activeMedia.src}
                  controls
                  autoPlay
                  muted
                  playsInline
                  className="w-full h-full object-contain rounded-[10px]"
                />
              ) : (
                <Image
                  src={activeMedia?.src ?? product.images[0]}
                  alt={getProductGalleryAlt(
                    product.name,
                    product.sizeLabel,
                    activeMediaIndex
                  )}
                  width={800}
                  height={800}
                  sizes="(max-width: 1024px) 100vw, 52vw"
                  priority
                  className="w-full h-full object-contain"
                />
              )}
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {mediaItems.map((media, idx) => {
                const isActive = idx === activeMediaIndex;
                return (
                  <button
                    key={media.id}
                    type="button"
                    onClick={() => setActiveMediaIndex(idx)}
                    aria-label={
                      media.type === "video"
                        ? `Play ${product.name} preparation video`
                        : `View ${getProductGalleryAlt(
                            product.name,
                            product.sizeLabel,
                            idx
                          )}`
                    }
                    className={`relative aspect-square rounded-[8px] overflow-hidden border bg-[#FAF8F4] p-1 cursor-pointer transition-all ${
                      isActive
                        ? "border-2 border-[#0F4D3A] shadow-sm"
                        : "border-[#E3E3E3] hover:border-[#0F4D3A]/60"
                    }`}
                  >
                    <Image
                      src={media.thumb}
                      alt=""
                      width={120}
                      height={120}
                      className="w-full h-full object-cover rounded-[4px]"
                    />
                    {media.type === "video" && (
                      <span className="absolute inset-0 bg-black/35 flex items-center justify-center text-white">
                        <Play className="w-5 h-5 fill-current" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Product Info & Buybox */}
          <div className="space-y-5">
            <div>
              <h1 className="text-[26px] md:text-[37px] font-semibold text-[#1F2B25] leading-[1.15] tracking-[0.66px]">
                {product.name}
              </h1>

              {/* Judge.me Summary Inline Link */}
              <a
                href="#reviews"
                className="mt-2.5 inline-flex items-center gap-2 text-[14px] hover:underline"
              >
                <span className="text-[#108474] text-[16px] leading-none">
                  ★★★★★
                </span>
                <span className="font-semibold text-[#1F2B25]">
                  {product.rating}
                </span>
                <span className="text-[#7A827E]">
                  ({product.reviewCount} reviews)
                </span>
              </a>
            </div>

            {/* Pricing Block */}
            <div className="space-y-1 pb-4 border-b border-[#E3E3E3]">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="text-[26px] md:text-[30px] font-bold text-[#1F2B25]">
                  {formatINR(product.price)}
                </span>
                <s className="text-[16px] text-[#7A827E]">
                  {formatINR(product.compareAtPrice)}
                </s>
                <span className="px-2.5 py-0.5 rounded-full bg-[#E4F2E4] text-[#0F4D3A] text-[12px] font-bold">
                  {product.discountPercent}% OFF
                </span>
              </div>
              <p className="text-[13px] text-[#0F4D3A] font-medium">
                Save {formatINR(product.compareAtPrice - product.price)} ·
                Inclusive of all taxes · Free delivery over Rs.499
              </p>
            </div>

            {/* Choose Pack Grid (Cross-Links Between SKUs) */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[14px] font-semibold text-[#1F2B25]">
                  Choose Pack:{" "}
                  <strong className="text-[#0F4D3A]">{product.sizeLabel}</strong>
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {orderedPacks.map((pack) => {
                  const isCurrent = pack.id === product.id;
                  return (
                    <Link
                      key={pack.id}
                      href={`/products/${pack.slug}`}
                      className={`relative rounded-[12px] p-3 border transition-all flex flex-col justify-between ${
                        isCurrent
                          ? "bg-[#E4F2E4] border-2 border-[#0F4D3A] shadow-xs"
                          : "bg-white border-[#E3E3E3] hover:border-[#0F4D3A]"
                      }`}
                    >
                      {pack.packBadge && (
                        <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-0.5 rounded-full bg-[#E9A13C] text-[#1F2B25] text-[9px] font-extrabold tracking-wide uppercase">
                          {pack.packBadge}
                        </span>
                      )}
                      <div>
                        <p className="text-[13px] font-bold text-[#1F2B25]">
                          {pack.sizeLabel}
                        </p>
                        <p className="text-[14px] font-bold text-[#0F4D3A] mt-0.5">
                          {formatINR(pack.price)}
                        </p>
                        <s className="text-[11px] text-[#7A827E]">
                          {formatINR(pack.compareAtPrice)}
                        </s>
                      </div>
                      <p className="text-[10px] font-medium text-[#5C6B65] mt-1.5 leading-tight">
                        {pack.unitPriceLabel}
                      </p>
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Quantity & Action CTAs */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center gap-3">
                <div className="inline-flex items-center border border-[#D3D3D3] rounded-[28px] h-[52px] px-2">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-9 h-full flex items-center justify-center text-[#1F2B25] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-9 text-center text-[15px] font-bold text-[#1F2B25]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    className="w-9 h-full flex items-center justify-center text-[#1F2B25] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  disabled={isCartLoading}
                  onClick={() => void handleAdd()}
                  className="flex-1 h-[52px] rounded-[28px] bg-[#0F4D3A] hover:bg-[#09382a] text-white text-[16px] font-semibold tracking-wide transition-colors cursor-pointer"
                >
                  ADD TO CART
                </button>
              </div>

              <button
                type="button"
                disabled={isCartLoading}
                onClick={() => void handleBuyNow()}
                className="w-full h-[52px] rounded-[28px] bg-[#E9A13C] hover:bg-[#D18C23] text-[#1F2B25] text-[16px] font-bold tracking-wide transition-colors cursor-pointer"
              >
                BUY IT NOW
              </button>
            </div>

            {/* 4 Trust Badge Icons */}
            <div className="grid grid-cols-4 gap-2.5 pt-2">
              {SITE_BRAND.assets.pdpTrustIcons.map((badge) => (
                <div
                  key={badge.label}
                  className="rounded-[10px] border border-[#EFECE6] bg-[#FAF8F4] p-2 text-center space-y-1"
                >
                  <Image
                    src={badge.url}
                    alt={badge.label}
                    width={64}
                    height={64}
                    className="w-11 h-11 mx-auto object-contain"
                  />
                  <p className="text-[10px] font-semibold text-[#1F2B25] leading-tight">
                    {badge.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Product Description & Highlights */}
            <div className="pt-4 border-t border-[#E3E3E3] space-y-3 text-[14px] text-[#2B211D] leading-relaxed">
              <div
                className="prose prose-sm max-w-none [&_ul]:mt-2 [&_ul]:space-y-1.5 [&_li]:flex [&_li]:items-center [&_li]:gap-2"
                dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
                {product.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2 text-[13px] font-medium text-[#1F2B25]"
                  >
                    <Check className="w-4 h-4 text-[#0F4D3A] shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers Shelf */}
      <section className="w-full bg-[#FBF7EF] py-12 px-4 lg:px-8 border-t border-[#E7E1D5]">
        <div className="max-w-[1280px] mx-auto">
          <h2 className="font-heading text-[28px] md:text-[34px] font-semibold text-[#1C2B26] mb-6">
            Best Sellers
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {orderedPacks.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
                rankLabel={`#${p.bestSellerRank}`}
                showPopularity
              />
            ))}
          </div>
        </div>
      </section>

      {/* Product FAQs */}
      <FaqAccordion
        eyebrow="HAVE QUESTIONS?"
        heading="Frequently Asked Questions"
        subtitle="Everything you want to know about Namo Narayana Pure A2 Gir Cow Bilona Ghee."
        items={PDP_FAQS}
      />

      {/* Judge.me Style Customer Reviews (#108474) */}
      <section
        id="reviews"
        className="w-full bg-white py-12 px-4 lg:px-8 border-t border-[#E3E3E3]"
      >
        <div className="max-w-[1100px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#E3E3E3]">
            <div>
              <h2 className="text-[24px] md:text-[28px] font-semibold text-[#1F2B25]">
                Customer Reviews
              </h2>
              <div className="mt-2 flex items-center gap-3">
                <span className="text-[#108474] text-[20px]">★★★★★</span>
                <span className="text-[16px] font-bold text-[#1F2B25]">
                  {product.rating} out of 5
                </span>
                <span className="text-[14px] text-[#7A827E]">
                  Based on {product.reviewCount + reviews.length} reviews
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowReviewForm((prev) => !prev)}
              className="px-6 py-2.5 bg-[#108474] hover:bg-[#0d6e61] text-white text-[14px] font-semibold transition-colors cursor-pointer shrink-0"
            >
              {showReviewForm ? "Cancel review" : "Write a review"}
            </button>
          </div>

          {reviewNotice && (
            <div className="mt-4 rounded-[8px] bg-[#108474]/10 text-[#0d6e61] px-4 py-3 text-[14px] font-medium">
              {reviewNotice}
            </div>
          )}

          {showReviewForm && (
            <form
              onSubmit={handleSubmit(onSubmitReview)}
              className="mt-6 rounded-[12px] border border-[#E3E3E3] bg-[#FAF8F4] p-5 sm:p-6 space-y-4"
            >
              <h3 className="text-[18px] font-semibold text-[#1F2B25]">
                Write a Review for {product.name}
              </h3>

              <div>
                <span className="block text-[13px] font-semibold text-[#1F2B25] mb-1">
                  Rating
                </span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setValue("rating", star)}
                      className={`text-[24px] leading-none cursor-pointer ${
                        star <= selectedRating
                          ? "text-[#108474]"
                          : "text-gray-300"
                      }`}
                    >
                      ★
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[13px] font-medium text-[#1F2B25] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    {...register("authorName")}
                    className="w-full h-[40px] px-3 rounded-[8px] border border-[#D5D5D5] bg-white text-[14px]"
                  />
                  {errors.authorName && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {errors.authorName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] font-medium text-[#1F2B25] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    {...register("authorEmail")}
                    className="w-full h-[40px] px-3 rounded-[8px] border border-[#D5D5D5] bg-white text-[14px]"
                  />
                  {errors.authorEmail && (
                    <p className="text-[12px] text-red-600 mt-1">
                      {errors.authorEmail.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1F2B25] mb-1">
                  Review Title
                </label>
                <input
                  type="text"
                  placeholder="Give your review a title"
                  {...register("title")}
                  className="w-full h-[40px] px-3 rounded-[8px] border border-[#D5D5D5] bg-white text-[14px]"
                />
                {errors.title && (
                  <p className="text-[12px] text-red-600 mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-[13px] font-medium text-[#1F2B25] mb-1">
                  Review
                </label>
                <textarea
                  rows={4}
                  placeholder="Write your comments here"
                  {...register("body")}
                  className="w-full p-3 rounded-[8px] border border-[#D5D5D5] bg-white text-[14px]"
                />
                {errors.body && (
                  <p className="text-[12px] text-red-600 mt-1">
                    {errors.body.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 bg-[#108474] text-white font-semibold text-[14px] hover:bg-[#0d6e61] cursor-pointer"
              >
                {isSubmitting ? "Submitting..." : "Submit Review"}
              </button>
            </form>
          )}

          {/* Review Items */}
          <div className="divide-y divide-[#EFECE6] mt-4">
            {reviews.length === 0 ? (
              <p className="py-6 text-[14px] text-[#7A827E]">
                Rated {product.rating}/5 across {product.reviewCount} verified
                customer reviews. Share your experience above!
              </p>
            ) : (
              reviews.map((rev) => (
                <article key={rev.id} className="py-5 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#108474] text-[15px]">
                      {"★".repeat(rev.rating)}
                      {"☆".repeat(5 - rev.rating)}
                    </span>
                    <span className="text-[12px] text-[#7A827E]">
                      {formatShortDate(rev.createdAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] font-semibold text-[#108474]">
                      {rev.authorName}
                    </span>
                    {rev.verifiedBuyer && (
                      <span className="text-[11px] px-2 py-0.5 bg-[#108474]/10 text-[#108474] font-semibold rounded">
                        Verified
                      </span>
                    )}
                  </div>
                  <h4 className="text-[15px] font-bold text-[#1F2B25]">
                    {rev.title}
                  </h4>
                  <p className="text-[14px] text-[#2B211D] leading-relaxed">
                    {rev.body}
                  </p>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Sticky Bottom Quick-Buy Bar */}
      {showStickyBar && (
        <div className="fixed bottom-0 inset-x-0 z-20 bg-white border-t border-[#E3E3E3] shadow-[0_-6px_24px_rgba(0,0,0,0.08)] py-2.5 px-4 lg:px-8">
          <div className="max-w-[1280px] mx-auto flex items-center justify-between gap-3">
            <div className="hidden sm:flex items-center gap-3 min-w-0">
              <Image
                src={product.images[0]}
                alt={`${product.name} sticky bar thumbnail`}
                width={44}
                height={44}
                sizes="44px"
                className="w-11 h-11 rounded object-contain border border-[#EFECE6]"
              />
              <div className="min-w-0">
                <p className="text-[14px] font-semibold text-[#1F2B25] truncate">
                  {product.name}
                </p>
                <p className="text-[13px] font-bold text-[#0F4D3A]">
                  {formatINR(product.price)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <select
                aria-label="Select pack size"
                value={product.slug}
                onChange={(e) => router.push(`/products/${e.target.value}`)}
                className="h-[40px] rounded-full border border-[#D3D3D3] bg-white px-3.5 text-[13px] font-semibold text-[#1F2B25]"
              >
                {orderedPacks.map((p) => (
                  <option key={p.id} value={p.slug}>
                    {p.sizeLabel} — {formatINR(p.price)}
                  </option>
                ))}
              </select>

              <button
                type="button"
                disabled={isCartLoading}
                onClick={() => void handleBuyNow()}
                className="h-[40px] px-6 rounded-full bg-[#F2C811] hover:bg-[#e0b80b] text-[#1F2B25] text-[14px] font-bold transition-colors cursor-pointer shrink-0"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
