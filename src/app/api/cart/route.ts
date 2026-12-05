import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { buildCartDTO, getOrCreateCart } from "@/lib/cart-server";

const addCartSchema = z.object({
  productId: z.string().min(1),
  variantId: z.string().optional(),
  quantity: z.number().int().min(1).max(20).default(1),
});

const patchCartSchema = z.object({
  itemId: z.string().min(1),
  quantity: z.number().int().min(0).max(50),
});

export async function GET() {
  try {
    const cart = await getOrCreateCart(true);
    const dto = await buildCartDTO(cart);
    return NextResponse.json(dto);
  } catch (err) {
    console.error("GET /api/cart error:", err);
    return NextResponse.json(
      { error: "Unable to load cart." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = addCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid add-to-cart payload." },
        { status: 400 }
      );
    }

    const { productId, variantId, quantity } = parsed.data;
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: { variants: true },
    });

    if (!product || product.variants.length === 0) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    const targetVariant =
      (variantId
        ? product.variants.find((v) => v.id === variantId)
        : product.variants[0]) ?? product.variants[0];

    const cart = await getOrCreateCart(true);
    const existing = await prisma.cartItem.findUnique({
      where: {
        cartId_variantId: {
          cartId: cart.id,
          variantId: targetVariant.id,
        },
      },
    });

    if (existing) {
      await prisma.cartItem.update({
        where: { id: existing.id },
        data: { quantity: Math.min(50, existing.quantity + quantity) },
      });
    } else {
      await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId: product.id,
          variantId: targetVariant.id,
          quantity,
        },
      });
    }

    const updated = await getOrCreateCart(true);
    const dto = await buildCartDTO(updated);
    return NextResponse.json(dto);
  } catch (err) {
    console.error("POST /api/cart error:", err);
    return NextResponse.json(
      { error: "Unable to add item to cart." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = patchCartSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid cart update request." },
        { status: 400 }
      );
    }

    const { itemId, quantity } = parsed.data;
    const cart = await getOrCreateCart(true);
    const item = cart.items.find((i) => i.id === itemId);
    if (!item) {
      return NextResponse.json(
        { error: "Cart item not found." },
        { status: 404 }
      );
    }

    if (quantity === 0) {
      await prisma.cartItem.delete({ where: { id: item.id } });
    } else {
      await prisma.cartItem.update({
        where: { id: item.id },
        data: { quantity },
      });
    }

    const updated = await getOrCreateCart(true);
    const dto = await buildCartDTO(updated);
    return NextResponse.json(dto);
  } catch (err) {
    console.error("PATCH /api/cart error:", err);
    return NextResponse.json(
      { error: "Unable to update cart quantity." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const itemId = request.nextUrl.searchParams.get("itemId");
    const cart = await getOrCreateCart(true);

    if (itemId) {
      await prisma.cartItem.deleteMany({
        where: { id: itemId, cartId: cart.id },
      });
    } else {
      await prisma.cartItem.deleteMany({
        where: { cartId: cart.id },
      });
    }

    const updated = await getOrCreateCart(true);
    const dto = await buildCartDTO(updated);
    return NextResponse.json(dto);
  } catch (err) {
    console.error("DELETE /api/cart error:", err);
    return NextResponse.json(
      { error: "Unable to remove item from cart." },
      { status: 500 }
    );
  }
}
