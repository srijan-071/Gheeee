import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .max(20)
    .optional()
    .or(z.literal("")),
  message: z.string().trim().min(5, "Please enter your message").max(2000),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid form input." },
        { status: 400 }
      );
    }

    await prisma.contactInquiry.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email.toLowerCase(),
        phone: parsed.data.phone ? parsed.data.phone : null,
        message: parsed.data.message,
      },
    });

    return NextResponse.json({
      message:
        "Thank you for contacting Namo Narayana. Our team typically responds within 24 hours (Mon-Sat, 10 AM - 7 PM IST).",
    });
  } catch (err) {
    console.error("POST /api/contact error:", err);
    return NextResponse.json(
      { error: "Unable to submit inquiry. Please try again." },
      { status: 500 }
    );
  }
}
