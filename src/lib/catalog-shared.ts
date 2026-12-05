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
