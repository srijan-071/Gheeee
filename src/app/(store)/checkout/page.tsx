"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { CheckCircle2, Lock, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { SITE_BRAND } from "@/data/site-content";
import { formatINR } from "@/lib/format";
import {
  IS_STATIC_EXPORT,
  staticGetAccountState,
  staticPlaceOrder,
} from "@/lib/static-client";

const checkoutFormSchema = z.object({
  customerName: z.string().trim().min(2, "Full name is required"),
  customerEmail: z.string().trim().email("Valid email address is required"),
  customerPhone: z
    .string()
    .trim()
    .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number"),
  shippingAddress: z
    .string()
    .trim()
    .min(6, "Please enter complete delivery address"),
  city: z.string().trim().min(2, "City is required"),
  state: z.string().trim().min(2, "State is required"),
  pincode: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit PIN code"),
  paymentMethod: z.enum(["COD", "ONLINE_TEST"]),
});

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

export default function CheckoutPage() {
  const { cart, refreshCart, applyCoupon, removeCoupon } = useStore();
  const [couponCodeInput, setCouponCodeInput] = useState("");
  const [couponMsg, setCouponMsg] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<{
    orderNumber: string;
    paymentMethod: string;
    paymentStatus: string;
    trackingNote: string | null;
    totalAmount: number;
  } | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      paymentMethod: "COD",
    },
  });

  const selectedPayment = useWatch({ control, name: "paymentMethod" });

  useEffect(() => {
    const prefillFromAccount = async () => {
      if (IS_STATIC_EXPORT) {
        const { user } = staticGetAccountState();
        if (user) {
          setValue("customerName", user.name ?? "");
          setValue("customerEmail", user.email ?? "");
          if (user.phone) setValue("customerPhone", user.phone);
          if (user.addressLine1) setValue("shippingAddress", user.addressLine1);
          if (user.city) setValue("city", user.city);
          if (user.state) setValue("state", user.state);
          if (user.pincode) setValue("pincode", user.pincode);
        }
        return;
      }
      try {
        const res = await fetch("/api/auth/me", { cache: "no-store" });
        if (!res.ok) return;
        const data = await res.json();
        if (data.user) {
          setValue("customerName", data.user.name ?? "");
          setValue("customerEmail", data.user.email ?? "");
          if (data.user.phone) setValue("customerPhone", data.user.phone);
          if (data.user.addressLine1)
            setValue("shippingAddress", data.user.addressLine1);
          if (data.user.city) setValue("city", data.user.city);
          if (data.user.state) setValue("state", data.user.state);
          if (data.user.pincode) setValue("pincode", data.user.pincode);
        }
      } catch {
        // Ignore unauthenticated state
      }
    };
    void prefillFromAccount();
  }, [setValue]);

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCodeInput.trim()) return;
    const res = await applyCoupon(couponCodeInput.trim());
    setCouponMsg(res.message);
    if (res.ok) setCouponCodeInput("");
  };

  const onSubmit = async (values: CheckoutFormValues) => {
    setSubmitError(null);
    if (IS_STATIC_EXPORT) {
      const res = staticPlaceOrder(values);
      if (!res.ok || !res.order) {
        setSubmitError(res.error ?? "Could not complete checkout.");
        return;
      }
      setPlacedOrder({
        orderNumber: res.order.orderNumber,
        totalAmount: res.order.totalAmount,
        paymentMethod: res.order.paymentMethod,
        paymentStatus: res.order.paymentStatus,
        trackingNote: res.order.trackingNote,
      });
      await refreshCart();
      return;
    }
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setSubmitError(data.error ?? "Could not complete checkout.");
      return;
    }
    setPlacedOrder(data.order);
    await refreshCart();
  };

  if (placedOrder) {
    return (
      <div className="w-full bg-[#FBF7EF] min-h-[70vh] py-14 px-4 lg:px-8">
        <div className="max-w-[620px] mx-auto rounded-[18px] bg-white border border-[#E7E1D5] p-8 text-center space-y-5 shadow-sm">
          <div className="w-16 h-16 rounded-full bg-[#E4F2E4] text-[#00584B] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#00584B]">
              {placedOrder.paymentStatus === "TEST_PAID"
                ? "TEST MODE ORDER RECORDED"
                : "CASH ON DELIVERY CONFIRMED"}
            </p>
            <h1 className="font-heading text-[30px] md:text-[36px] font-semibold text-[#1C2B26] mt-1">
              Thank you for your order!
            </h1>
            <p className="text-[15px] text-[#5C6B65] mt-2">
              Order Number:{" "}
              <strong className="text-[#1C2B26]">
                {placedOrder.orderNumber}
              </strong>
            </p>
          </div>

          {placedOrder.trackingNote && (
            <div className="rounded-[10px] bg-[#FAF8F4] border border-[#E7E1D5] p-4 text-[13px] text-[#2B211D]">
              {placedOrder.trackingNote}
            </div>
          )}

          <p className="text-[16px] font-bold text-[#1C2B26]">
            Total Payable: {formatINR(placedOrder.totalAmount)}
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href={`/pages/track-order?order=${encodeURIComponent(
                placedOrder.orderNumber
              )}`}
              className="px-7 py-3 rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold transition-colors"
            >
              Track This Order
            </Link>
            <Link
              href="/"
              className="px-7 py-3 rounded-full border border-[#082617] text-[#082617] text-[14px] font-bold hover:bg-black/5 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[75vh] py-10 px-4 lg:px-8">
      <div className="max-w-[1160px] mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-4 border-b border-[#E3DCCC]">
          <h1 className="font-heading text-[28px] md:text-[36px] font-semibold text-[#1C2B26]">
            Checkout
          </h1>
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#00584B]">
            <Lock className="w-4 h-4" />
            <span>100% Secure Checkout · Free Pan-India COD</span>
          </span>
        </div>

        {cart.items.length === 0 ? (
          <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-10 text-center max-w-[520px] mx-auto space-y-4">
            <h2 className="font-heading text-[24px] font-semibold text-[#1C2B26]">
              Your cart is empty
            </h2>
            <p className="text-[14px] text-[#5C6B65]">
              Add Pure A2 Gir Cow Bilona Ghee to your cart before checking out.
            </p>
            <Link
              href="/collections/all-products"
              className="inline-block px-7 py-3 rounded-full bg-[#082617] text-white text-[14px] font-bold"
            >
              Browse Products
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.9fr] gap-8 items-start">
            {/* Shipping & Payment Form */}
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 sm:p-8 space-y-6 shadow-sm"
            >
              <div>
                <h2 className="font-heading text-[22px] font-semibold text-[#1C2B26] mb-4">
                  Delivery Address
                </h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[13px] font-semibold mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Priya Sharma"
                        {...register("customerName")}
                        className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                      />
                      {errors.customerName && (
                        <p className="text-[12px] text-red-600 mt-1">
                          {errors.customerName.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold mb-1">
                        10-Digit Mobile Number *
                      </label>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="9876543210"
                        {...register("customerPhone")}
                        className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                      />
                      {errors.customerPhone && (
                        <p className="text-[12px] text-red-600 mt-1">
                          {errors.customerPhone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      {...register("customerEmail")}
                      className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                    />
                    {errors.customerEmail && (
                      <p className="text-[12px] text-red-600 mt-1">
                        {errors.customerEmail.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold mb-1">
                      House / Flat No., Street &amp; Landmark *
                    </label>
                    <input
                      type="text"
                      placeholder="House 42, Sector 14, Near..."
                      {...register("shippingAddress")}
                      className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                    />
                    {errors.shippingAddress && (
                      <p className="text-[12px] text-red-600 mt-1">
                        {errors.shippingAddress.message}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[13px] font-semibold mb-1">
                        City *
                      </label>
                      <input
                        type="text"
                        placeholder="Gurugram"
                        {...register("city")}
                        className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                      />
                      {errors.city && (
                        <p className="text-[12px] text-red-600 mt-1">
                          {errors.city.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold mb-1">
                        State *
                      </label>
                      <input
                        type="text"
                        placeholder="Haryana"
                        {...register("state")}
                        className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                      />
                      {errors.state && (
                        <p className="text-[12px] text-red-600 mt-1">
                          {errors.state.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-[13px] font-semibold mb-1">
                        PIN Code *
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        placeholder="122001"
                        {...register("pincode")}
                        className="w-full h-[42px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px]"
                      />
                      {errors.pincode && (
                        <p className="text-[12px] text-red-600 mt-1">
                          {errors.pincode.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment Options */}
              <div className="pt-4 border-t border-[#EFECE6]">
                <h2 className="font-heading text-[22px] font-semibold text-[#1C2B26] mb-3">
                  Payment Method
                </h2>

                <div className="space-y-3">
                  <label
                    className={`flex items-start gap-3 p-4 rounded-[12px] border cursor-pointer ${
                      selectedPayment === "COD"
                        ? "border-2 border-[#00584B] bg-[#F2F7F4]"
                        : "border-[#D8D3C8]"
                    }`}
                  >
                    <input
                      type="radio"
                      value="COD"
                      {...register("paymentMethod")}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[14px] font-bold text-[#1C2B26]">
                          Cash On Delivery (Free COD Pan India)
                        </span>
                        <Truck className="w-4 h-4 text-[#00584B]" />
                      </div>
                      <p className="text-[12px] text-[#5C6B65] mt-0.5">
                        Pay securely in cash or UPI upon delivery. Zero extra
                        COD charges.
                      </p>
                    </div>
                  </label>

                  <label
                    className={`flex items-start gap-3 p-4 rounded-[12px] border cursor-pointer ${
                      selectedPayment === "ONLINE_TEST"
                        ? "border-2 border-[#00584B] bg-[#F2F7F4]"
                        : "border-[#D8D3C8]"
                    }`}
                  >
                    <input
                      type="radio"
                      value="ONLINE_TEST"
                      {...register("paymentMethod")}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[14px] font-bold text-[#1C2B26]">
                          UPI / Card / NetBanking (Test Mode)
                        </span>
                        <ShieldCheck className="w-4 h-4 text-[#00584B]" />
                      </div>
                      <p className="text-[12px] text-[#5C6B65] mt-0.5">
                        Test Mode gateway integration: places a verified order
                        record locally without charging any live card/UPI until
                        merchant credentials are connected.
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              {submitError && (
                <div className="rounded-[10px] bg-red-50 border border-red-200 px-4 py-3 text-[13px] text-red-700 font-medium">
                  {submitError}
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-[54px] rounded-[41px] bg-[#651E2B] hover:bg-[#531722] text-white text-[17px] font-bold tracking-wide transition-colors cursor-pointer"
              >
                {isSubmitting
                  ? "Placing Order..."
                  : `Place Order · ${formatINR(cart.totalAmount)}`}
              </button>

              <div className="flex items-center justify-center gap-2 text-[12px] text-[#5C6B65]">
                <span>Secure Payments:</span>
                <Image
                  src={SITE_BRAND.assets.paymentStrip}
                  alt="Accepted payment methods"
                  width={220}
                  height={20}
                  className="h-[18px] w-auto object-contain"
                />
              </div>
            </form>

            {/* Order Summary Right Column */}
            <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 space-y-5 shadow-sm lg:sticky lg:top-[92px]">
              <h2 className="font-heading text-[22px] font-semibold text-[#1C2B26] pb-3 border-b border-[#EFECE6]">
                Order Summary ({cart.totalQuantity})
              </h2>

              <ul className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
                {cart.items.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative w-14 h-14 rounded-[8px] border border-[#EFECE6] bg-[#FAF8F4] shrink-0 p-1">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={64}
                          height={64}
                          className="w-full h-full object-contain"
                        />
                        <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#082617] text-white text-[10px] font-bold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <p className="text-[13px] font-semibold text-[#1C2B26] truncate">
                          {item.name}
                        </p>
                        <p className="text-[12px] text-[#5C6B65]">
                          {item.sizeLabel}
                        </p>
                      </div>
                    </div>
                    <span className="text-[13px] font-bold text-[#1C2B26] shrink-0">
                      {formatINR(item.lineTotal)}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Coupon */}
              <form
                onSubmit={handleApplyCoupon}
                className="pt-3 border-t border-[#EFECE6] space-y-2"
              >
                {cart.couponCode ? (
                  <div className="flex items-center justify-between bg-[#E4F2E4] text-[#0F4D3A] px-3 py-2 rounded-[8px] text-[12px] font-semibold">
                    <span>
                      Coupon <strong>{cart.couponCode}</strong> applied
                    </span>
                    <button
                      type="button"
                      onClick={() => void removeCoupon()}
                      className="underline cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Discount code (e.g. PURE10)"
                      value={couponCodeInput}
                      onChange={(e) => setCouponCodeInput(e.target.value)}
                      className="flex-1 h-[38px] px-3 rounded-[8px] border border-[#D8D3C8] text-[13px]"
                    />
                    <button
                      type="submit"
                      className="px-4 h-[38px] rounded-[8px] bg-[#235A49] text-white text-[12px] font-bold cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                )}
                {couponMsg && !cart.couponCode && (
                  <p className="text-[12px] text-[#651E2B]">{couponMsg}</p>
                )}
              </form>

              <div className="pt-3 border-t border-[#EFECE6] space-y-2 text-[14px]">
                <div className="flex justify-between text-[#5C6B65]">
                  <span>Subtotal</span>
                  <span>{formatINR(cart.subtotal)}</span>
                </div>
                {cart.couponDiscount > 0 && (
                  <div className="flex justify-between text-[#00584B] font-semibold">
                    <span>Coupon Discount</span>
                    <span>-{formatINR(cart.couponDiscount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-[#5C6B65]">
                  <span>Shipping (Pan India)</span>
                  <span className="font-semibold text-[#00584B]">FREE</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-[#EFECE6] text-[18px] font-extrabold text-[#1C2B26]">
                  <span>Total</span>
                  <span>{formatINR(cart.totalAmount)}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
