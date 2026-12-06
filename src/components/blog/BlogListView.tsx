import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { BlogPostDTO } from "@/lib/catalog-shared";
import { formatShortDate } from "@/lib/format";

interface BlogListViewProps {
  posts: BlogPostDTO[];
  perPage?: number;
  pageNum?: number;
}

export function BlogListView({
  posts,
  perPage = 12,
  pageNum = 1,
}: BlogListViewProps) {
  const totalPages = Math.max(1, Math.ceil(posts.length / perPage));
  const safePage = Math.min(Math.max(1, pageNum), totalPages);
  const start = (safePage - 1) * perPage;
  const visiblePosts = posts.slice(start, start + perPage);

  return (
    <section className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-10">
      <div className="mb-7">
        <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65] mb-1">
          AYURVEDIC &amp; BILONA JOURNAL
        </p>
        <h1 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26] leading-tight">
          Wellness &amp; A2 Bilona Ghee Blogs
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            className="group rounded-[14px] border border-[#E7E1D5] bg-white overflow-hidden flex flex-col justify-between hover:shadow-[0_10px_28px_rgba(28,43,38,0.10)] transition-all"
          >
            <div>
              <Link
                href={`/blogs/news/${post.slug}`}
                className="block aspect-[16/9] w-full bg-[#FAF8F4] overflow-hidden"
              >
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  width={720}
                  height={405}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="p-5 pb-3 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B65]">
                  {formatShortDate(post.publishedAt)} ·{" "}
                  {post.author.toUpperCase()}
                </p>
                <h2 className="font-heading text-[20px] font-semibold text-[#1C2B26] group-hover:text-[#00584B] leading-snug line-clamp-2">
                  <Link href={`/blogs/news/${post.slug}`}>{post.title}</Link>
                </h2>
              </div>
            </div>

            <div className="px-5 pb-5">
              <Link
                href={`/blogs/news/${post.slug}`}
                className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[#00584B] hover:underline"
              >
                <span>Read more</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {totalPages > 1 && (
        <nav
          aria-label="Blog pagination"
          className="mt-12 flex items-center justify-center gap-2"
        >
          {safePage > 1 && (
            <Link
              href={`/blogs/news?page=${safePage - 1}`}
              className="px-4 py-2 rounded-[8px] border border-[#D8D3C8] bg-white text-[13px] font-semibold text-[#1C2B26] hover:border-[#00584B]"
            >
              ← Previous
            </Link>
          )}
          {Array.from({ length: totalPages }).map((_, idx) => {
            const p = idx + 1;
            return (
              <Link
                key={p}
                href={`/blogs/news?page=${p}`}
                aria-current={p === safePage ? "page" : undefined}
                className={`w-10 h-10 rounded-[8px] flex items-center justify-center text-[14px] font-bold transition-colors ${
                  p === safePage
                    ? "bg-[#082617] text-white"
                    : "bg-white border border-[#D8D3C8] text-[#1C2B26] hover:border-[#00584B]"
                }`}
              >
                {p}
              </Link>
            );
          })}
          {safePage < totalPages && (
            <Link
              href={`/blogs/news?page=${safePage + 1}`}
              className="px-4 py-2 rounded-[8px] border border-[#D8D3C8] bg-white text-[13px] font-semibold text-[#1C2B26] hover:border-[#00584B]"
            >
              Next →
            </Link>
          )}
        </nav>
      )}
    </section>
  );
}
