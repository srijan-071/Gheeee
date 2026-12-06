import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PRODUCTS_SEED } from "@/data/catalog";
import { PDP_FAQS, SITE_BRAND } from "@/data/site-content";
import {
  getAllProductsSorted,
  getProductBySlug,
  getProductReviews,
} from "@/lib/catalog-queries";
import {
  buildRouteMetadata,
  getAbsoluteUrl,
  getProductGalleryAlt,
} from "@/lib/seo";
import { ProductDetailView } from "@/components/product/ProductDetailView";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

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

  return buildRouteMetadata({
    title: `${product.name} — Pure Bilona Ghee (${product.discountPercent}% Off)`,
    description: `Order ${product.name} at Rs. ${product.price} (${product.unitPriceLabel}, save ${product.discountPercent}%). Hand-churned A2 Gir cow Bilona ghee tested across 90+ quality checks with Free COD.`,
    path: `/products/${product.slug}`,
    imageUrl: product.images[0],
    imageAlt: getProductGalleryAlt(product.name, product.sizeLabel, 0),
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [allPacks, reviews] = await Promise.all([
    getAllProductsSorted("best-selling"),
    getProductReviews(product.id),
  ]);

  const productUrl = getAbsoluteUrl(`/products/${product.slug}`);

  const productJsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images,
    description: `Namo Narayana ${product.name} (${product.unitPriceLabel}) — crafted from whole A2 milk of indigenous Gir cows using earthen-pot curd and wooden Bilona hand-churning, tested across 90+ accredited purity parameters.`,
    sku: product.sku,
    brand: {
      "@type": "Brand",
      name: SITE_BRAND.name,
    },
    offers: {
      "@type": "Offer",
      url: productUrl,
      priceCurrency: "INR",
      price: product.price.toFixed(2),
      itemCondition: "https://schema.org/NewCondition",
      availability:
        product.stock > 0
          ? "https://schema.org/InStock"
          : "https://schema.org/OutOfStock",
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: "0.00",
          currency: "INR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "IN",
        },
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount,
    },
    ...(reviews.length > 0
      ? {
          review: reviews.slice(0, 3).map((rev) => ({
            "@type": "Review",
            author: { "@type": "Person", name: rev.authorName },
            datePublished: rev.createdAt.split("T")[0],
            name: rev.title,
            reviewBody: rev.body,
            reviewRating: {
              "@type": "Rating",
              ratingValue: rev.rating,
              bestRating: 5,
              worstRating: 1,
            },
          })),
        }
      : {}),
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
        name: "Ghee",
        item: getAbsoluteUrl("/collections/ghee"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: productUrl,
      },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: PDP_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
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
