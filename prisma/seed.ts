import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { CATEGORIES_SEED, PRODUCTS_SEED } from "../src/data/catalog";
import { TESTIMONIALS } from "../src/data/site-content";
import { loadBlogPostsFromFiles } from "../src/lib/atom-seed-helper";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Namo Narayana PostgreSQL database...");

  // 1. Seed Products & Variants
  const productBySlug = new Map<string, { id: string; variantId: string }>();

  for (const p of PRODUCTS_SEED) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        shopifyId: p.shopifyId,
        name: p.name,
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
        status: "ACTIVE",
      },
      create: {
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
        status: "ACTIVE",
      },
    });

    const variant = await prisma.productVariant.upsert({
      where: { sku: p.sku },
      update: {
        productId: product.id,
        shopifyVariantId: p.shopifyVariantId,
        name: "Size",
        value: p.sizeLabel,
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        stock: 250,
      },
      create: {
        productId: product.id,
        shopifyVariantId: p.shopifyVariantId,
        sku: p.sku,
        name: "Size",
        value: p.sizeLabel,
        price: p.price,
        compareAtPrice: p.compareAtPrice,
        stock: 250,
      },
    });

    productBySlug.set(p.slug, { id: product.id, variantId: variant.id });
  }

  // 2. Seed Categories & ProductCategory Links
  for (const cat of CATEGORIES_SEED) {
    const category = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {
        name: cat.name,
        description: cat.description,
        bannerImages: cat.bannerImages,
      },
      create: {
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        bannerImages: cat.bannerImages,
      },
    });

    for (let i = 0; i < cat.productSlugs.length; i++) {
      const slug = cat.productSlugs[i];
      const prod = productBySlug.get(slug);
      if (!prod) continue;
      await prisma.productCategory.upsert({
        where: {
          productId_categoryId: {
            productId: prod.id,
            categoryId: category.id,
          },
        },
        update: { position: i + 1 },
        create: {
          productId: prod.id,
          categoryId: category.id,
          position: i + 1,
        },
      });
    }
  }

  // 3. Seed Verified Buyer Reviews (only verified testimonials observed on site)
  const existingReviews = await prisma.review.count();
  if (existingReviews === 0) {
    const prod500 = productBySlug.get("pure-a2-gir-cow-ghee-500-ml");
    const prod1L = productBySlug.get("pure-desi-cow-ghee-1-litre");
    if (prod500) {
      await prisma.review.createMany({
        data: [
          {
            productId: prod500.id,
            authorName: TESTIMONIALS[0].name,
            rating: 5,
            title: TESTIMONIALS[0].headline,
            body: TESTIMONIALS[0].quote.replace(/^"|"$/g, ""),
            verifiedBuyer: true,
            isFeatured: true,
          },
          {
            productId: prod1L?.id ?? prod500.id,
            authorName: TESTIMONIALS[1].name,
            rating: 5,
            title: TESTIMONIALS[1].headline,
            body: TESTIMONIALS[1].quote.replace(/^"|"$/g, ""),
            verifiedBuyer: true,
            isFeatured: true,
          },
          {
            productId: prod500.id,
            authorName: TESTIMONIALS[2].name,
            rating: 5,
            title: TESTIMONIALS[2].headline,
            body: TESTIMONIALS[2].quote.replace(/^"|"$/g, ""),
            verifiedBuyer: true,
            isFeatured: true,
          },
        ],
      });
    }
  }

  // 4. Seed All 16 Verbatim Blog Posts from blogs.atom + articles-sitemap.xml
  const blogPosts = loadBlogPostsFromFiles(path.join(process.cwd(), "prisma"));
  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        author: post.author,
        excerpt: post.excerpt,
        contentHtml: post.contentHtml,
        coverImage: post.coverImage,
        publishedAt: post.publishedAt,
      },
      create: {
        slug: post.slug,
        title: post.title,
        author: post.author,
        excerpt: post.excerpt,
        contentHtml: post.contentHtml,
        coverImage: post.coverImage,
        publishedAt: post.publishedAt,
      },
    });
  }

  // 5. Seed Test Store Coupon Code
  await prisma.coupon.upsert({
    where: { code: "PURE10" },
    update: {
      description: "10% off test store coupon",
      discountType: "PERCENT",
      discountValue: 10,
      minOrderAmount: 499,
      isActive: true,
    },
    create: {
      code: "PURE10",
      description: "10% off test store coupon",
      discountType: "PERCENT",
      discountValue: 10,
      minOrderAmount: 499,
      isActive: true,
    },
  });

  console.log(
    `Seeded ${PRODUCTS_SEED.length} products, ${CATEGORIES_SEED.length} collections, ${blogPosts.length} blog articles.`
  );
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
