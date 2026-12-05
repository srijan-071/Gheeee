import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getCategoryBySlug } from "@/lib/catalog-queries";
import { ProductCard } from "@/components/product/ProductCard";
import { CollectionSortSelect } from "@/components/collection/CollectionSortSelect";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ sort?: string }>;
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
  searchParams,
}: CollectionPageProps) {
  const { slug } = await params;
  const sp = await searchParams;
  const sort = sp.sort ?? "best-selling";

  const category = await getCategoryBySlug(slug, sort);
  if (!category) notFound();

  const isEmptyUpcoming = category.products.length === 0;

  return (
    <div className="w-full bg-[#FBF7EF] min-h-[70vh]">
      {/* Heritage Courtyard Banners for Active Collections */}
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

      <section className="max-w-[1280px] mx-auto px-4 lg:px-8 py-9">
        {/* Heading + Sort Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E3DCCC]">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="text-[12px] text-[#5C6B65] mb-2 flex items-center gap-1.5"
            >
              <Link href="/" className="hover:text-[#00584B]">
                Home
              </Link>
              <span>/</span>
              <Link href="/collections" className="hover:text-[#00584B]">
                Collections
              </Link>
              <span>/</span>
              <span className="text-[#1C2B26] font-semibold">
                {category.name}
              </span>
            </nav>
            <h1 className="font-heading text-[32px] md:text-[42px] font-semibold text-[#1C2B26] leading-tight">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-[14px] text-[#5C6B65] mt-1 max-w-[660px]">
                {category.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
            <span className="text-[13px] font-semibold text-[#5C6B65]">
              {category.products.length}{" "}
              {category.products.length === 1 ? "product" : "products"}
            </span>
            {!isEmptyUpcoming && (
              <Suspense fallback={null}>
                <CollectionSortSelect currentSort={sort} />
              </Suspense>
            )}
          </div>
        </div>

        {/* Grid / Coming Soon */}
        {isEmptyUpcoming ? (
          <div className="my-12 rounded-[16px] bg-white border border-[#E7E1D5] p-10 text-center max-w-[640px] mx-auto space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#FFF8F0] border border-[#E3DCCC] text-[#E39A1F] text-[12px] font-bold uppercase tracking-wider">
              Coming Soon
            </span>
            <h2 className="font-heading text-[26px] font-semibold text-[#1C2B26]">
              {category.name} Collection Coming Soon
            </h2>
            <p className="text-[15px] text-[#5C6B65]">
              We are currently preparing our pure, traditional{" "}
              {category.name.toLowerCase()} range with strict farm-to-fork
              testing. Meanwhile, explore our Pure A2 Gir Cow Bilona Ghee packs.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link
                href="/collections/ghee"
                className="px-6 py-3 rounded-full bg-[#082617] hover:bg-[#00584B] text-white text-[14px] font-bold transition-colors"
              >
                Shop Pure A2 Ghee
              </Link>
              <Link
                href="/collections/all-products"
                className="px-6 py-3 rounded-full border border-[#082617] text-[#082617] text-[14px] font-bold hover:bg-black/5 transition-colors"
              >
                All Products
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {category.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                rankLabel={`#${product.bestSellerRank}`}
                showPopularity
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
