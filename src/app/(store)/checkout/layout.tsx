import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Secure Checkout",
  description:
    "Complete your Namo Narayana A2 Gir Cow Bilona Ghee order with Free Cash on Delivery across serviceable Indian PIN codes.",
  path: "/checkout",
  noIndex: true,
});

export default function CheckoutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
