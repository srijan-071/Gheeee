"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINRCompact } from "@/lib/format";

export function FloatingCartPill() {
  const pathname = usePathname();
  const { cart, isCartOpen, openCart } = useStore();

  const hiddenOnRoute =
    pathname === "/checkout" ||
    pathname === "/cart" ||
    pathname === "/pages/social-media";

  if (cart.totalQuantity === 0 || isCartOpen || hiddenOnRoute) return null;

  const firstItem = cart.items[0];
  const firstImage = firstItem?.image;

  return (
    <div className="fixed bottom-4 left-3 sm:left-1/2 sm:-translate-x-1/2 z-30">
      <button
        type="button"
        onClick={openCart}
        aria-label={`View cart (${cart.totalQuantity} items)`}
        className="flex items-center gap-2.5 sm:gap-3 rounded-full bg-[#1C2320] text-white pl-1.5 sm:pl-2 pr-1.5 py-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.3)] border border-white/10 hover:scale-[1.02] transition-transform cursor-pointer"
      >
        {firstImage && (
          <div className="w-9 h-9 rounded-full bg-white overflow-hidden shrink-0">
            <Image
              src={firstImage}
              alt={firstItem?.name ?? "Namo Narayana cart product"}
              width={40}
              height={40}
              sizes="40px"
              className="w-full h-full object-contain"
            />
          </div>
        )}
        <div className="text-left pr-1 leading-tight">
          <p className="text-[11px] text-white/75">
            {cart.totalQuantity} {cart.totalQuantity === 1 ? "item" : "items"}
          </p>
          <p className="text-[14px] font-bold">
            {formatINRCompact(cart.totalAmount)}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B335] text-[#1C2B26] font-bold text-[12px] px-3.5 py-2">
          <ShoppingBag className="w-3.5 h-3.5" />
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </button>
    </div>
  );
}
