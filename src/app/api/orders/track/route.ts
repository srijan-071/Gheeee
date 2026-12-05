import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    const orderNumber = (
      request.nextUrl.searchParams.get("orderNumber") ?? ""
    )
      .trim()
      .toUpperCase();
    const contact = (request.nextUrl.searchParams.get("contact") ?? "").trim();

    if (!orderNumber) {
      return NextResponse.json(
        { error: "Please enter your Order Number (e.g. NN-2026-1001)." },
        { status: 400 }
      );
    }

    const order = await prisma.order.findFirst({
      where: {
        orderNumber: { equals: orderNumber, mode: "insensitive" },
      },
      include: {
        items: true,
      },
    });

    if (!order) {
      return NextResponse.json(
        { error: `No order found matching "${orderNumber}".` },
        { status: 404 }
      );
    }

    if (contact) {
      const normalizedContact = contact.toLowerCase();
      const digitsOnly = contact.replace(/\D/g, "");
      const phoneDigits = order.customerPhone.replace(/\D/g, "");
      const matchesEmail =
        order.customerEmail.toLowerCase() === normalizedContact;
      const matchesPhone =
        digitsOnly.length >= 6 && phoneDigits.endsWith(digitsOnly.slice(-10));

      if (!matchesEmail && !matchesPhone) {
        return NextResponse.json(
          {
            error:
              "Order found, but email or phone number does not match this order.",
          },
          { status: 403 }
        );
      }
    }

    return NextResponse.json({
      order: {
        orderNumber: order.orderNumber,
        orderStatus: order.orderStatus,
        paymentMethod: order.paymentMethod,
        paymentStatus: order.paymentStatus,
        trackingNote: order.trackingNote,
        customerName: order.customerName,
        city: order.city,
        state: order.state,
        pincode: order.pincode,
        subtotal: Number(order.subtotal),
        discountAmount: Number(order.discountAmount),
        shippingAmount: Number(order.shippingAmount),
        totalAmount: Number(order.totalAmount),
        createdAt: order.createdAt.toISOString(),
        items: order.items.map((item) => ({
          id: item.id,
          productName: item.productName,
          variantLabel: item.variantLabel,
          imageUrl: item.imageUrl,
          quantity: item.quantity,
          unitPrice: Number(item.unitPrice),
        })),
      },
    });
  } catch (err) {
    console.error("GET /api/orders/track error:", err);
    return NextResponse.json(
      { error: "Could not look up order." },
      { status: 500 }
    );
  }
}
