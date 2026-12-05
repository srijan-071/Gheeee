"use client";

import { PRODUCTS_SEED } from "@/data/catalog";
import type { CartDTO, CartItemDTO } from "@/lib/cart-server";

export const IS_STATIC_EXPORT =
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

const CART_KEY = "nn_static_cart_v1";
const ORDERS_KEY = "nn_static_orders_v1";
const USERS_KEY = "nn_static_users_v1";
const SESSION_KEY = "nn_static_session_v1";
const REVIEWS_KEY = "nn_static_reviews_v1";
const NEWSLETTER_KEY = "nn_static_newsletter_v1";
const CONTACTS_KEY = "nn_static_contacts_v1";

interface StoredCartState {
  couponCode: string | null;
  items: Array<{ productId: string; variantId: string; quantity: number }>;
}

export interface StaticAccountUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  addressLine1: string | null;
  city: string | null;
  state: string | null;
  pincode: string | null;
  password?: string;
}

export interface StaticOrderRecord {
  id: string;
  orderNumber: string;
  orderStatus: string;
  paymentMethod: string;
  paymentStatus: string;
  trackingNote: string | null;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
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

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota restrictions
  }
}

function findSeedProduct(productIdOrVariant: string) {
  return (
    PRODUCTS_SEED.find(
      (p) =>
        p.shopifyId === productIdOrVariant ||
        p.slug === productIdOrVariant ||
        p.shopifyVariantId === productIdOrVariant
    ) ?? null
  );
}

function buildStaticCartDTO(state: StoredCartState): CartDTO {
  const items: CartItemDTO[] = [];
  for (const row of state.items) {
    const prod =
      findSeedProduct(row.productId) ?? findSeedProduct(row.variantId);
    if (!prod) continue;
    const qty = Math.min(50, Math.max(1, row.quantity));
    const lineTotal = prod.price * qty;
    const lineCompareAtTotal = prod.compareAtPrice * qty;
    items.push({
      id: `${prod.shopifyId}:${prod.shopifyVariantId}`,
      productId: prod.shopifyId,
      variantId: prod.shopifyVariantId,
      slug: prod.slug,
      name: prod.name,
      sizeLabel: prod.sizeLabel,
      image: prod.images[0] ?? "",
      unitPrice: prod.price,
      compareAtPrice: prod.compareAtPrice,
      discountPercent: prod.discountPercent,
      quantity: qty,
      lineTotal,
      lineCompareAtTotal,
    });
  }

  const totalQuantity = items.reduce((s, i) => s + i.quantity, 0);
  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  const compareAtSubtotal = items.reduce((s, i) => s + i.lineCompareAtTotal, 0);
  const itemSavings = Math.max(0, compareAtSubtotal - subtotal);

  let couponCode = state.couponCode;
  let couponDiscount = 0;
  if (couponCode === "PURE10") {
    if (subtotal >= 499) {
      couponDiscount = Math.round(subtotal * 0.1);
    } else {
      couponCode = null;
    }
  } else {
    couponCode = null;
  }

  const shippingAmount = 0;
  const totalAmount = Math.max(0, subtotal - couponDiscount + shippingAmount);

  return {
    id: "static-cart",
    totalQuantity,
    subtotal,
    compareAtSubtotal,
    itemSavings,
    couponCode,
    couponDiscount,
    shippingAmount,
    totalAmount,
    items,
  };
}

export function staticLoadCart(): CartDTO {
  const state = readJson<StoredCartState>(CART_KEY, {
    couponCode: null,
    items: [],
  });
  return buildStaticCartDTO(state);
}

export function staticAddToCart(
  productId: string,
  variantId?: string,
  quantity = 1
): CartDTO {
  const prod =
    findSeedProduct(productId) ??
    (variantId ? findSeedProduct(variantId) : null) ??
    PRODUCTS_SEED[0];

  const state = readJson<StoredCartState>(CART_KEY, {
    couponCode: null,
    items: [],
  });

  const existing = state.items.find(
    (i) => i.productId === prod.shopifyId || i.variantId === prod.shopifyVariantId
  );
  if (existing) {
    existing.quantity = Math.min(50, existing.quantity + quantity);
  } else {
    state.items.push({
      productId: prod.shopifyId,
      variantId: prod.shopifyVariantId,
      quantity: Math.min(50, Math.max(1, quantity)),
    });
  }

  writeJson(CART_KEY, state);
  return buildStaticCartDTO(state);
}

export function staticUpdateCartQuantity(
  itemId: string,
  quantity: number
): CartDTO {
  const state = readJson<StoredCartState>(CART_KEY, {
    couponCode: null,
    items: [],
  });

  if (quantity <= 0) {
    state.items = state.items.filter(
      (i) => `${i.productId}:${i.variantId}` !== itemId
    );
  } else {
    const item = state.items.find(
      (i) => `${i.productId}:${i.variantId}` === itemId
    );
    if (item) item.quantity = Math.min(50, quantity);
  }

  writeJson(CART_KEY, state);
  return buildStaticCartDTO(state);
}

export function staticRemoveCartItem(itemId: string): CartDTO {
  return staticUpdateCartQuantity(itemId, 0);
}

export function staticApplyCoupon(code: string): {
  ok: boolean;
  message: string;
  cart?: CartDTO;
} {
  const normalized = code.trim().toUpperCase();
  if (!normalized || normalized.length < 2) {
    return { ok: false, message: "Please enter a valid coupon code." };
  }
  const state = readJson<StoredCartState>(CART_KEY, {
    couponCode: null,
    items: [],
  });
  const current = buildStaticCartDTO(state);
  if (normalized !== "PURE10") {
    return {
      ok: false,
      message: `Coupon "${normalized}" is not valid or has expired.`,
    };
  }
  if (current.subtotal < 499) {
    return {
      ok: false,
      message: 'Coupon "PURE10" requires a minimum order of Rs. 499.',
    };
  }
  state.couponCode = "PURE10";
  writeJson(CART_KEY, state);
  return {
    ok: true,
    message: "Coupon PURE10 applied (10% off on orders above Rs. 499).",
    cart: buildStaticCartDTO(state),
  };
}

export function staticRemoveCoupon(): CartDTO {
  const state = readJson<StoredCartState>(CART_KEY, {
    couponCode: null,
    items: [],
  });
  state.couponCode = null;
  writeJson(CART_KEY, state);
  return buildStaticCartDTO(state);
}

export function staticCheckPincode(code: string): {
  ok: boolean;
  message: string;
} {
  const trimmed = code.trim();
  if (!/^[1-9][0-9]{5}$/.test(trimmed)) {
    return {
      ok: false,
      message: "Please enter a valid 6-digit Indian PIN code.",
    };
  }
  const prefix2 = trimmed.slice(0, 2);
  const metroPrefixes = new Set(["11", "40", "56", "60", "70", "50", "38", "41"]);
  const eta = metroPrefixes.has(prefix2)
    ? "3-5 business days"
    : "5-7 business days";
  return {
    ok: true,
    message: `Delivery available to ${trimmed} · Estimated delivery in ${eta}.`,
  };
}

export function staticSubscribeNewsletter(email: string): {
  ok: boolean;
  message: string;
} {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    return { ok: false, message: "Please enter a valid email address." };
  }
  const list = readJson<string[]>(NEWSLETTER_KEY, []);
  if (list.includes(normalized)) {
    return {
      ok: true,
      message: "You're already part of the Namo Narayana Family!",
    };
  }
  list.push(normalized);
  writeJson(NEWSLETTER_KEY, list);
  return {
    ok: true,
    message: "Welcome to the Namo Narayana Family! Thank you for subscribing.",
  };
}

export function staticSubmitContact(payload: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): { ok: boolean; message: string } {
  const entries = readJson<Array<typeof payload & { createdAt: string }>>(
    CONTACTS_KEY,
    []
  );
  entries.push({ ...payload, createdAt: new Date().toISOString() });
  writeJson(CONTACTS_KEY, entries);
  return {
    ok: true,
    message:
      "Thank you for contacting Namo Narayana. (Static preview saved your inquiry locally in this browser.)",
  };
}

export function staticGetExtraReviews(productId: string) {
  const all = readJson<
    Record<
      string,
      Array<{
        id: string;
        authorName: string;
        rating: number;
        title: string;
        body: string;
        verifiedBuyer: boolean;
        createdAt: string;
      }>
    >
  >(REVIEWS_KEY, {});
  return all[productId] ?? [];
}

export function staticSubmitReview(payload: {
  productId: string;
  authorName: string;
  authorEmail?: string;
  rating: number;
  title: string;
  body: string;
}) {
  const all = readJson<
    Record<
      string,
      Array<{
        id: string;
        authorName: string;
        rating: number;
        title: string;
        body: string;
        verifiedBuyer: boolean;
        createdAt: string;
      }>
    >
  >(REVIEWS_KEY, {});
  const created = {
    id: `static-rev-${Date.now()}`,
    authorName: payload.authorName,
    rating: payload.rating,
    title: payload.title,
    body: payload.body,
    verifiedBuyer: false,
    createdAt: new Date().toISOString(),
  };
  all[payload.productId] = [created, ...(all[payload.productId] ?? [])];
  writeJson(REVIEWS_KEY, all);
  return created;
}

export function staticGetAccountState(): {
  user: StaticAccountUser | null;
  orders: StaticOrderRecord[];
} {
  const email = readJson<string | null>(SESSION_KEY, null);
  const users = readJson<StaticAccountUser[]>(USERS_KEY, []);
  const user = email
    ? users.find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null
    : null;
  const orders = readJson<StaticOrderRecord[]>(ORDERS_KEY, []);
  const userOrders = user
    ? orders.filter(
        (o) => o.customerEmail.toLowerCase() === user.email.toLowerCase()
      )
    : [];
  return { user, orders: userOrders };
}

export function staticRegisterUser(payload: {
  name: string;
  email: string;
  phone?: string;
  password: string;
}): { ok: boolean; error?: string } {
  const email = payload.email.trim().toLowerCase();
  const users = readJson<StaticAccountUser[]>(USERS_KEY, []);
  if (users.some((u) => u.email.toLowerCase() === email)) {
    return { ok: false, error: "An account with this email already exists." };
  }
  users.push({
    id: `user-${Date.now()}`,
    name: payload.name.trim(),
    email,
    phone: payload.phone?.trim() || null,
    addressLine1: null,
    city: null,
    state: null,
    pincode: null,
    password: payload.password,
  });
  writeJson(USERS_KEY, users);
  writeJson(SESSION_KEY, email);
  return { ok: true };
}

export function staticLoginUser(
  email: string,
  password: string
): { ok: boolean; error?: string } {
  const normalized = email.trim().toLowerCase();
  const users = readJson<StaticAccountUser[]>(USERS_KEY, []);
  const match = users.find((u) => u.email.toLowerCase() === normalized);
  if (!match || match.password !== password) {
    return { ok: false, error: "Invalid email or password." };
  }
  writeJson(SESSION_KEY, normalized);
  return { ok: true };
}

export function staticSaveAddress(payload: {
  addressLine1: string;
  city: string;
  state: string;
  pincode: string;
}): { ok: boolean; error?: string } {
  if (!/^[1-9][0-9]{5}$/.test(payload.pincode.trim())) {
    return { ok: false, error: "Valid 6-digit PIN required" };
  }
  const email = readJson<string | null>(SESSION_KEY, null);
  const users = readJson<StaticAccountUser[]>(USERS_KEY, []);
  const idx = email
    ? users.findIndex((u) => u.email.toLowerCase() === email.toLowerCase())
    : -1;
  if (idx < 0) return { ok: false, error: "Not authenticated." };
  users[idx] = {
    ...users[idx],
    addressLine1: payload.addressLine1.trim(),
    city: payload.city.trim(),
    state: payload.state.trim(),
    pincode: payload.pincode.trim(),
  };
  writeJson(USERS_KEY, users);
  return { ok: true };
}

export function staticLogoutUser() {
  writeJson(SESSION_KEY, null);
}

export function staticPlaceOrder(payload: {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: "COD" | "ONLINE_TEST";
}): { ok: boolean; error?: string; order?: StaticOrderRecord } {
  const cart = staticLoadCart();
  if (cart.items.length === 0) {
    return { ok: false, error: "Your cart is empty." };
  }
  const orders = readJson<StaticOrderRecord[]>(ORDERS_KEY, []);
  const orderNumber = `NN-2026-${1001 + orders.length}`;
  const paymentStatus =
    payload.paymentMethod === "COD" ? "COD_CONFIRMED" : "TEST_PAID";
  const trackingNote =
    payload.paymentMethod === "COD"
      ? "Cash on Delivery Pan India recorded in local browser preview (static GitHub Pages demo)."
      : "Test Mode payment recorded in local browser preview (static GitHub Pages demo; no real charge made).";

  const created: StaticOrderRecord = {
    id: `ord-${Date.now()}`,
    orderNumber,
    orderStatus: "PLACED",
    paymentMethod: payload.paymentMethod,
    paymentStatus,
    trackingNote,
    customerName: payload.customerName.trim(),
    customerEmail: payload.customerEmail.trim().toLowerCase(),
    customerPhone: payload.customerPhone.trim(),
    city: payload.city.trim(),
    state: payload.state.trim(),
    pincode: payload.pincode.trim(),
    subtotal: cart.subtotal,
    discountAmount: cart.couponDiscount,
    shippingAmount: cart.shippingAmount,
    totalAmount: cart.totalAmount,
    createdAt: new Date().toISOString(),
    items: cart.items.map((item) => ({
      id: item.id,
      productName: item.name,
      variantLabel: item.sizeLabel,
      imageUrl: item.image,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
    })),
  };

  orders.unshift(created);
  writeJson(ORDERS_KEY, orders);
  writeJson(CART_KEY, { couponCode: null, items: [] });
  return { ok: true, order: created };
}

export function staticTrackOrder(
  orderNumber: string,
  contact?: string
): { ok: boolean; error?: string; order?: StaticOrderRecord } {
  const target = orderNumber.trim().toUpperCase();
  if (!target) {
    return {
      ok: false,
      error: "Please enter your Order Number (e.g. NN-2026-1001).",
    };
  }
  const orders = readJson<StaticOrderRecord[]>(ORDERS_KEY, []);
  const match = orders.find((o) => o.orderNumber.toUpperCase() === target);
  if (!match) {
    return {
      ok: false,
      error: `No order found matching "${target}" in this browser session.`,
    };
  }
  if (contact?.trim()) {
    const clean = contact.trim().toLowerCase();
    const digits = contact.replace(/\D/g, "");
    const phoneDigits = match.customerPhone.replace(/\D/g, "");
    const emailOk = match.customerEmail.toLowerCase() === clean;
    const phoneOk = digits.length >= 6 && phoneDigits.endsWith(digits.slice(-10));
    if (!emailOk && !phoneOk) {
      return {
        ok: false,
        error: "Order found, but email or phone number does not match this order.",
      };
    }
  }
  return { ok: true, order: match };
}
