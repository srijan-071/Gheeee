import React, { Suspense } from "react";
import Image from "next/image";
import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/catalog-queries";
import { SITE_BRAND } from "@/data/site-content";
import { BlogListClient } from "@/components/blog/BlogListClient";

export const metadata: Metadata = {
  title: "Our Blogs",
  description:
    "Stories, insights and traditional Ayurvedic & nutritional knowledge on Pure A2 Gir Cow Bilona Ghee.",
  alternates: { canonical: "/blogs/news" },
};

export default async function BlogIndexPage() {
  const { posts } = await getBlogPosts(1, 100);

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh] pb-16">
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

      <Suspense fallback={null}>
        <BlogListClient posts={posts} perPage={12} />
      </Suspense>
    </div>
  );
}
