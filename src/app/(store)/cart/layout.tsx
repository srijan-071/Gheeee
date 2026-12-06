import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Shopping Cart",
  description:
    "Review your selected Namo Narayana Pure A2 Gir Cow Bilona Ghee packs, apply coupon codes, and proceed to Free COD checkout.",
  path: "/cart",
  noIndex: true,
});

export default function CartLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
