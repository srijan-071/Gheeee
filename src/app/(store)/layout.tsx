import React from "react";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { FloatingCartPill } from "@/components/cart/FloatingCartPill";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { getAllProductsSorted } from "@/lib/catalog-queries";

export const dynamic = "force-dynamic";

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const products = await getAllProductsSorted("best-selling");

  return (
    <>
      <a
        href="#MainContent"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#082617] focus:text-white focus:px-4 focus:py-2 focus:rounded-md"
      >
        Skip to content
      </a>
      <AnnouncementBar />
      <Header previewProducts={products} />
      <main id="MainContent" className="flex-1 w-full">
        {children}
      </main>
      <Footer />
      <CartDrawer upsellProducts={products} />
      <FloatingCartPill />
      <WhatsAppFloat />
    </>
  );
}
