import type { MetadataRoute } from "next";
import {
  getAllCategories,
  getAllProductsSorted,
  getBlogPosts,
} from "@/lib/catalog-queries";
import { getAbsoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const ALIAS_COLLECTION_SLUGS = new Set(["all", "frontpage"]);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes = [
    "/",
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
    url: getAbsoluteUrl(route),
    lastModified: new Date(),
  }));

  const [products, categories, blogData] = await Promise.all([
    getAllProductsSorted("best-selling"),
    getAllCategories(),
    getBlogPosts(1, 100),
  ]);

  const productEntries = products.map((p) => ({
    url: getAbsoluteUrl(`/products/${p.slug}`),
    lastModified: new Date(),
  }));

  const categoryEntries = categories
    .filter(
      (c) =>
        !ALIAS_COLLECTION_SLUGS.has(c.slug) &&
        c.slug !== "all-products" &&
        c.slug !== "ghee"
    )
    .map((c) => ({
      url: getAbsoluteUrl(`/collections/${c.slug}`),
      lastModified: new Date(),
    }));

  const blogEntries = blogData.posts.map((post) => ({
    url: getAbsoluteUrl(`/blogs/news/${post.slug}`),
    lastModified: new Date(post.publishedAt),
  }));

  return [...staticRoutes, ...categoryEntries, ...productEntries, ...blogEntries];
}
