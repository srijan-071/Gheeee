import { prisma } from "./prisma";

export interface ProductDTO {
  id: string;
  shopifyId: string | null;
  name: string;
  slug: string;
  sizeLabel: string;
  descriptionHtml: string;
  highlights: string[];
  price: number;
  compareAtPrice: number;
  discountPercent: number;
  unitPriceLabel: string;
  packBadge: string | null;
  bestSellerRank: number;
  rating: number;
  reviewCount: number;
  images: string[];
  videoUrl: string | null;
  videoThumbUrl: string | null;
  defaultVariantId: string;
  sku: string;
  stock: number;
}

export interface CategoryDTO {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  bannerImages: string[];
  products: ProductDTO[];
}

export interface BlogPostDTO {
  id: string;
  slug: string;
  title: string;
  author: string;
  excerpt: string;
  contentHtml: string;
  coverImage: string;
  publishedAt: string;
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

export async function getAllProductsSorted(sort = "best-selling"): Promise<ProductDTO[]> {
  const rows = await prisma.product.findMany({
    where: { status: "ACTIVE" },
    include: { variants: true },
    orderBy: { bestSellerRank: "asc" },
  });
  const list = rows.map(mapProduct);
  return sortProductsList(list, sort);
}

export function sortProductsList(list: ProductDTO[], sort: string): ProductDTO[] {
  const copy = [...list];
  switch (sort) {
    case "title-ascending":
      return copy.sort((a, b) => a.name.localeCompare(b.name));
    case "title-descending":
      return copy.sort((a, b) => b.name.localeCompare(a.name));
    case "price-ascending":
      return copy.sort((a, b) => a.price - b.price);
    case "price-descending":
      return copy.sort((a, b) => b.price - a.price);
    case "best-selling":
    case "manual":
    default:
      return copy.sort((a, b) => a.bestSellerRank - b.bestSellerRank);
  }
}

export async function getProductBySlug(slug: string): Promise<ProductDTO | null> {
  const row = await prisma.product.findUnique({
    where: { slug },
    include: { variants: true },
  });
  return row ? mapProduct(row) : null;
}

export async function getAllCategories(): Promise<CategoryDTO[]> {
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
}

export async function getCategoryBySlug(
  slug: string,
  sort = "best-selling"
): Promise<CategoryDTO | null> {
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
}

export async function getProductReviews(productId: string) {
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
}

export async function getBlogPosts(page = 1, perPage = 12) {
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
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPostDTO | null> {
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
}

export async function getRelatedBlogPosts(excludeSlug: string, limit = 3): Promise<BlogPostDTO[]> {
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
}

export async function searchCatalog(query: string, sort = "relevance") {
  const trimmed = query.trim();
  if (!trimmed) {
    return { products: [], posts: [] };
  }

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
}
