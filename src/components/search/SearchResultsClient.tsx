"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import {
  type BlogPostDTO,
  type ProductDTO,
  sortProductsList,
} from "@/lib/catalog-shared";
import { ProductCard } from "@/components/product/ProductCard";
import { CollectionSortSelect } from "@/components/collection/CollectionSortSelect";
import { formatShortDate } from "@/lib/format";

interface SearchResultsClientProps {
  allProducts: ProductDTO[];
  allPosts: BlogPostDTO[];
}

function SearchFormBox({ initialQuery }: { initialQuery: string }) {
  const router = useRouter();
  const [inputValue, setInputValue] = useState(initialQuery);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex items-center h-[46px] rounded-full border border-[#242424] bg-white px-5 shadow-xs focus-within:border-[#00584B]"
    >
      <input
        type="search"
        name="q"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Search products, e.g. A2 Ghee"
        aria-label="Search products"
        className="flex-1 bg-transparent text-[15px] text-[#1C2B26] placeholder:text-[#6B5D55] focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="pl-2 text-[#1C2B26] hover:text-[#00584B] cursor-pointer"
      >
        <Search className="w-5 h-5" />
      </button>
    </form>
  );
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

  const totalResults = matchingProducts.length + matchingPosts.length;

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh] py-12 px-4 lg:px-8">
      <div className="max-w-[1280px] mx-auto">
        <div className="max-w-[620px] mx-auto text-center space-y-5 mb-10">
          <h1 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26]">
            {q ? "Search results" : "Search our store"}
          </h1>

          <SearchFormBox key={q} initialQuery={q} />
        </div>

        {q && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E3DCCC] mb-8">
              <p className="text-[14px] font-semibold text-[#5C6B65]">
                {totalResults} {totalResults === 1 ? "result" : "results"} found
                for &ldquo;{q}&rdquo;
              </p>
              {matchingProducts.length > 0 && (
                <CollectionSortSelect currentSort={sort} />
              )}
            </div>

            {totalResults === 0 ? (
              <div className="rounded-[16px] bg-white border border-[#E7E1D5] p-10 text-center max-w-[580px] mx-auto space-y-4">
                <p className="font-heading text-[24px] font-semibold text-[#1C2B26]">
                  No results found for &ldquo;{q}&rdquo;
                </p>
                <p className="text-[14px] text-[#5C6B65]">
                  Try checking your spelling or searching for terms like
                  &ldquo;ghee&rdquo;, &ldquo;500 ml&rdquo;, &ldquo;1 litre&rdquo;,
                  or &ldquo;bilona&rdquo;.
                </p>
                <Link
                  href="/collections/all-products"
                  className="inline-block px-6 py-3 rounded-full bg-[#082617] text-white text-[14px] font-bold hover:bg-[#00584B] transition-colors"
                >
                  Browse All Products
                </Link>
              </div>
            ) : (
              <div className="space-y-12">
                {matchingProducts.length > 0 && (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                    {matchingProducts.map((p) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        rankLabel={`#${p.bestSellerRank}`}
                        showPopularity={false}
                      />
                    ))}
                  </div>
                )}

                {matchingPosts.length > 0 && (
                  <div>
                    <h2 className="font-heading text-[24px] font-semibold text-[#1C2B26] mb-5">
                      Related Articles
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {matchingPosts.map((post) => (
                        <Link
                          key={post.id}
                          href={`/blogs/news/${post.slug}`}
                          className="group rounded-[14px] border border-[#E7E1D5] bg-white overflow-hidden hover:shadow-md transition-all"
                        >
                          <div className="aspect-[16/9] bg-[#FAF8F4] overflow-hidden">
                            <Image
                              src={post.coverImage}
                              alt={post.title}
                              width={720}
                              height={405}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="p-4 space-y-2">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B65]">
                              {formatShortDate(post.publishedAt)} ·{" "}
                              {post.author}
                            </p>
                            <h3 className="font-heading text-[18px] font-semibold text-[#1C2B26] group-hover:text-[#00584B] line-clamp-2">
                              {post.title}
                            </h3>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
