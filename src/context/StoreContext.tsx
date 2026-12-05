"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { CartDTO, CartItemDTO } from "@/lib/cart-server";
import {
  IS_STATIC_EXPORT,
  staticAddToCart,
  staticApplyCoupon,
  staticLoadCart,
  staticRemoveCartItem,
  staticRemoveCoupon,
  staticUpdateCartQuantity,
} from "@/lib/static-client";

interface StoreContextValue {
  cart: CartDTO;
  isCartLoading: boolean;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  refreshCart: () => Promise<void>;
  addToCart: (
    productId: string,
    variantId?: string,
    quantity?: number,
    openDrawer?: boolean
  ) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  applyCoupon: (
    code: string
  ) => Promise<{ ok: boolean; message: string }>;
  removeCoupon: () => Promise<void>;
  wishlistSlugs: string[];
  toggleWishlist: (slug: string) => void;
  getCartItemByProduct: (productId: string) => CartItemDTO | undefined;
}

const EMPTY_CART: CartDTO = {
  id: "",
  totalQuantity: 0,
  subtotal: 0,
  compareAtSubtotal: 0,
  itemSavings: 0,
  couponCode: null,
  couponDiscount: 0,
  shippingAmount: 0,
  totalAmount: 0,
  items: [],
};

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartDTO>(EMPTY_CART);
  const [isCartLoading, setIsCartLoading] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlistSlugs, setWishlistSlugs] = useState<string[]>([]);

  const refreshCart = useCallback(async () => {
    if (IS_STATIC_EXPORT) {
      setCart(staticLoadCart());
      return;
    }
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) {
        const data = (await res.json()) as CartDTO;
        setCart(data);
      }
    } catch {
      // Keep current cart state cleanly on transient error
    }
  }, []);

  useEffect(() => {
    let active = true;
    void (async () => {
      if (IS_STATIC_EXPORT) {
        if (active) setCart(staticLoadCart());
      } else {
        try {
          const res = await fetch("/api/cart", { cache: "no-store" });
          if (res.ok && active) {
            const data = (await res.json()) as CartDTO;
            setCart(data);
          }
        } catch {
          // Ignore transient fetch errors on mount
        }
      }
      try {
        const raw = localStorage.getItem("nn_wishlist");
        if (raw && active) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed)) {
            setWishlistSlugs(
              parsed.filter((s): s is string => typeof s === "string")
            );
          }
        }
      } catch {
        // Ignore storage errors
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const addToCart = useCallback(
    async (
      productId: string,
      variantId?: string,
      quantity = 1,
      openDrawer = false
    ) => {
      if (IS_STATIC_EXPORT) {
        setCart(staticAddToCart(productId, variantId, quantity));
        if (openDrawer) setIsCartOpen(true);
        return;
      }
      setIsCartLoading(true);
      try {
        const res = await fetch("/api/cart", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId, variantId, quantity }),
        });
        if (res.ok) {
          const data = (await res.json()) as CartDTO;
          setCart(data);
          if (openDrawer) setIsCartOpen(true);
        }
      } finally {
        setIsCartLoading(false);
      }
    },
    []
  );

  const updateQuantity = useCallback(async (itemId: string, quantity: number) => {
    if (IS_STATIC_EXPORT) {
      setCart(staticUpdateCartQuantity(itemId, quantity));
      return;
    }
    setIsCartLoading(true);
    try {
      const res = await fetch("/api/cart", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId, quantity }),
      });
      if (res.ok) {
        const data = (await res.json()) as CartDTO;
        setCart(data);
      }
    } finally {
      setIsCartLoading(false);
    }
  }, []);

  const removeItem = useCallback(async (itemId: string) => {
    if (IS_STATIC_EXPORT) {
      setCart(staticRemoveCartItem(itemId));
      return;
    }
    setIsCartLoading(true);
    try {
      const res = await fetch(`/api/cart?itemId=${encodeURIComponent(itemId)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        const data = (await res.json()) as CartDTO;
        setCart(data);
      }
    } finally {
      setIsCartLoading(false);
    }
  }, []);

  const applyCoupon = useCallback(async (code: string) => {
    if (IS_STATIC_EXPORT) {
      const res = staticApplyCoupon(code);
      if (res.ok && res.cart) setCart(res.cart);
      return { ok: res.ok, message: res.message };
    }
    setIsCartLoading(true);
    try {
      const res = await fetch("/api/cart/coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) {
        return {
          ok: false,
          message: data.error ?? "Invalid or expired coupon code.",
        };
      }
      if (data.cart) {
        setCart(data.cart as CartDTO);
      }
      return { ok: true, message: data.message ?? "Coupon applied." };
    } catch {
      return { ok: false, message: "Could not apply coupon." };
    } finally {
      setIsCartLoading(false);
    }
  }, []);

  const removeCoupon = useCallback(async () => {
    if (IS_STATIC_EXPORT) {
      setCart(staticRemoveCoupon());
      return;
    }
    setIsCartLoading(true);
    try {
      const res = await fetch("/api/cart/coupon", { method: "DELETE" });
      if (res.ok) {
        const data = await res.json();
        if (data.cart) setCart(data.cart as CartDTO);
      }
    } finally {
      setIsCartLoading(false);
    }
  }, []);

  const toggleWishlist = useCallback((slug: string) => {
    setWishlistSlugs((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      try {
        localStorage.setItem("nn_wishlist", JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  const getCartItemByProduct = useCallback(
    (productId: string) => cart.items.find((i) => i.productId === productId),
    [cart.items]
  );

  return (
    <StoreContext.Provider
      value={{
        cart,
        isCartLoading,
        isCartOpen,
        openCart,
        closeCart,
        refreshCart,
        addToCart,
        updateQuantity,
        removeItem,
        applyCoupon,
        removeCoupon,
        wishlistSlugs,
        toggleWishlist,
        getCartItemByProduct,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
