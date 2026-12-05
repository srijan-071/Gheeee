import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const reviewSchema = z.object({
  productId: z.string().min(1),
  authorName: z.string().trim().min(2, "Name is required").max(80),
  authorEmail: z.string().trim().email("Valid email is required").optional(),
  rating: z.number().int().min(1).max(5),
  title: z.string().trim().min(2, "Review title is required").max(120),
  body: z.string().trim().min(5, "Please share a brief review").max(1000),
});

export async function POST(request: NextRequest) {
  try {
    const raw = await request.json();
    const parsed = reviewSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid review input." },
        { status: 400 }
      );
    }

    const { productId, authorName, authorEmail, rating, title, body } =
      parsed.data;

    const product = await prisma.product.findUnique({
      where: { id: productId },
    });
    if (!product) {
      return NextResponse.json(
        { error: "Product not found." },
        { status: 404 }
      );
    }

    const review = await prisma.review.create({
      data: {
        productId,
        authorName,
        authorEmail: authorEmail ?? null,
        rating,
        title,
        body,
        verifiedBuyer: false,
      },
    });

    return NextResponse.json({
      review: {
        id: review.id,
        authorName: review.authorName,
        rating: review.rating,
        title: review.title,
        body: review.body,
        verifiedBuyer: review.verifiedBuyer,
        createdAt: review.createdAt.toISOString(),
      },
    });
  } catch (err) {
    console.error("POST /api/reviews error:", err);
    return NextResponse.json(
      { error: "Failed to submit review." },
      { status: 500 }
    );
  }
}
