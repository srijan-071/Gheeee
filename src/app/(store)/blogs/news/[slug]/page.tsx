import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { SITE_BRAND } from "@/data/site-content";
import {
  getAllProductsSorted,
  getBlogPostBySlug,
  getBlogPosts,
  getRelatedBlogPosts,
} from "@/lib/catalog-queries";
import { buildRouteMetadata, getAbsoluteUrl } from "@/lib/seo";
import { formatShortDate } from "@/lib/format";
import { ShareArticleButton } from "@/components/common/ShareArticleButton";
import { ProductCard } from "@/components/product/ProductCard";

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const { posts } = await getBlogPosts(1, 100);
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return buildRouteMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blogs/news/${post.slug}`,
    imageUrl: post.coverImage,
    imageAlt: post.title,
    type: "article",
  });
}

export default async function BlogArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const [products, relatedPosts] = await Promise.all([
    getAllProductsSorted("best-selling"),
    getRelatedBlogPosts(post.slug, 3),
  ]);

  const articleUrl = getAbsoluteUrl(`/blogs/news/${post.slug}`);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: [post.coverImage],
    datePublished: post.publishedAt,
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_BRAND.name,
      logo: {
        "@type": "ImageObject",
        url: SITE_BRAND.assets.headerLogo,
      },
    },
    mainEntityOfPage: articleUrl,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: getAbsoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Blogs",
        item: getAbsoluteUrl("/blogs/news"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: articleUrl,
      },
    ],
  };

  return (
    <div className="w-full bg-white pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Full-bleed Hero Banner Overlay */}
      <section className="relative w-full bg-[#082617] overflow-hidden">
        <div className="relative max-w-[1600px] mx-auto aspect-[21/9] min-h-[260px] max-h-[440px]">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            sizes="(max-width: 1600px) 100vw, 1600px"
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
          <div className="relative z-10 max-w-[1160px] mx-auto h-full px-4 lg:px-8 flex items-center">
            <h1 className="font-heading text-[26px] sm:text-[36px] md:text-[44px] font-bold text-white max-w-[680px] leading-[1.15] drop-shadow-sm">
              {post.title}
            </h1>
          </div>
        </div>
      </section>

      {/* Main Article Content */}
      <article className="max-w-[860px] mx-auto px-4 lg:px-8 pt-8">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#EFECE6]">
          <p className="text-[12px] font-bold uppercase tracking-wider text-[#5C6B65]">
            {formatShortDate(post.publishedAt).toUpperCase()} ·{" "}
            {post.author.toUpperCase()}
          </p>
          <ShareArticleButton title={post.title} />
        </div>

        <div
          className="mt-7 space-y-4 text-[16px] text-[#2B211D] leading-[1.75] [&_h2]:font-heading [&_h2]:text-[24px] [&_h2]:md:text-[28px] [&_h2]:font-semibold [&_h2]:text-[#1C2B26] [&_h2]:mt-8 [&_h2]:mb-3 [&_h3]:font-heading [&_h3]:text-[19px] [&_h3]:md:text-[21px] [&_h3]:font-semibold [&_h3]:text-[#00584B] [&_h3]:mt-6 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-1.5 [&_a]:text-[#00584B] [&_a]:underline [&_strong]:font-bold [&_strong]:text-[#1C2B26]"
          dangerouslySetInnerHTML={{ __html: post.contentHtml }}
        />

        <div className="mt-10 pt-6 border-t border-[#EFECE6]">
          <Link
            href="/blogs/news"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#082617] text-[#082617] text-[13px] font-bold hover:bg-[#082617] hover:text-white transition-colors"
          >
            <span>← All articles</span>
          </Link>
        </div>
      </article>

      {/* Reader Favourites Shelf */}
      <section className="max-w-[1280px] mx-auto px-4 lg:px-8 mt-14 pt-10 border-t border-[#E3DCCC]">
        <div className="mb-6">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#5C6B65]">
            READER FAVOURITES
          </p>
          <h2 className="font-heading text-[26px] md:text-[32px] font-semibold text-[#1C2B26]">
            Everything we mentioned, ready to order
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {products.slice(0, 4).map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              rankLabel={`#${p.bestSellerRank}`}
              showPopularity={false}
            />
          ))}
        </div>
      </section>

      {/* More to Read */}
      {relatedPosts.length > 0 && (
        <section className="max-w-[1280px] mx-auto px-4 lg:px-8 mt-14 pt-10 border-t border-[#E3DCCC]">
          <h2 className="font-heading text-[26px] md:text-[32px] font-semibold text-[#1C2B26] mb-6">
            More to read
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedPosts.map((rp) => (
              <Link
                key={rp.id}
                href={`/blogs/news/${rp.slug}`}
                className="group rounded-[14px] border border-[#E7E1D5] bg-[#FAF8F4]/70 overflow-hidden hover:shadow-md transition-all"
              >
                <div className="aspect-[16/9] bg-[#FAF8F4] overflow-hidden">
                  <Image
                    src={rp.coverImage}
                    alt={rp.title}
                    width={540}
                    height={304}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C6B65]">
                    {formatShortDate(rp.publishedAt)} · {rp.author}
                  </p>
                  <h3 className="font-heading text-[18px] font-semibold text-[#1C2B26] group-hover:text-[#00584B] line-clamp-2">
                    {rp.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
