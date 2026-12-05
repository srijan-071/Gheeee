import React, { Suspense } from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CATEGORIES_SEED } from "@/data/catalog";
import { getAllCategories, getCategoryBySlug } from "@/lib/catalog-queries";
import { CollectionProductsClient } from "@/components/collection/CollectionProductsClient";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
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

  return {
    title: cat.name,
    description:
      cat.description ??
      `Shop ${cat.name} at Namo Narayana — 100% pure farm-fresh A2 Gir Cow Bilona Ghee.`,
    alternates: { canonical: `/collections/${slug}` },
  };
}

export default async function CollectionSlugPage({
  params,
}: CollectionPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug, "best-selling");
  if (!category) notFound();

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh]">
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
                  alt={`${category.name} heritage banner ${i + 1}`}
                  width={1500}
                  height={750}
                  priority={i === 0}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      <Suspense fallback={null}>
        <CollectionProductsClient
          name={category.name}
          description={category.description}
          products={category.products}
        />
      </Suspense>
    </div>
  );
}
