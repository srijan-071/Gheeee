"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import {
  type BlogPostDTO,
  type ProductDTO,
  sortProductsList,
} from "@/lib/catalog-shared";
import { SearchResultsView } from "@/components/search/SearchResultsView";

interface SearchResultsClientProps {
  allProducts: ProductDTO[];
  allPosts: BlogPostDTO[];
}

export function SearchResultsClient({
  allProducts,
  allPosts,
}: SearchResultsClientProps) {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim();
  const sort = searchParams.get("sort") ?? "best-selling";

  const lowerQ = q.toLowerCase();
  const matchingProducts = lowerQ
    ? sortProductsList(
        allProducts.filter(
          (p) =>
            p.name.toLowerCase().includes(lowerQ) ||
            p.sizeLabel.toLowerCase().includes(lowerQ) ||
            p.descriptionHtml.toLowerCase().includes(lowerQ)
        ),
        sort
      )
    : [];

  const matchingPosts = lowerQ
    ? allPosts
        .filter(
          (post) =>
            post.title.toLowerCase().includes(lowerQ) ||
            post.excerpt.toLowerCase().includes(lowerQ)
        )
        .slice(0, 8)
    : [];

  return (
    <SearchResultsView
      query={q}
      sort={sort}
      matchingProducts={matchingProducts}
      matchingPosts={matchingPosts}
    />
  );
}
