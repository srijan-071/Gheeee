import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const staticRoutes = [
    "",
    "/collections",
    "/collections/all-products",
    "/collections/ghee",
    "/pages/about-us",
    "/pages/our-story",
    "/pages/farm-to-fork",
    "/pages/certifications",
    "/pages/contact",
    "/pages/careers",
    "/pages/track-order",
    "/pages/social-media",
    "/policies/privacy-policy",
    "/policies/refund-policy",
    "/policies/shipping-policy",
    "/policies/terms-of-service",
    "/blogs/news",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: new Date(),
  }));

  const [products, categories, posts] = await Promise.all([
    prisma.product.findMany({
      where: { status: "ACTIVE" },
      select: { slug: true, updatedAt: true },
    }),
    prisma.category.findMany({
      select: { slug: true, updatedAt: true },
    }),
    prisma.blogPost.findMany({
      select: { slug: true, updatedAt: true },
    }),
  ]);

  const productEntries = products.map((p) => ({
    url: `${siteUrl}/products/${p.slug}`,
    lastModified: p.updatedAt,
  }));

  const categoryEntries = categories.map((c) => ({
    url: `${siteUrl}/collections/${c.slug}`,
    lastModified: c.updatedAt,
  }));

  const blogEntries = posts.map((post) => ({
    url: `${siteUrl}/blogs/news/${post.slug}`,
    lastModified: post.updatedAt,
  }));

  return [...staticRoutes, ...categoryEntries, ...productEntries, ...blogEntries];
}
