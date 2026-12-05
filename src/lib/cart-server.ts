import crypto from "node:crypto";
import { cookies } from "next/headers";
import { prisma } from "./prisma";
import { getCurrentUser } from "./auth";

export const CART_COOKIE = "nn_cart_token";

export interface CartItemDTO {
  id: string;
  productId: string;
  variantId: string;
  slug: string;
  name: string;
  sizeLabel: string;
  image: string;
  unitPrice: number;
  compareAtPrice: number;
  discountPercent: number;
  quantity: number;
  lineTotal: number;
  lineCompareAtTotal: number;
}

export interface CartDTO {
  id: string;
  totalQuantity: number;
  subtotal: number;
  compareAtSubtotal: number;
  itemSavings: number;
  couponCode: string | null;
  couponDiscount: number;
  shippingAmount: number;
  totalAmount: number;
  items: CartItemDTO[];
}

export async function getCartToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(CART_COOKIE)?.value ?? null;
}

export async function getOrCreateCart(createCookieIfMissing = true) {
  const cookieStore = await cookies();
  const user = await getCurrentUser();
  let guestToken = cookieStore.get(CART_COOKIE)?.value ?? null;

  let cart = null;
  if (guestToken) {
    cart = await prisma.cart.findUnique({
      where: { guestToken },
      include: {
        items: {
          orderBy: { createdAt: "asc" },
          include: { product: true, variant: true },
        },
      },
    });
  }

  if (!cart && user) {
    cart = await prisma.cart.findFirst({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      include: {
        items: {
          orderBy: { createdAt: "asc" },
          include: { product: true, variant: true },
        },
      },
    });
  }

  if (!cart) {
    if (!guestToken) {
      guestToken = crypto.randomBytes(24).toString("hex");
      if (createCookieIfMissing) {
        cookieStore.set(CART_COOKIE, guestToken, {
          httpOnly: true,
          sameSite: "lax",
          path: "/",
          maxAge: 60 * 60 * 24 * 30,
        });
      }
    }
    cart = await prisma.cart.create({
      data: {
        guestToken,
        userId: user?.id ?? null,
      },
      include: {
        items: {
          orderBy: { createdAt: "asc" },
          include: { product: true, variant: true },
        },
      },
    });
  } else if (user && !cart.userId) {
    await prisma.cart.update({
      where: { id: cart.id },
      data: { userId: user.id },
    });
  }

  return cart;
}

export async function buildCartDTO(
  cart: Awaited<ReturnType<typeof getOrCreateCart>>
): Promise<CartDTO> {
  const items: CartItemDTO[] = cart.items.map((item) => {
    const unitPrice = Number(item.variant.price);
    const compareAtPrice = Number(item.variant.compareAtPrice);
    return {
      id: item.id,
      productId: item.productId,
      variantId: item.variantId,
      slug: item.product.slug,
      name: item.product.name,
      sizeLabel: item.variant.value,
      image: item.product.images[0] ?? "",
      unitPrice,
      compareAtPrice,
      discountPercent: item.product.discountPercent,
      quantity: item.quantity,
      lineTotal: unitPrice * item.quantity,
      lineCompareAtTotal: compareAtPrice * item.quantity,
    };
  });

  const totalQuantity = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.lineTotal, 0);
  const compareAtSubtotal = items.reduce(
    (sum, i) => sum + i.lineCompareAtTotal,
    0
  );
  const itemSavings = Math.max(0, compareAtSubtotal - subtotal);

  let couponDiscount = 0;
  let validCouponCode: string | null = cart.couponCode ?? null;

  if (validCouponCode && subtotal > 0) {
    const coupon = await prisma.coupon.findFirst({
      where: { code: validCouponCode.toUpperCase(), isActive: true },
    });
    if (coupon && subtotal >= coupon.minOrderAmount) {
      if (coupon.discountType === "PERCENT") {
        couponDiscount = Math.round((subtotal * coupon.discountValue) / 100);
      } else {
        couponDiscount = Math.min(subtotal, coupon.discountValue);
      }
    } else {
      validCouponCode = null;
    }
  } else if (subtotal === 0) {
    couponDiscount = 0;
  }

  const shippingAmount = 0; // Reference specifies FREE Pan-India shipping
  const totalAmount = Math.max(0, subtotal - couponDiscount + shippingAmount);

  return {
    id: cart.id,
    totalQuantity,
    subtotal,
    compareAtSubtotal,
    itemSavings,
    couponCode: validCouponCode,
    couponDiscount,
    shippingAmount,
    totalAmount,
    items,
  };
}
