"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { type ProductDTO, sortProductsList } from "@/lib/catalog-shared";
import { CollectionProductsView } from "@/components/collection/CollectionProductsView";

interface CollectionProductsClientProps {
  name: string;
  description: string | null;
  products: ProductDTO[];
}

export function CollectionProductsClient({
  name,
  description,
  products,
}: CollectionProductsClientProps) {
  const searchParams = useSearchParams();
  const sort = searchParams.get("sort") ?? "best-selling";
  const sortedProducts = sortProductsList(products, sort);

  return (
    <CollectionProductsView
      name={name}
      description={description}
      products={sortedProducts}
      sort={sort}
    />
  );
}
