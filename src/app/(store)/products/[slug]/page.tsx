import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS_SEED } from "@/data/catalog";
import {
  getAllProductsSorted,
  getProductBySlug,
  getProductReviews,
} from "@/lib/catalog-queries";
import { ProductDetailView } from "@/components/product/ProductDetailView";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export async function generateStaticParams() {
  try {
    const products = await getAllProductsSorted("best-selling");
    if (products.length > 0) {
      return products.map((p) => ({ slug: p.slug }));
    }
  } catch {
    // Fallback cleanly to static seed SKUs
  }
  return PRODUCTS_SEED.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: `${product.name}`,
    description: `${product.name} — 100% Pure A2 Gir Cow Bilona Ghee made using traditional hand-churned Bilona method. Free COD pan India.`,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: product.name,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [allPacks, reviews] = await Promise.all([
    getAllProductsSorted("best-selling"),
    getProductReviews(product.id),
  ]);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description:
      "100% Pure Desi Cow Ghee made using traditional bilona method. No additives, no preservatives.",
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: "Namo Narayana",
    },
    offers: {
      "@type": "Offer",
      url: `${siteUrl}/products/${product.slug}`,
      priceCurrency: "INR",
      price: product.price.toFixed(2),
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${siteUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ghee",
        item: `${siteUrl}/collections/ghee`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${siteUrl}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <ProductDetailView
        key={product.id}
        product={product}
        allPacks={allPacks}
        initialReviews={reviews}
      />
    </>
  );
}
