import type { Metadata } from "next";
import { SITE_BRAND } from "@/data/site-content";

const DEFAULT_SITE_URL = "http://localhost:3000";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? DEFAULT_SITE_URL;
  return raw.replace(/\/+$/, "");
}

export function isStaticExportBuild(): boolean {
  return process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";
}

/**
 * Resolves a route path (e.g. "/collections/ghee") into an accurate full URL,
 * preserving subpaths such as "/Gheeee" on GitHub Pages without WHATWG root stripping
 * and matching Next.js `trailingSlash: true` during static export.
 */
export function getAbsoluteUrl(routePath = "/"): string {
  const base = getSiteUrl();
  const normalized = routePath.startsWith("/") ? routePath : `/${routePath}`;

  if (normalized === "/") {
    return `${base}/`;
  }

  const [pathname, search] = normalized.split("?");
  const isFilePath = /\.[a-z0-9]+$/i.test(pathname);
  const formattedPath =
    isStaticExportBuild() && !isFilePath && !pathname.endsWith("/")
      ? `${pathname}/`
      : pathname;

  return search ? `${base}${formattedPath}?${search}` : `${base}${formattedPath}`;
}

export function buildRouteMetadata(options: {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
  imageUrl?: string;
  imageAlt?: string;
  type?: "website" | "article";
}): Metadata {
  const canonicalUrl = getAbsoluteUrl(options.path);
  const ogImage = options.imageUrl ?? SITE_BRAND.assets.heroBanner;
  const ogAlt = options.imageAlt ?? `${SITE_BRAND.name} Pure A2 Gir Cow Bilona Ghee`;

  return {
    title: options.title,
    description: options.description,
    ...(options.noIndex
      ? { robots: { index: false, follow: false } }
      : { alternates: { canonical: canonicalUrl } }),
    openGraph: {
      type: options.type ?? "website",
      siteName: SITE_BRAND.name,
      url: canonicalUrl,
      title: `${options.title} - ${SITE_BRAND.name}`,
      description: options.description,
      images: [{ url: ogImage, alt: ogAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${options.title} - ${SITE_BRAND.name}`,
      description: options.description,
      images: [ogImage],
    },
  };
}

/**
 * Generates gallery-angle-specific alt descriptions from verified product metadata.
 */
export function getProductGalleryAlt(
  productName: string,
  sizeLabel: string,
  index: number
): string {
  const isGlassJar = sizeLabel === "500 ml" || sizeLabel === "1 Litre";
  const container =
    sizeLabel === "1 Litre"
      ? "traditional glass jar with festive potli cover"
      : isGlassJar
      ? "sealed glass jar"
      : "food-grade stainless canister with handle";

  const angleNotes = [
    `${productName} ${container} on a wooden serving board with a bowl of golden ghee`,
    `Namo Narayana ${sizeLabel} Pure A2 Bilona Ghee authenticity & farm-fresh benefits overview`,
    `${productName} traditional earthen-pot curd & slow-churned Bilona craft visual`,
    `Namo Narayana ${sizeLabel} A2 Gir Cow Ghee batch-tested quality highlights`,
    `Key wellness benefits of Namo Narayana ${productName} for cooking and daily nutrition`,
    `${productName} packaging craftsmanship and purity promise`,
    `Serving suggestion and rich danedar texture of Namo Narayana ${productName}`,
  ];

  return (
    angleNotes[index] ??
    `${productName} (${sizeLabel}) — view ${index + 1}`
  );
}
