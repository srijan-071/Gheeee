"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Star,
  Tag,
  Trash2,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { ProductDTO } from "@/lib/catalog-queries";
import { SITE_BRAND } from "@/data/site-content";
import { formatINR } from "@/lib/format";
import { IS_STATIC_EXPORT, staticCheckPincode } from "@/lib/static-client";

interface CartDrawerProps {
  upsellProducts: ProductDTO[];
}

export function CartDrawer({ upsellProducts }: CartDrawerProps) {
  const router = useRouter();
  const {
    cart,
    isCartOpen,
    isCartLoading,
    closeCart,
    addToCart,
    updateQuantity,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponOpen, setCouponOpen] = useState(false);
  const [couponInput, setCouponInput] = useState("");
  const [couponStatus, setCouponStatus] = useState<{
    ok?: boolean;
    text: string;
  } | null>(null);
  const [pincode, setPincode] = useState("");
  const [pincodeStatus, setPincodeStatus] = useState<{
    ok: boolean;
    text: string;
  } | null>(null);
  const [summaryOpen, setSummaryOpen] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  if (!isCartOpen) return null;

  const handleCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = await applyCoupon(couponInput.trim());
    setCouponStatus({ ok: res.ok, text: res.message });
    if (res.ok) setCouponInput("");
  };

  const handlePincodeCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (IS_STATIC_EXPORT) {
      const pinRes = staticCheckPincode(pincode);
      setPincodeStatus({ ok: pinRes.ok, text: pinRes.message });
      return;
    }
    const res = await fetch(
      `/api/pincode?code=${encodeURIComponent(pincode.trim())}`
    );
    const data = await res.json();
    if (!res.ok) {
      setPincodeStatus({
        ok: false,
        text: data.error ?? "Invalid 6-digit PIN code.",
      });
    } else {
      setPincodeStatus({ ok: true, text: data.message });
    }
  };

  const inCartProductIds = new Set(cart.items.map((i) => i.productId));
  const recos = upsellProducts
    .filter((p) => !inCartProductIds.has(p.id))
    .slice(0, 3);
  const rankLabels = ["1st", "2nd", "3rd"];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Your cart"
    >
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={closeCart}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 w-full max-w-[480px] h-full bg-white shadow-[-12px_0_40px_rgba(12,22,19,0.14)] flex flex-col">
        {/* Top Bar */}
        <div className="h-[60px] px-4 flex items-center justify-between border-b border-[#EFECE6] shrink-0">
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close"
            className="w-9 h-9 rounded-full hover:bg-black/5 flex items-center justify-center text-[#1C2B26] cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <h2 className="text-[18px] font-semibold text-[#1C2B26]">
            Your Cart
          </h2>
          <span className="w-9" aria-hidden="true" />
        </div>

        {/* Sub Strip */}
        <div className="bg-[#00584B] text-white py-2 px-4 text-center text-[12px] font-semibold tracking-wide shrink-0">
          <span>Trusted by 27,000+ Households · Free COD Pan India</span>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
          {cart.items.length === 0 ? (
            <div className="py-12 text-center space-y-4">
              <div className="w-16 h-16 rounded-full bg-[#F5F1E8] text-[#00584B] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <p className="text-[18px] font-semibold text-[#1C2B26]">
                  Your cart is empty
                </p>
                <p className="text-[14px] text-[#5C6B65] mt-1">
                  Discover our hand-churned Pure A2 Gir Cow Bilona Ghee.
                </p>
              </div>
              <Link
                href="/collections/all-products"
                onClick={closeCart}
                className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#082617] text-white text-[14px] font-semibold hover:bg-[#00584B] transition-colors"
              >
                Continue shopping
              </Link>
            </div>
          ) : (
            <>
              {/* Cart Header Count */}
              <div className="flex items-center justify-between text-[13px]">
                <span className="inline-flex items-center gap-2 font-semibold text-[#1C2B26]">
                  <ShoppingBag className="w-4 h-4 text-[#00584B]" />
                  <span>Cart details</span>
                </span>
                <span className="font-semibold text-[#5C6B65]">
                  Total items: {cart.totalQuantity}
                </span>
              </div>

              {/* Items List */}
              <ul className="space-y-3" role="list">
                {cart.items.map((item) => (
                  <li
                    key={item.id}
                    className="rounded-[12px] border border-[#E7E1D5] bg-white p-3 flex gap-3"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      onClick={closeCart}
                      className="shrink-0 w-[86px] h-[86px] rounded-[8px] border border-[#EFECE6] bg-[#FAF8F4] overflow-hidden"
                    >
                      <Image
                        src={item.image}
                        alt={`${item.name} (${item.sizeLabel})`}
                        width={110}
                        height={110}
                        sizes="86px"
                        className="w-full h-full object-contain p-1"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeCart}
                          className="text-[14px] font-semibold text-[#1C2B26] hover:text-[#00584B] leading-snug line-clamp-2"
                        >
                          {item.name}
                        </Link>
                        <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full bg-[#EFF4F1] text-[#00584B] text-[11px] font-semibold">
                          {item.sizeLabel}
                        </span>
                        <div className="mt-1.5 flex items-center flex-wrap gap-1.5">
                          <span className="text-[14px] font-bold text-[#1C2B26]">
                            {formatINR(item.unitPrice)}
                          </span>
                          <s className="text-[12px] text-[#7A827E]">
                            {formatINR(item.compareAtPrice)}
                          </s>
                          <span className="text-[11px] font-bold text-[#0F4D3A]">
                            {item.discountPercent}% OFF
                          </span>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#D8D3C8] rounded-full h-[30px]">
                          <button
                            type="button"
                            disabled={isCartLoading || item.quantity <= 1}
                            onClick={() =>
                              void updateQuantity(item.id, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="px-2.5 h-full text-[#1C2B26] disabled:opacity-40 cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center text-[13px] font-bold text-[#1C2B26]">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            disabled={isCartLoading}
                            onClick={() =>
                              void updateQuantity(item.id, item.quantity + 1)
                            }
                            aria-label={`Increase quantity for ${item.name}`}
                            className="px-2.5 h-full text-[#1C2B26] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          disabled={isCartLoading}
                          onClick={() => void removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="p-1.5 text-[#7A827E] hover:text-[#651E2B] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Add more items CTA */}
              <Link
                href="/collections/ghee"
                onClick={closeCart}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#00584B] text-[13px] font-semibold text-[#00584B] hover:bg-[#F2F7F4] transition-colors"
              >
                <span>Add more items</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </>
          )}

          {/* Highly Selling Products Horizontal Cards matching Screenshot 195 */}
          {recos.length > 0 && (
            <div className="pt-1">
              <h3 className="text-[14px] font-bold text-[#1C2B26] mb-2.5">
                Highly Selling Products
              </h3>
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {recos.map((reco, idx) => (
                  <div
                    key={reco.id}
                    className="relative min-w-[270px] rounded-[12px] border border-[#E7E1D5] bg-white p-2.5 pt-5 flex items-center justify-between gap-2.5 shrink-0"
                  >
                    <span className="absolute top-0 left-0 inline-flex items-center gap-1 rounded-tl-[11px] rounded-br-[10px] bg-[#082617] text-white text-[10px] font-bold px-2.5 py-0.5">
                      <Star className="w-2.5 h-2.5 text-[#F5B301] fill-current" />
                      <span>{rankLabels[idx] ?? `#${idx + 1}`}</span>
                    </span>

                    <Link
                      href={`/products/${reco.slug}`}
                      onClick={closeCart}
                      className="w-14 h-14 rounded-[8px] bg-[#FAF8F4] border border-[#EFECE6] shrink-0 p-1"
                    >
                      <Image
                        src={reco.images[0]}
                        alt={`${reco.name} thumbnail`}
                        width={96}
                        height={96}
                        sizes="56px"
                        className="w-full h-full object-contain"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <Link
                        href={`/products/${reco.slug}`}
                        onClick={closeCart}
                        className="block text-[12px] font-semibold text-[#1C2B26] leading-tight truncate"
                      >
                        {reco.name}
                      </Link>
                      <p className="text-[12px] font-bold text-[#00584B] mt-1">
                        {formatINR(reco.price)}
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={isCartLoading}
                      onClick={() =>
                        void addToCart(reco.id, reco.defaultVariantId, 1, false)
                      }
                      className="h-[29px] px-4 rounded-full bg-[#235A49] hover:bg-[#1C4A3B] text-white text-[11px] font-bold shrink-0 cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PIN Code Delivery Time Checker matching Screenshot 195 */}
          <div className="rounded-[10px] border border-[#E7E1D5] p-3">
            <p className="text-[12px] font-semibold text-[#1C2B26] mb-2">
              Check delivery time
            </p>
            <form onSubmit={handlePincodeCheck} className="flex gap-2">
              <input
                id="nn-drawer-pincode"
                name="pincode"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit PIN code"
                aria-label="Delivery PIN code"
                value={pincode}
                onChange={(e) => setPincode(e.target.value)}
                className="flex-1 h-[42px] px-3 rounded-[10px] border border-[#D8D3C8] text-[13px] focus:outline-none focus:border-[#00584B]"
              />
              <button
                type="submit"
                className="h-[42px] px-5 rounded-[10px] border-[1.5px] border-[#00584B] bg-white hover:bg-[#00584B] text-[#00584B] hover:text-white text-[12px] font-bold transition-colors cursor-pointer"
              >
                Check
              </button>
            </form>
            {pincodeStatus && (
              <p
                className={`mt-1.5 text-[12px] font-medium ${
                  pincodeStatus.ok ? "text-[#0F4D3A]" : "text-[#651E2B]"
                }`}
              >
                {pincodeStatus.text}
              </p>
            )}
          </div>

          {/* Collapsible Coupon Trigger (Clean initial height matching Screenshot 195) */}
          {cart.items.length > 0 && (
            <div className="rounded-[10px] border border-[#E7E1D5] bg-[#FAF8F4] px-3 py-2.5">
              {!couponOpen && !cart.couponCode ? (
                <button
                  type="button"
                  onClick={() => setCouponOpen(true)}
                  className="w-full flex items-center justify-between text-[12px] font-semibold text-[#00584B] cursor-pointer"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Have a coupon code?</span>
                  </span>
                  <span>Apply →</span>
                </button>
              ) : (
                <form onSubmit={handleCouponSubmit} className="space-y-2">
                  <div className="flex items-center justify-between text-[12px] font-semibold text-[#1C2B26]">
                    <span className="inline-flex items-center gap-1.5">
                      <Tag className="w-3.5 h-3.5 text-[#00584B]" />
                      Have a coupon code?
                    </span>
                    {!cart.couponCode && (
                      <button
                        type="button"
                        onClick={() => setCouponOpen(false)}
                        className="text-[11px] text-[#5C6B65] hover:text-[#1C2B26] cursor-pointer"
                      >
                        Hide
                      </button>
                    )}
                  </div>
                  {cart.couponCode ? (
                    <div className="flex items-center justify-between bg-[#E4F2E4] text-[#0F4D3A] px-3 py-2 rounded-[8px] text-[12px] font-semibold">
                      <span>
                        Applied: <strong>{cart.couponCode}</strong> (-
                        {formatINR(cart.couponDiscount)})
                      </span>
                      <button
                        type="button"
                        onClick={() => void removeCoupon()}
                        className="underline ml-2 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        id="nn-drawer-coupon"
                        name="discount"
                        type="text"
                        placeholder="Enter coupon code"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                        className="flex-1 h-[36px] px-3 rounded-[8px] border border-[#D8D3C8] bg-white text-[13px] focus:outline-none focus:border-[#00584B]"
                      />
                      <button
                        type="submit"
                        disabled={isCartLoading}
                        className="px-4 h-[36px] rounded-[8px] bg-[#235A49] hover:bg-[#1C4A3B] text-white text-[12px] font-bold cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {couponStatus && !cart.couponCode && (
                    <p
                      className={`text-[12px] ${
                        couponStatus.ok ? "text-[#0F4D3A]" : "text-[#651E2B]"
                      }`}
                    >
                      {couponStatus.text}
                    </p>
                  )}
                </form>
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-[#E8E4DB] bg-white px-4 pt-3 pb-3.5 space-y-2.5 shrink-0">
            {summaryOpen && (
              <div className="rounded-[10px] bg-[#FAF8F4] border border-[#E7E1D5] p-3 space-y-1.5 text-[13px]">
                <p className="font-bold text-[#1C2B26] pb-1 border-b border-[#E7E1D5]">
                  Price Summary
                </p>
                <div className="flex justify-between text-[#2B211D]">
                  <span>Order Total</span>
                  <span>{formatINR(cart.subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#2B211D]">
                  <span>Items Discount</span>
                  <span>
                    {cart.couponDiscount > 0
                      ? `-${formatINR(cart.couponDiscount)}`
                      : "Rs. 0.00"}
                  </span>
                </div>
                <div className="flex justify-between text-[#2B211D]">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#00584B]">FREE</span>
                </div>
                <div className="flex justify-between font-bold text-[#1C2B26] pt-1.5 border-t border-[#E7E1D5]">
                  <span>To Pay</span>
                  <span>{formatINR(cart.totalAmount)}</span>
                </div>
              </div>
            )}

            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                aria-expanded={summaryOpen}
                onClick={() => setSummaryOpen((prev) => !prev)}
                className="text-left cursor-pointer group"
              >
                <div className="flex items-center gap-1 text-[17px] font-extrabold text-[#1C2B26]">
                  <span>{formatINR(cart.totalAmount)}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      summaryOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
                <p className="text-[11px] font-medium text-[#5C6B65] group-hover:text-[#00584B]">
                  Price Summary
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  closeCart();
                  router.push("/checkout");
                }}
                className="flex-1 max-w-[235px] h-[54px] rounded-[41px] bg-[#651E2B] hover:bg-[#531722] text-white font-bold text-[18px] tracking-[0.06em] flex items-center justify-center transition-colors cursor-pointer"
              >
                Checkout
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-0.5 text-[11px] text-[#5C6B65]">
              <span>Secure Payments:</span>
              <Image
                src={SITE_BRAND.assets.paymentStrip}
                alt="Accepted payment methods"
                width={200}
                height={20}
                className="h-[18px] w-auto object-contain"
              />
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
