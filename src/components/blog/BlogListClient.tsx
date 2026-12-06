"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import type { BlogPostDTO } from "@/lib/catalog-shared";
import { BlogListView } from "@/components/blog/BlogListView";

interface BlogListClientProps {
  posts: BlogPostDTO[];
  perPage?: number;
}

export function BlogListClient({ posts, perPage = 12 }: BlogListClientProps) {
  const searchParams = useSearchParams();
  const rawPage = searchParams.get("page") ?? "1";
  const pageNum = Math.max(1, Number.parseInt(rawPage, 10) || 1);

  return <BlogListView posts={posts} perPage={perPage} pageNum={pageNum} />;
}
