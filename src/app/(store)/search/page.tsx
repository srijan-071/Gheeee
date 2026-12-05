import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProductsSorted, getBlogPosts } from "@/lib/catalog-queries";
import { SearchResultsClient } from "@/components/search/SearchResultsClient";

export const metadata: Metadata = {
  title: "Search our store",
  description:
    "Search Namo Narayana Pure A2 Gir Cow Bilona Ghee products and wellness articles.",
  robots: { index: false, follow: true },
};

export default async function SearchPage() {
  const [products, blogData] = await Promise.all([
    getAllProductsSorted("best-selling"),
    getBlogPosts(1, 100),
  ]);

  return (
    <Suspense fallback={null}>
      <SearchResultsClient allProducts={products} allPosts={blogData.posts} />
    </Suspense>
  );
}
