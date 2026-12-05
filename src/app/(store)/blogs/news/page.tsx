import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/catalog-queries";
import { SITE_BRAND } from "@/data/site-content";
import { formatShortDate } from "@/lib/format";

interface BlogIndexProps {
  searchParams: Promise<{ page?: string }>;
}

export const metadata: Metadata = {
  title: "Our Blogs",
  description:
    "Stories, insights and traditional Ayurvedic & nutritional knowledge on Pure A2 Gir Cow Bilona Ghee.",
  alternates: { canonical: "/blogs/news" },
};

export default async function BlogIndexPage({ searchParams }: BlogIndexProps) {
  const sp = await searchParams;
  const pageNum = Math.max(1, Number.parseInt(sp.page ?? "1", 10) || 1);
  const { posts, totalPages, page } = await getBlogPosts(pageNum, 12);

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh] pb-16">
      {/* Hero Banner matching Screenshot 843 */}
      <section className="w-full bg-[#082617]">
        <div className="max-w-[1600px] mx-auto">
          <Image
            src={SITE_BRAND.assets.blogHeroBanner}
            alt="Our Blogs - Stories, insights and knowledge for a healthier, more natural life."
            width={2000}
            height={720}
            priority
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      {/* 3-Column Blog Grid */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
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

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Blog pagination"
            className="mt-12 flex items-center justify-center gap-2"
          >
            {page > 1 && (
              <Link
                href={`/blogs/news?page=${page - 1}`}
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
                  aria-current={p === page ? "page" : undefined}
                  className={`w-10 h-10 rounded-[8px] flex items-center justify-center text-[14px] font-bold transition-colors ${
                    p === page
                      ? "bg-[#082617] text-white"
                      : "bg-white border border-[#D8D3C8] text-[#1C2B26] hover:border-[#00584B]"
                  }`}
                >
                  {p}
                </Link>
              );
            })}
            {page < totalPages && (
              <Link
                href={`/blogs/news?page=${page + 1}`}
                className="px-4 py-2 rounded-[8px] border border-[#D8D3C8] bg-white text-[13px] font-semibold text-[#1C2B26] hover:border-[#00584B]"
              >
                Next →
              </Link>
            )}
          </nav>
        )}
      </section>
    </div>
  );
}
