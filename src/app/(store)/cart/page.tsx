"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR } from "@/lib/format";

export default function CartPage() {
  const router = useRouter();
  const { cart, isCartLoading, updateQuantity, removeItem } = useStore();

  return (
    <div className="w-full bg-white py-12 px-4 lg:px-8 min-h-[65vh]">
      <div className="max-w-[1100px] mx-auto">
        {cart.items.length === 0 ? (
          <div className="py-16 text-center space-y-5 max-w-[460px] mx-auto">
            <div className="w-16 h-16 rounded-full bg-[#F5F1E8] text-[#00584B] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h1 className="font-heading text-[32px] md:text-[38px] font-semibold text-[#1C2B26]">
              Your cart is empty
            </h1>
            <div>
              <Link
                href="/collections/all-products"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold transition-colors"
              >
                Continue shopping
              </Link>
            </div>
            <p className="text-[14px] text-[#5C6B65]">
              Have an account?{" "}
              <Link
                href="/account"
                className="text-[#00584B] font-semibold underline"
              >
                Log in
              </Link>{" "}
              to view your saved orders.
            </p>
          </div>
        ) : (
          <div>
            <div className="flex items-baseline justify-between gap-4 pb-6 border-b border-[#E8E4DB]">
              <h1 className="font-heading text-[30px] md:text-[38px] font-semibold text-[#1C2B26]">
                Your cart
              </h1>
              <Link
                href="/collections/all"
                className="text-[14px] font-semibold text-[#00584B] underline underline-offset-4 hover:text-[#082617]"
              >
                Continue shopping
              </Link>
            </div>

            {/* 3-Column Table Header */}
            <div className="hidden md:grid grid-cols-[1.5fr_0.8fr_0.6fr] gap-4 py-3 border-b border-[#EFECE6] text-[11px] font-bold uppercase tracking-[0.12em] text-[#5C6B65]">
              <span>PRODUCT</span>
              <span>QUANTITY</span>
              <span className="text-right">TOTAL</span>
            </div>

            {/* Cart Items */}
            <div className="divide-y divide-[#EFECE6]">
              {cart.items.map((item) => (
                <div
                  key={item.id}
                  className="py-6 grid grid-cols-1 md:grid-cols-[1.5fr_0.8fr_0.6fr] gap-4 items-center"
                >
                  <div className="flex items-center gap-4">
                    <Link
                      href={`/products/${item.slug}`}
                      className="w-24 h-24 rounded-[10px] border border-[#E7E1D5] bg-[#FAF8F4] shrink-0 p-1.5"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={120}
                        height={120}
                        className="w-full h-full object-contain"
                      />
                    </Link>
                    <div className="space-y-1">
                      <Link
                        href={`/products/${item.slug}`}
                        className="text-[15px] font-semibold text-[#1C2B26] hover:text-[#00584B]"
                      >
                        {item.name}
                      </Link>
                      <p className="text-[14px] font-semibold text-[#1C2B26]">
                        {formatINR(item.unitPrice)}
                      </p>
                      <p className="text-[12px] text-[#5C6B65]">
                        Size: {item.sizeLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center border border-[#D8D3C8] rounded-full h-[38px]">
                      <button
                        type="button"
                        disabled={isCartLoading || item.quantity <= 1}
                        onClick={() =>
                          void updateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label={`Decrease quantity for ${item.name}`}
                        className="px-3 h-full text-[#1C2B26] disabled:opacity-40 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-[14px] font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        disabled={isCartLoading}
                        onClick={() =>
                          void updateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label={`Increase quantity for ${item.name}`}
                        className="px-3 h-full text-[#1C2B26] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      disabled={isCartLoading}
                      onClick={() => void removeItem(item.id)}
                      aria-label={`Remove ${item.name}`}
                      className="p-2 text-[#7A827E] hover:text-[#651E2B] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="md:text-right text-[16px] font-bold text-[#1C2B26]">
                    {formatINR(item.lineTotal)}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Summary Block */}
            <div className="pt-8 border-t border-[#E8E4DB] flex flex-col items-end text-right space-y-3">
              <div className="space-y-1">
                <div className="flex items-baseline justify-end gap-4">
                  <h2 className="text-[16px] font-semibold text-[#5C6B65]">
                    Estimated total
                  </h2>
                  <span className="text-[22px] font-extrabold text-[#1C2B26]">
                    {formatINR(cart.totalAmount)} INR
                  </span>
                </div>
                {cart.couponCode && (
                  <p className="text-[13px] text-[#00584B] font-semibold">
                    Coupon {cart.couponCode} saved {formatINR(cart.couponDiscount)}
                  </p>
                )}
                <p className="text-[13px] text-[#5C6B65]">
                  Taxes included. Discounts and{" "}
                  <Link
                    href="/policies/shipping-policy"
                    className="underline hover:text-[#00584B]"
                  >
                    shipping
                  </Link>{" "}
                  calculated at checkout.
                </p>
              </div>

              <button
                type="button"
                onClick={() => router.push("/checkout")}
                className="w-full sm:w-[320px] h-[54px] rounded-[41px] bg-[#651E2B] hover:bg-[#531722] text-white text-[17px] font-bold tracking-wide transition-colors cursor-pointer"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
