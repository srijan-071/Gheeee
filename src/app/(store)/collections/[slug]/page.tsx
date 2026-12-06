import React, { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES_SEED } from "@/data/catalog";
import { getAllCategories, getCategoryBySlug } from "@/lib/catalog-queries";
import { buildRouteMetadata, getAbsoluteUrl } from "@/lib/seo";
import { CollectionProductsClient } from "@/components/collection/CollectionProductsClient";
import { CollectionProductsView } from "@/components/collection/CollectionProductsView";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

const BANNER_ALTS = [
  "Sunlit heritage Indian dairy courtyard with clay fermentation vessel, wooden Bilona churner, and brass pot of freshly separated butter",
  "Traditional sunlit courtyard setting for Namo Narayana hand-churned A2 Bilona Ghee preparation",
];

function resolveCanonicalCollectionPath(slug: string): string {
  if (slug === "all" || slug === "frontpage") {
    return "/collections/all-products";
  }
  return `/collections/${slug}`;
}

export async function generateStaticParams() {
  try {
    const categories = await getAllCategories();
    if (categories.length > 0) {
      return categories.map((c) => ({ slug: c.slug }));
    }
  } catch {
    // Fallback cleanly to static seed categories when DB isn't active
  }
  return CATEGORIES_SEED.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) return { title: "Collection Not Found" };

  return buildRouteMetadata({
    title: `${cat.name} Collection`,
    description:
      cat.description ??
      `Shop ${cat.name} at Namo Narayana — 100% pure farm-fresh A2 Gir Cow Bilona Ghee.`,
    path: resolveCanonicalCollectionPath(slug),
    imageUrl: cat.products[0]?.images[0] ?? cat.bannerImages[0],
    imageAlt: `${cat.name} — Namo Narayana Pure A2 Gir Cow Bilona Ghee`,
  });
}

export default async function CollectionSlugPage({
  params,
}: CollectionPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug, "best-selling");
  if (!category) notFound();

  const collectionUrl = getAbsoluteUrl(resolveCanonicalCollectionPath(slug));

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: category.name,
    description: category.description ?? undefined,
    url: collectionUrl,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: category.products.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: getAbsoluteUrl(`/products/${p.slug}`),
        name: p.name,
      })),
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
        item: getAbsoluteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Collections",
        item: getAbsoluteUrl("/collections"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: collectionUrl,
      },
    ],
  };

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {category.bannerImages.length > 0 && (
        <section className="max-w-[1440px] mx-auto px-4 lg:px-8 pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {category.bannerImages.map((bannerUrl, i) => (
              <div
                key={bannerUrl}
                className="aspect-[16/9] rounded-[14px] overflow-hidden border border-[#E7E1D5] bg-white"
              >
                <Image
                  src={bannerUrl}
                  alt={BANNER_ALTS[i] ?? `${category.name} heritage courtyard banner ${i + 1}`}
                  width={1500}
                  height={750}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={i === 0}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <Suspense
        fallback={
          <CollectionProductsView
            name={category.name}
            description={category.description}
            products={category.products}
            sort="best-selling"
          />
        }
      >
        <CollectionProductsClient
          name={category.name}
          description={category.description}
          products={category.products}
        />
      </Suspense>
    </div>
  );
}
