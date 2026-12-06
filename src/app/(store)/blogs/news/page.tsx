import React, { Suspense } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/catalog-queries";
import { SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata, getAbsoluteUrl } from "@/lib/seo";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { BlogListView } from "@/components/blog/BlogListView";

export const metadata: Metadata = buildRouteMetadata({
  title: "Wellness Journal & A2 Ghee Blogs",
  description:
    "Explore authentic articles, Ayurvedic tips, and nutritional guides on Pure A2 Gir Cow Bilona Ghee from Namo Narayana.",
  path: "/blogs/news",
  imageUrl: SITE_BRAND.assets.blogHeroBanner,
  imageAlt: "Namo Narayana Blogs — Indigenous Gir Cow Ghee jars and wooden Bilona churn",
});

export default async function BlogIndexPage() {
  const { posts } = await getBlogPosts(1, 100);

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Namo Narayana Journal",
    description:
      "Stories, insights, and traditional Ayurvedic and culinary guides on Pure A2 Gir Cow Bilona Ghee.",
    url: getAbsoluteUrl("/blogs/news"),
    publisher: {
      "@type": "Organization",
      name: SITE_BRAND.name,
      logo: {
        "@type": "ImageObject",
        url: SITE_BRAND.assets.headerLogo,
      },
    },
  };

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh] pb-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />

      <section className="w-full bg-[#082617]">
        <div className="max-w-[1600px] mx-auto">
          <Image
            src={SITE_BRAND.assets.blogHeroBanner}
            alt="Our Blogs — Indigenous Gir cow, glass and stainless jars of Namo Narayana A2 Bilona Ghee, and wooden churn"
            width={2000}
            height={720}
            sizes="(max-width: 1600px) 100vw, 1600px"
            priority
            className="w-full h-auto object-cover"
          />
        </div>
      </section>

      <Suspense fallback={<BlogListView posts={posts} perPage={12} pageNum={1} />}>
        <BlogListClient posts={posts} perPage={12} />
      </Suspense>
    </div>
  );
}
