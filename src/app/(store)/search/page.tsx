import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getAllProductsSorted, getBlogPosts } from "@/lib/catalog-queries";
import { buildRouteMetadata } from "@/lib/seo";
import { SearchResultsClient } from "@/components/search/SearchResultsClient";
import { SearchResultsView } from "@/components/search/SearchResultsView";

export const metadata: Metadata = buildRouteMetadata({
  title: "Search Store Catalog",
  description:
    "Search Namo Narayana Pure A2 Gir Cow Bilona Ghee packs and traditional wellness articles.",
  path: "/search",
  noIndex: true,
});

export default async function SearchPage() {
  const [products, blogData] = await Promise.all([
    getAllProductsSorted("best-selling"),
    getBlogPosts(1, 100),
  ]);

  return (
    <Suspense
      fallback={
        <SearchResultsView
          query=""
          sort="best-selling"
          matchingProducts={[]}
          matchingPosts={[]}
        />
      }
    >
      <SearchResultsClient allProducts={products} allPosts={blogData.posts} />
    </Suspense>
  );
}
