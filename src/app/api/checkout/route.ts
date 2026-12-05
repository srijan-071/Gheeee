import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/auth";
import { buildCartDTO, getOrCreateCart } from "@/lib/cart-server";

const checkoutSchema = z.object({
  customerName: z.string().trim().min(2, "Full name is required").max(100),
  customerEmail: z.string().trim().email("Valid email is required"),
  customerPhone: z
    .string()
    .trim()
    .regex(/^[6-9][0-9]{9}$/, "Enter a valid 10-digit Indian mobile number"),
  shippingAddress: z
    .string()
    .trim()
    .min(6, "Complete street / house address is required")
    .max(300),
  city: z.string().trim().min(2, "City is required").max(80),
  state: z.string().trim().min(2, "State is required").max(80),
  pincode: z
    .string()
    .trim()
    .regex(/^[1-9][0-9]{5}$/, "Enter a valid 6-digit Indian PIN code"),
  paymentMethod: z.enum(["COD", "ONLINE_TEST"]),
});

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = checkoutSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid checkout details." },
        { status: 400 }
      );
    }

    const user = await getCurrentUser();
    const cart = await getOrCreateCart(true);
    const dto = await buildCartDTO(cart);

    if (dto.items.length === 0) {
      return NextResponse.json(
        { error: "Your cart is empty." },
        { status: 400 }
      );
    }

    const orderCount = await prisma.order.count();
    const orderNumber = `NN-2026-${1001 + orderCount}`;
    const data = parsed.data;

    const paymentStatus =
      data.paymentMethod === "COD" ? "COD_CONFIRMED" : "TEST_PAID";
    const trackingNote =
      data.paymentMethod === "COD"
        ? "Cash on Delivery Pan India confirmed. Preparing dispatch from Behal, Haryana."
        : "Test Mode payment recorded locally (live Razorpay credentials not configured; no real charge made).";

    const order = await prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          orderNumber,
          userId: user?.id ?? null,
          customerName: data.customerName,
          customerEmail: data.customerEmail.toLowerCase(),
          customerPhone: data.customerPhone,
          shippingAddress: data.shippingAddress,
          city: data.city,
          state: data.state,
          pincode: data.pincode,
          subtotal: dto.subtotal,
          discountAmount: dto.couponDiscount,
          shippingAmount: dto.shippingAmount,
          totalAmount: dto.totalAmount,
          couponCode: dto.couponCode,
          paymentMethod: data.paymentMethod,
          paymentStatus,
          orderStatus: "PLACED",
          trackingNote,
          items: {
            create: dto.items.map((item) => ({
              productId: item.productId,
              variantId: item.variantId,
              productName: item.name,
              variantLabel: item.sizeLabel,
              imageUrl: item.image,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
            })),
          },
        },
        include: { items: true },
      });

      await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
      await tx.cart.update({
        where: { id: cart.id },
        data: { couponCode: null },
      });

      if (user) {
        await tx.user.update({
          where: { id: user.id },
          data: {
            phone: data.customerPhone,
            addressLine1: data.shippingAddress,
            city: data.city,
            state: data.state,
            pincode: data.pincode,
          },
        });
      }

      return created;
    });

    return NextResponse.json({
      order: {
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        trackingNote: order.trackingNote,
        totalAmount: Number(order.totalAmount),
        createdAt: order.createdAt.toISOString(),
      },
    });
  } catch (err) {
    console.error("POST /api/checkout error:", err);
    return NextResponse.json(
      { error: "Unable to place order. Please try again." },
      { status: 500 }
    );
  }
}
