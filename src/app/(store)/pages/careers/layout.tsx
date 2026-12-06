import type { Metadata } from "next";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Careers at Namo Narayana",
  description:
    "Explore career opportunities at Himani Foods Pvt. Ltd. (Namo Narayana) across dairy sourcing, quality testing, operations, and customer care.",
  path: "/pages/careers",
});

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
