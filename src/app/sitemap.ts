import type { MetadataRoute } from "next";
import {
  getAllCategories,
  getAllProductsSorted,
  getBlogPosts,
} from "@/lib/catalog-queries";

export const dynamic = "force-static";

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

  const [products, categories, blogData] = await Promise.all([
    getAllProductsSorted("best-selling"),
    getAllCategories(),
    getBlogPosts(1, 100),
  ]);

  const productEntries = products.map((p) => ({
    url: `${siteUrl}/products/${p.slug}`,
    lastModified: new Date(),
  }));

  const categoryEntries = categories.map((c) => ({
    url: `${siteUrl}/collections/${c.slug}`,
    lastModified: new Date(),
  }));

  const blogEntries = blogData.posts.map((post) => ({
    url: `${siteUrl}/blogs/news/${post.slug}`,
    lastModified: new Date(post.publishedAt),
  }));

  return [...staticRoutes, ...categoryEntries, ...productEntries, ...blogEntries];
}
