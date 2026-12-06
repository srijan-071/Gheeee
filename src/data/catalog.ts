export interface StaticProductSeed {
  shopifyId: string;
  shopifyVariantId: string;
  sku: string;
  name: string;
  slug: string;
  sizeLabel: string;
  descriptionHtml: string;
  highlights: string[];
  price: number;
  compareAtPrice: number;
  discountPercent: number;
  unitPriceLabel: string;
  packBadge?: string;
  bestSellerRank: number;
  rating: number;
  reviewCount: number;
  images: string[];
  videoUrl?: string;
  videoThumbUrl?: string;
}

export interface StaticCategorySeed {
  name: string;
  slug: string;
  description: string;
  bannerImages: string[];
  productSlugs: string[];
}

const SHARED_HIGHLIGHTS = [
  "100% Pure Indigenous Gir Cow A2 Milk",
  "Earthen-Pot Curd & Wooden Bilona Churned",
  "90+ Lab Purity Checks · Zero Preservatives",
  "12-Month Ambient Shelf Life · FSSAI Licensed",
];

export const PRODUCTS_SEED: StaticProductSeed[] = [
  {
    shopifyId: "10317099958440",
    shopifyVariantId: "56066611871912",
    sku: "NMO-GHEE-500ml",
    name: "Pure A2 Gir Cow Ghee 500 ml",
    slug: "pure-a2-gir-cow-ghee-500-ml",
    sizeLabel: "500 ml",
    descriptionHtml: `<p><strong>Namo Narayana Pure A2 Gir Cow Ghee (500 ml)</strong> is our #1 customer starter pack, sealed in an easy-to-handle glass jar for first-time tasters, smaller households, and daily Ayurvedic or pooja rituals.</p><p>Prepared from whole A2 milk of indigenous Gir cows—naturally set into curd in earthen pots, hand-churned with a traditional wooden bilona, and slow-simmered to preserve its golden danedar grain and Vitamin A, D, E, and K richness. Verified across 90+ accredited quality checks under FSSAI Licence 20826020001243.</p>`,
    highlights: SHARED_HIGHLIGHTS,
    price: 1249,
    compareAtPrice: 1749,
    discountPercent: 28,
    unitPriceLabel: "Rs. 2,498/L",
    bestSellerRank: 1,
    rating: 4.78,
    reviewCount: 102,
    images: [
      "https://namonarayana.com/cdn/shop/files/500_ML_c498d827-b4fd-42f8-bbf1-fb7f309f7751.webp?v=1792494888",
      "https://namonarayana.com/cdn/shop/files/500ml-a2_7c9667ae-3333-44e8-947e-2667195039f2.webp?v=1793082701",
      "https://namonarayana.com/cdn/shop/files/a2-500ml_e8bf8d13-51bc-438e-b34d-fff20a19f489.webp?v=1793082742",
      "https://namonarayana.com/cdn/shop/files/IMG-20260728-WA0131_jpg_09e8c8ef-aa7b-41fd-b3e6-551c94fc5580.webp?v=1793082755",
      "https://namonarayana.com/cdn/shop/files/WhatsAppImage2026-09-28at18.webp?v=1793082687",
      "https://namonarayana.com/cdn/shop/files/500ml-a2-1_c3364d1b-c53d-487a-92fa-72f289a79969.webp?v=1793082728",
      "https://namonarayana.com/cdn/shop/files/500ml-a2-2_bd14935b-6a19-434c-b83a-3b1a4a691be0.webp?v=1793082714",
    ],
  },
  {
    shopifyId: "9545153446056",
    shopifyVariantId: "55812012572840",
    sku: "NMO-GHEE-1L",
    name: "Pure A2 Gir Cow Ghee 1 Litre",
    slug: "pure-desi-cow-ghee-1-litre",
    sizeLabel: "1 Litre",
    descriptionHtml: `<p><strong>Namo Narayana Pure A2 Gir Cow Ghee (1 Litre)</strong> is our signature everyday family jar—dressed in a traditional festive cloth potli and brass bell, rated 4.9/5 across 1,687 customer reviews, and priced at Rs. 2,350/L (5% per-litre savings).</p><p>Crafted strictly from cultured Gir cow A2 curd via wooden bilona hand-churning with zero cream shortcuts, zero additives, and natural Vitamins A, D, E, and K. Stays aromatic at room temperature for up to 12 months while supporting daily tadka, rotis, dal, sweets, and pooja lamps.</p>`,
    highlights: SHARED_HIGHLIGHTS,
    price: 2350,
    compareAtPrice: 3499,
    discountPercent: 32,
    unitPriceLabel: "Rs. 2,350/L · save 5%/L",
    bestSellerRank: 2,
    rating: 4.9,
    reviewCount: 1687,
    images: [
      "https://namonarayana.com/cdn/shop/files/1_Litre_1.webp?v=1792494733",
      "https://namonarayana.com/cdn/shop/files/4_jpg_7ae1f462-43e7-4a48-b169-2f632af1e706.webp?v=1785769832",
      "https://namonarayana.com/cdn/shop/files/IMG-20260728-WA0121_jpg.webp?v=1785769502",
      "https://namonarayana.com/cdn/shop/files/IMG-20260728-WA0131_jpg_b04570c5-92c7-4348-90a9-11972108ad9b.webp?v=1785769477",
      "https://namonarayana.com/cdn/shop/files/5_jpg_b47e45c2-a1e1-4cd5-9de3-5f4f689abfd9.webp?v=1785769844",
      "https://namonarayana.com/cdn/shop/files/2_jpg_955716ab-fc20-478e-b3b3-485f4ad8ffcd.webp?v=1785769857",
      "https://namonarayana.com/cdn/shop/files/3_jpg_fd2e607e-a84e-4712-9a33-85099d813ec2.webp?v=1785769870",
    ],
    videoUrl:
      "https://namonarayana.com/cdn/shop/videos/c/vp/e60e9e9216384286ad7445ea474c6420/e60e9e9216384286ad7445ea474c6420.HD-1080p-7.2Mbps-90130411.mp4?v=0",
    videoThumbUrl:
      "https://namonarayana.com/cdn/shop/files/preview_images/e60e9e9216384286ad7445ea474c6420.thumbnail.0000000000.jpg?v=1785253682&width=200",
  },
  {
    shopifyId: "9545146237096",
    shopifyVariantId: "55811997728936",
    sku: "NN-GHEE-2.5L",
    name: "Pure A2 Gir Cow Ghee 2.5 Litre",
    slug: "pure-desi-cow-ghee-2-5-litre",
    sizeLabel: "2.5 Litre",
    descriptionHtml: `<p><strong>Namo Narayana Pure A2 Gir Cow Ghee (2.5 Litre)</strong> comes in a sturdy food-grade metal canister with a carry handle—ideal for active family kitchens seeking pantry value at Rs. 2,220/L (save 11%/L compared to the 500 ml pack).</p><p>Slow-churned in small batches from cultured Gir cow A2 curd without preservatives or artificial essence, every canister passes 90+ accredited purity tests (FSSAI 20826020001243) and keeps fresh for up to 12 months in cool, dry storage.</p>`,
    highlights: SHARED_HIGHLIGHTS,
    price: 5550,
    compareAtPrice: 8749,
    discountPercent: 36,
    unitPriceLabel: "Rs. 2,220/L · save 11%/L",
    bestSellerRank: 3,
    rating: 4.89,
    reviewCount: 1105,
    images: [
      "https://namonarayana.com/cdn/shop/files/2.5Litre.webp?v=1792494849",
      "https://namonarayana.com/cdn/shop/files/Elvish_slide_0c3c0634-88ac-4bd7-90a3-da171865234d.webp?v=1785769896",
      "https://namonarayana.com/cdn/shop/files/1-2p5.webp?v=1785769489",
      "https://namonarayana.com/cdn/shop/files/IMG-20260728-WA0131_jpg_546457d9-6203-43ba-9d53-f78262775e32.webp?v=1785769464",
      "https://namonarayana.com/cdn/shop/files/2-2p5_jpg.webp?v=1785769909",
      "https://namonarayana.com/cdn/shop/files/3-2p5_jpg.webp?v=1785769922",
    ],
  },
  {
    shopifyId: "9545149055144",
    shopifyVariantId: "55812002971816",
    sku: "NN-GHEE-5L",
    name: "Pure A2 Gir Cow Ghee 5 Litre",
    slug: "pure-desi-cow-ghee-5-litre",
    sizeLabel: "5 Litre",
    descriptionHtml: `<p><strong>Namo Narayana Pure A2 Gir Cow Ghee (5 Litre — Best Value)</strong> delivers our lowest cost per litre at Rs. 2,100/L (save 15%/L, 39% off MRP), sealed inside a durable handle canister built for large households, festive mithai making, and traditional kitchens.</p><p>Each 5 Litre batch is made exclusively from indigenous Gir cow A2 milk fermented into earthen-pot curd, hand-churned by wooden bilona, and slow-cooked for rich aroma and Vitamins A, D, E, and K—lab verified across 90+ checks with Free COD Pan India.</p>`,
    highlights: SHARED_HIGHLIGHTS,
    price: 10500,
    compareAtPrice: 17499,
    discountPercent: 39,
    unitPriceLabel: "Rs. 2,100/L · save 15%/L",
    packBadge: "BEST VALUE",
    bestSellerRank: 4,
    rating: 4.9,
    reviewCount: 759,
    images: [
      "https://namonarayana.com/cdn/shop/files/5_Litre_3.webp?v=1792494831",
      "https://namonarayana.com/cdn/shop/files/Elvish_slide.webp?v=1785769412",
      "https://namonarayana.com/cdn/shop/files/1-5L.webp?v=1785769515",
      "https://namonarayana.com/cdn/shop/files/IMG-20260728-WA0131_jpg.webp?v=1785769438",
      "https://namonarayana.com/cdn/shop/files/2-5L_jpg.webp?v=1785769426",
      "https://namonarayana.com/cdn/shop/files/3-5L_jpg.webp?v=1785769451",
    ],
  },
];

const COLLECTION_BANNERS = [
  "https://namonarayana.com/cdn/shop/files/Sunlit_Heritage_Dairy_Courtyard.webp?v=1794824118&width=1500",
  "https://namonarayana.com/cdn/shop/files/Heritage_Courtyard_Butter_Churning.webp?v=1794824148&width=1500",
];

const ALL_GHEE_SLUGS = PRODUCTS_SEED.map((p) => p.slug);

export const CATEGORIES_SEED: StaticCategorySeed[] = [
  {
    name: "All Products",
    slug: "all-products",
    description:
      "Shop our complete range of 100% pure A2 Gir Cow Bilona Ghee packs—from 500 ml starter jars to 5 Litre family canisters.",
    bannerImages: COLLECTION_BANNERS,
    productSlugs: ALL_GHEE_SLUGS,
  },
  {
    name: "All Products",
    slug: "all",
    description:
      "Shop our complete range of 100% pure A2 Gir Cow Bilona Ghee packs crafted in small batches on indigenous Indian farms.",
    bannerImages: COLLECTION_BANNERS,
    productSlugs: ALL_GHEE_SLUGS,
  },
  {
    name: "Ghee",
    slug: "ghee",
    description:
      "Hand-churned pure A2 Gir Cow Bilona Ghee made from earthen-pot cultured curd and slow-simmered in small batches.",
    bannerImages: COLLECTION_BANNERS,
    productSlugs: ALL_GHEE_SLUGS,
  },
  {
    name: "Home page",
    slug: "frontpage",
    description:
      "Customer-favourite A2 Gir Cow Bilona Ghee jars and bulk packs verified across 90+ quality checks.",
    bannerImages: COLLECTION_BANNERS,
    productSlugs: ALL_GHEE_SLUGS,
  },
  {
    name: "Pure Ghee & Honey",
    slug: "pure-ghee-honey",
    description:
      "Pure traditional pantry staples crafted slowly in small farm batches with zero preservatives.",
    bannerImages: COLLECTION_BANNERS,
    productSlugs: ALL_GHEE_SLUGS,
  },
  {
    name: "Oils",
    slug: "oils",
    description: "Cold-pressed pure heritage oils — Coming Soon.",
    bannerImages: [],
    productSlugs: [],
  },
  {
    name: "Flours",
    slug: "flours",
    description: "Stone-ground heirloom grain flours — Coming Soon.",
    bannerImages: [],
    productSlugs: [],
  },
  {
    name: "Honey",
    slug: "honey",
    description: "Raw, unprocessed forest honey — Coming Soon.",
    bannerImages: [],
    productSlugs: [],
  },
  {
    name: "Natural Sweeteners",
    slug: "natural-sweeteners",
    description: "Traditional jaggery and natural unrefined sweeteners — Coming Soon.",
    bannerImages: [],
    productSlugs: [],
  },
  {
    name: "Organic Oils",
    slug: "organic-oils",
    description: "Small-batch wood-pressed organic oils — Coming Soon.",
    bannerImages: [],
    productSlugs: [],
  },
];
