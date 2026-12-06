import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Track Your Order",
  description:
    "Check real-time fulfillment and dispatch progress for your Namo Narayana A2 Gir Cow Bilona Ghee shipment by order number.",
  path: "/pages/track-order",
});

export default function TrackOrderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
