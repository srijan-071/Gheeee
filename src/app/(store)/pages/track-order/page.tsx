"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import { CheckCircle2, PackageSearch, Truck } from "lucide-react";
import { formatINR, formatShortDate } from "@/lib/format";
import { IS_STATIC_EXPORT, staticTrackOrder } from "@/lib/static-client";

interface TrackedOrder {
  orderNumber: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  trackingNote: string | null;
  customerName: string;
  city: string;
  state: string;
  pincode: string;
  subtotal: number;
  discountAmount: number;
  shippingAmount: number;
  totalAmount: number;
  createdAt: string;
  items: Array<{
    id: string;
    productName: string;
    variantLabel: string;
    imageUrl: string;
    quantity: number;
    unitPrice: number;
  }>;
}

const STATUS_STEPS = [
  "PLACED",
  "PACKED",
  "SHIPPED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
];

function TrackOrderInner() {
  const searchParams = useSearchParams();
  const initialOrder = searchParams.get("order") ?? "";

  const [orderNumber, setOrderNumber] = useState(initialOrder);
  const [contact, setContact] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  const lookupOrder = async (ord: string, cont: string) => {
    if (!ord.trim()) return;
    setLoading(true);
    setError(null);
    if (IS_STATIC_EXPORT) {
      const res = staticTrackOrder(ord, cont);
      if (!res.ok || !res.order) {
        setOrder(null);
        setError(res.error ?? "Order not found.");
      } else {
        setOrder(res.order as TrackedOrder);
      }
      setLoading(false);
      return;
    }
    try {
      const qs = new URLSearchParams({
        orderNumber: ord.trim(),
        ...(cont.trim() ? { contact: cont.trim() } : {}),
      });
      const res = await fetch(`/api/orders/track?${qs.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        setOrder(null);
        setError(data.error ?? "Order not found.");
      } else {
        setOrder(data.order as TrackedOrder);
      }
    } catch {
      setError("Network error while tracking order.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!initialOrder.trim()) return;
    let active = true;
    void (async () => {
      if (IS_STATIC_EXPORT) {
        const res = staticTrackOrder(initialOrder);
        if (!active) return;
        if (!res.ok || !res.order) {
          setOrder(null);
          setError(res.error ?? "Order not found.");
        } else {
          setOrder(res.order as TrackedOrder);
        }
        return;
      }
      try {
        const qs = new URLSearchParams({ orderNumber: initialOrder.trim() });
        const res = await fetch(`/api/orders/track?${qs.toString()}`);
        const data = await res.json();
        if (!active) return;
        if (!res.ok) {
          setOrder(null);
          setError(data.error ?? "Order not found.");
        } else {
          setOrder(data.order as TrackedOrder);
        }
      } catch {
        if (active) setError("Network error while tracking order.");
      }
    })();
    return () => {
      active = false;
    };
  }, [initialOrder]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void lookupOrder(orderNumber, contact);
  };

  const activeStepIdx = order
    ? Math.max(0, STATUS_STEPS.indexOf(order.orderStatus))
    : 0;

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh] py-12 px-4 lg:px-8">
      <div className="max-w-[780px] mx-auto space-y-8">
        <TrackOrderHeader />

        <form
          onSubmit={handleSubmit}
          className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 sm:p-8 shadow-sm space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="track-order-num"
                className="block text-[13px] font-semibold text-[#1C2B26] mb-1"
              >
                Order Number *
              </label>
              <input
                id="track-order-num"
                type="text"
                required
                placeholder="e.g. NN-2026-1001"
                value={orderNumber}
                onChange={(e) => setOrderNumber(e.target.value)}
                className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px] focus:outline-none focus:border-[#00584B]"
              />
            </div>

            <div>
              <label
                htmlFor="track-contact"
                className="block text-[13px] font-semibold text-[#1C2B26] mb-1"
              >
                Email or Phone (optional verification)
              </label>
              <input
                id="track-contact"
                type="text"
                placeholder="you@example.com or 9876543210"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className="w-full h-[44px] px-3.5 rounded-[10px] border border-[#D8D3C8] text-[14px] focus:outline-none focus:border-[#00584B]"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-[10px] bg-red-50 border border-red-200 px-4 py-3 text-[13px] text-red-700 font-medium">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto px-8 h-[46px] rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <PackageSearch className="w-4 h-4" />
            <span>{loading ? "Checking..." : "Track Order"}</span>
          </button>
        </form>

        {order && (
          <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-6 sm:p-8 shadow-sm space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#EFECE6]">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-wider text-[#5C6B65]">
                  ORDER #{order.orderNumber}
                </p>
                <p className="text-[13px] text-[#5C6B65] mt-0.5">
                  Placed on {formatShortDate(order.createdAt)} ·{" "}
                  {order.customerName} ({order.city}, {order.state} -{" "}
                  {order.pincode})
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E4F2E4] text-[#0F4D3A] text-[12px] font-bold">
                <Truck className="w-3.5 h-3.5" />
                {order.orderStatus.replace(/_/g, " ")}
              </span>
            </div>

            {/* Stepper */}
            <div className="grid grid-cols-5 gap-2">
              {STATUS_STEPS.map((st, idx) => {
                const done = idx <= activeStepIdx;
                return (
                  <div key={st} className="text-center space-y-1.5">
                    <div
                      className={`w-7 h-7 rounded-full mx-auto flex items-center justify-center text-[11px] font-bold ${
                        done
                          ? "bg-[#00584B] text-white"
                          : "bg-[#EFECE6] text-[#7A827E]"
                      }`}
                    >
                      {done ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                    </div>
                    <p className="text-[10px] sm:text-[11px] font-semibold text-[#1C2B26] leading-tight">
                      {st.replace(/_/g, " ")}
                    </p>
                  </div>
                );
              })}
            </div>

            {order.trackingNote && (
              <div className="rounded-[10px] bg-[#FAF8F4] border border-[#E7E1D5] px-4 py-3 text-[13px] text-[#2B211D]">
                {order.trackingNote}
              </div>
            )}

            {/* Items */}
            <div className="space-y-3">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 border-b border-[#EFECE6] pb-3 last:border-b-0"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={item.imageUrl}
                      alt={item.productName}
                      width={56}
                      height={56}
                      className="w-14 h-14 rounded-[8px] border border-[#EFECE6] object-contain p-1"
                    />
                    <div>
                      <p className="text-[14px] font-semibold text-[#1C2B26]">
                        {item.productName}
                      </p>
                      <p className="text-[12px] text-[#5C6B65]">
                        {item.variantLabel} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="text-[14px] font-bold text-[#1C2B26]">
                    {formatINR(item.unitPrice * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#EFECE6] flex justify-between text-[15px] font-bold text-[#1C2B26]">
              <span>
                Total ({order.paymentMethod === "COD" ? "COD" : "Test Mode Paid"})
              </span>
              <span>{formatINR(order.totalAmount)}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function TrackOrderHeader() {
  return (
    <div className="text-center space-y-2">
      <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65]">
        ORDER STATUS
      </p>
      <h1 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26]">
        Track Your Order
      </h1>
      <p className="text-[14px] text-[#5C6B65]">
        Enter your Order ID (for example{" "}
        <code className="px-1.5 py-0.5 rounded bg-white border border-[#E7E1D5]">
          NN-2026-1001
        </code>
        ) to view real-time status and shipment details.
      </p>
    </div>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full bg-[#FBF7EF] min-h-[70vh] py-12 px-4 lg:px-8">
          <div className="max-w-[780px] mx-auto space-y-8">
            <TrackOrderHeader />
          </div>
        </div>
      }
    >
      <TrackOrderInner />
    </Suspense>
  );
}
