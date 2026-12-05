import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { buildCartDTO, getOrCreateCart } from "@/lib/cart-server";

const couponSchema = z.object({
  code: z.string().trim().min(2).max(40),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = couponSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please enter a valid coupon code." },
        { status: 400 }
      );
    }

    const normalized = parsed.data.code.toUpperCase();
    const cart = await getOrCreateCart(true);
    const currentDto = await buildCartDTO(cart);

    const coupon = await prisma.coupon.findFirst({
      where: { code: normalized, isActive: true },
    });

    if (!coupon) {
      return NextResponse.json(
        { error: `Coupon "${normalized}" is not valid or has expired.` },
        { status: 400 }
      );
    }

    if (currentDto.subtotal < coupon.minOrderAmount) {
      return NextResponse.json(
        {
          error: `Coupon "${normalized}" requires a minimum order of Rs. ${coupon.minOrderAmount}.`,
        },
        { status: 400 }
      );
    }

    await prisma.cart.update({
      where: { id: cart.id },
      data: { couponCode: normalized },
    });

    const updated = await getOrCreateCart(true);
    const dto = await buildCartDTO(updated);
    return NextResponse.json({
      message: `Coupon ${normalized} applied (${coupon.description}).`,
      cart: dto,
    });
  } catch (err) {
    console.error("POST /api/cart/coupon error:", err);
    return NextResponse.json(
      { error: "Unable to apply coupon." },
      { status: 500 }
    );
  }
}

export async function DELETE() {
  try {
    const cart = await getOrCreateCart(true);
    await prisma.cart.update({
      where: { id: cart.id },
      data: { couponCode: null },
    });
    const updated = await getOrCreateCart(true);
    const dto = await buildCartDTO(updated);
    return NextResponse.json({ message: "Coupon removed.", cart: dto });
  } catch (err) {
    console.error("DELETE /api/cart/coupon error:", err);
    return NextResponse.json(
      { error: "Unable to remove coupon." },
      { status: 500 }
    );
  }
}
