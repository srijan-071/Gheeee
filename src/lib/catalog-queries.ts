import path from "node:path";
import { CATEGORIES_SEED, PRODUCTS_SEED, type StaticProductSeed } from "@/data/catalog";
import { TESTIMONIALS } from "@/data/site-content";
import { loadBlogPostsFromFiles } from "./atom-seed-helper";
import {
  type BlogPostDTO,
  type CategoryDTO,
  type ProductDTO,
  sortProductsList,
} from "./catalog-shared";
import { prisma } from "./prisma";

export type { BlogPostDTO, CategoryDTO, ProductDTO };
export { sortProductsList };

function isStaticDataEnabled(): boolean {
  return (
    process.env.NEXT_PUBLIC_STATIC_EXPORT === "true" || !process.env.DATABASE_URL
  );
}

async function withStaticFallback<T>(
  queryFn: () => Promise<T>,
  staticFn: () => T
): Promise<T> {
  if (isStaticDataEnabled()) {
    return staticFn();
  }
  try {
    return await queryFn();
  } catch (err) {
    const code =
      err && typeof err === "object" && "code" in err
        ? String((err as { code?: unknown }).code)
        : "";
    const name =
      err && typeof err === "object" && "name" in err
        ? String((err as { name?: unknown }).name)
        : "";
    if (name === "PrismaClientInitializationError" || code === "P1001") {
      return staticFn();
    }
    throw err;
  }
}

function mapStaticProduct(p: StaticProductSeed): ProductDTO {
  return {
    id: p.shopifyId,
    shopifyId: p.shopifyId,
    name: p.name,
    slug: p.slug,
    sizeLabel: p.sizeLabel,
    descriptionHtml: p.descriptionHtml,
    highlights: p.highlights,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    discountPercent: p.discountPercent,
    unitPriceLabel: p.unitPriceLabel,
    packBadge: p.packBadge ?? null,
    bestSellerRank: p.bestSellerRank,
    rating: p.rating,
    reviewCount: p.reviewCount,
    images: p.images,
    videoUrl: p.videoUrl ?? null,
    videoThumbUrl: p.videoThumbUrl ?? null,
    defaultVariantId: p.shopifyVariantId,
    sku: p.sku,
    stock: 250,
  };
}

let cachedStaticBlogPosts: BlogPostDTO[] | null = null;

function getStaticBlogPostsAll(): BlogPostDTO[] {
  if (cachedStaticBlogPosts) return cachedStaticBlogPosts;
  const parsed = loadBlogPostsFromFiles(path.join(process.cwd(), "prisma"));
  cachedStaticBlogPosts = parsed
    .slice()
    .sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime())
    .map((p) => ({
      id: p.slug,
      slug: p.slug,
      title: p.title,
      author: p.author,
      excerpt: p.excerpt,
      contentHtml: p.contentHtml,
      coverImage: p.coverImage,
      publishedAt: p.publishedAt.toISOString(),
    }));
  return cachedStaticBlogPosts;
}

function mapProduct(
  p: Awaited<
    ReturnType<
      typeof prisma.product.findMany<{ include: { variants: true } }>
    >
  >[number]
): ProductDTO {
  const defaultVariant = p.variants[0];
  return {
    id: p.id,
    shopifyId: p.shopifyId,
    name: p.name,
    slug: p.slug,
    sizeLabel: p.sizeLabel,
    descriptionHtml: p.descriptionHtml,
    highlights: p.highlights,
    price: Number(p.price),
    compareAtPrice: Number(p.compareAtPrice),
    discountPercent: p.discountPercent,
    unitPriceLabel: p.unitPriceLabel,
    packBadge: p.packBadge,
    bestSellerRank: p.bestSellerRank,
    rating: p.rating,
    reviewCount: p.reviewCount,
    images: p.images,
    videoUrl: p.videoUrl,
    videoThumbUrl: p.videoThumbUrl,
    defaultVariantId: defaultVariant?.id ?? p.id,
    sku: defaultVariant?.sku ?? "",
    stock: defaultVariant?.stock ?? 100,
  };
}

export async function getAllProductsSorted(
  sort = "best-selling"
): Promise<ProductDTO[]> {
  return withStaticFallback(
    async () => {
      const rows = await prisma.product.findMany({
        where: { status: "ACTIVE" },
        include: { variants: true },
        orderBy: { bestSellerRank: "asc" },
      });
      return sortProductsList(rows.map(mapProduct), sort);
    },
    () => sortProductsList(PRODUCTS_SEED.map(mapStaticProduct), sort)
  );
}

export async function getProductBySlug(
  slug: string
): Promise<ProductDTO | null> {
  return withStaticFallback(
    async () => {
      const row = await prisma.product.findUnique({
        where: { slug },
        include: { variants: true },
      });
      return row ? mapProduct(row) : null;
    },
    () => {
      const found = PRODUCTS_SEED.find((p) => p.slug === slug);
      return found ? mapStaticProduct(found) : null;
    }
  );
}

export async function getAllCategories(): Promise<CategoryDTO[]> {
  return withStaticFallback(
    async () => {
      const cats = await prisma.category.findMany({
        include: {
          products: {
            orderBy: { position: "asc" },
            include: {
              product: {
                include: { variants: true },
              },
            },
          },
        },
        orderBy: { name: "asc" },
      });

      return cats.map((c) => ({
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description,
        bannerImages: c.bannerImages,
        products: c.products.map((link) => mapProduct(link.product)),
      }));
    },
    () => {
      const productMap = new Map(
        PRODUCTS_SEED.map((p) => [p.slug, mapStaticProduct(p)])
      );
      return CATEGORIES_SEED.slice()
        .sort((a, b) => a.name.localeCompare(b.name))
        .map((c) => ({
          id: c.slug,
          name: c.name,
          slug: c.slug,
          description: c.description,
          bannerImages: c.bannerImages,
          products: c.productSlugs
            .map((s) => productMap.get(s))
            .filter((p): p is ProductDTO => Boolean(p)),
        }));
    }
  );
}

export async function getCategoryBySlug(
  slug: string,
  sort = "best-selling"
): Promise<CategoryDTO | null> {
  return withStaticFallback(
    async () => {
      const cat = await prisma.category.findUnique({
        where: { slug },
        include: {
          products: {
            orderBy: { position: "asc" },
            include: {
              product: {
                include: { variants: true },
              },
            },
          },
        },
      });

      if (!cat) return null;

      return {
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        bannerImages: cat.bannerImages,
        products: sortProductsList(
          cat.products.map((link) => mapProduct(link.product)),
          sort
        ),
      };
    },
    () => {
      const cat = CATEGORIES_SEED.find((c) => c.slug === slug);
      if (!cat) return null;
      const productMap = new Map(
        PRODUCTS_SEED.map((p) => [p.slug, mapStaticProduct(p)])
      );
      const items = cat.productSlugs
        .map((s) => productMap.get(s))
        .filter((p): p is ProductDTO => Boolean(p));
      return {
        id: cat.slug,
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        bannerImages: cat.bannerImages,
        products: sortProductsList(items, sort),
      };
    }
  );
}

export async function getProductReviews(productId: string) {
  return withStaticFallback(
    async () => {
      const reviews = await prisma.review.findMany({
        where: { productId },
        orderBy: { createdAt: "desc" },
      });
      return reviews.map((r) => ({
        id: r.id,
        authorName: r.authorName,
        rating: r.rating,
        title: r.title,
        body: r.body,
        verifiedBuyer: r.verifiedBuyer,
        createdAt: r.createdAt.toISOString(),
      }));
    },
    () => {
      const staticReviews: Array<{
        id: string;
        authorName: string;
        rating: number;
        title: string;
        body: string;
        verifiedBuyer: boolean;
        createdAt: string;
      }> = [];
      if (productId === "10317099958440") {
        staticReviews.push(
          {
            id: "seed-rev-1",
            authorName: TESTIMONIALS[0].name,
            rating: 5,
            title: TESTIMONIALS[0].headline,
            body: TESTIMONIALS[0].quote.replace(/^"|"$/g, ""),
            verifiedBuyer: true,
            createdAt: "2026-10-15T10:00:00.000Z",
          },
          {
            id: "seed-rev-3",
            authorName: TESTIMONIALS[2].name,
            rating: 5,
            title: TESTIMONIALS[2].headline,
            body: TESTIMONIALS[2].quote.replace(/^"|"$/g, ""),
            verifiedBuyer: true,
            createdAt: "2026-10-12T10:00:00.000Z",
          }
        );
      } else if (productId === "9545153446056") {
        staticReviews.push({
          id: "seed-rev-2",
          authorName: TESTIMONIALS[1].name,
          rating: 5,
          title: TESTIMONIALS[1].headline,
          body: TESTIMONIALS[1].quote.replace(/^"|"$/g, ""),
          verifiedBuyer: true,
          createdAt: "2026-10-14T10:00:00.000Z",
        });
      }
      return staticReviews;
    }
  );
}

export async function getBlogPosts(page = 1, perPage = 12) {
  return withStaticFallback(
    async () => {
      const total = await prisma.blogPost.count();
      const totalPages = Math.max(1, Math.ceil(total / perPage));
      const safePage = Math.min(Math.max(1, page), totalPages);
      const rows = await prisma.blogPost.findMany({
        orderBy: { publishedAt: "desc" },
        skip: (safePage - 1) * perPage,
        take: perPage,
      });

      return {
        total,
        totalPages,
        page: safePage,
        posts: rows.map((r) => ({
          id: r.id,
          slug: r.slug,
          title: r.title,
          author: r.author,
          excerpt: r.excerpt,
          contentHtml: r.contentHtml,
          coverImage: r.coverImage,
          publishedAt: r.publishedAt.toISOString(),
        })),
      };
    },
    () => {
      const all = getStaticBlogPostsAll();
      const total = all.length;
      const totalPages = Math.max(1, Math.ceil(total / perPage));
      const safePage = Math.min(Math.max(1, page), totalPages);
      const start = (safePage - 1) * perPage;
      return {
        total,
        totalPages,
        page: safePage,
        posts: all.slice(start, start + perPage),
      };
    }
  );
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostDTO | null> {
  return withStaticFallback(
    async () => {
      const row = await prisma.blogPost.findUnique({ where: { slug } });
      if (!row) return null;
      return {
        id: row.id,
        slug: row.slug,
        title: row.title,
        author: row.author,
        excerpt: row.excerpt,
        contentHtml: row.contentHtml,
        coverImage: row.coverImage,
        publishedAt: row.publishedAt.toISOString(),
      };
    },
    () => getStaticBlogPostsAll().find((p) => p.slug === slug) ?? null
  );
}

export async function getRelatedBlogPosts(
  excludeSlug: string,
  limit = 3
): Promise<BlogPostDTO[]> {
  return withStaticFallback(
    async () => {
      const rows = await prisma.blogPost.findMany({
        where: { slug: { not: excludeSlug } },
        orderBy: { publishedAt: "desc" },
        take: limit,
      });
      return rows.map((r) => ({
        id: r.id,
        slug: r.slug,
        title: r.title,
        author: r.author,
        excerpt: r.excerpt,
        contentHtml: r.contentHtml,
        coverImage: r.coverImage,
        publishedAt: r.publishedAt.toISOString(),
      }));
    },
    () =>
      getStaticBlogPostsAll()
        .filter((p) => p.slug !== excludeSlug)
        .slice(0, limit)
  );
}

export async function searchCatalog(query: string, sort = "relevance") {
  const trimmed = query.trim();
  if (!trimmed) {
    return { products: [], posts: [] };
  }

  return withStaticFallback(
    async () => {
      const [rawProducts, rawPosts] = await Promise.all([
        prisma.product.findMany({
          where: {
            status: "ACTIVE",
            OR: [
              { name: { contains: trimmed, mode: "insensitive" } },
              { sizeLabel: { contains: trimmed, mode: "insensitive" } },
              { descriptionHtml: { contains: trimmed, mode: "insensitive" } },
            ],
          },
          include: { variants: true },
          orderBy: { bestSellerRank: "asc" },
        }),
        prisma.blogPost.findMany({
          where: {
            OR: [
              { title: { contains: trimmed, mode: "insensitive" } },
              { excerpt: { contains: trimmed, mode: "insensitive" } },
            ],
          },
          orderBy: { publishedAt: "desc" },
          take: 8,
        }),
      ]);

      const products = sortProductsList(rawProducts.map(mapProduct), sort);
      const posts: BlogPostDTO[] = rawPosts.map((r) => ({
        id: r.id,
        slug: r.slug,
        title: r.title,
        author: r.author,
        excerpt: r.excerpt,
        contentHtml: r.contentHtml,
        coverImage: r.coverImage,
        publishedAt: r.publishedAt.toISOString(),
      }));

      return { products, posts };
    },
    () => {
      const q = trimmed.toLowerCase();
      const products = sortProductsList(
        PRODUCTS_SEED.filter(
          (p) =>
            p.name.toLowerCase().includes(q) ||
            p.sizeLabel.toLowerCase().includes(q) ||
            p.descriptionHtml.toLowerCase().includes(q)
        ).map(mapStaticProduct),
        sort
      );
      const posts = getStaticBlogPostsAll()
        .filter(
          (post) =>
            post.title.toLowerCase().includes(q) ||
            post.excerpt.toLowerCase().includes(q)
        )
        .slice(0, 8);
      return { products, posts };
    }
  );
}
