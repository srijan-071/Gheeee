import type { Metadata } from "next";
import { Fraunces, Figtree, Poppins } from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import { SITE_BRAND } from "@/data/site-content";
import { getAbsoluteUrl, getSiteUrl } from "@/lib/seo";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-fraunces",
  display: "swap",
});

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-figtree",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(`${siteUrl}/`),
  title: {
    default: "Buy Pure A2 Gir Cow Bilona Ghee Online - Namo Narayana",
    template: "%s - Namo Narayana",
  },
  description:
    "Order 100% pure A2 Gir Cow Bilona Ghee crafted from cultured earthen-pot curd. Batch tested across 90+ lab parameters with Free COD Pan India.",
  openGraph: {
    type: "website",
    siteName: SITE_BRAND.name,
    url: getAbsoluteUrl("/"),
    title: "Buy Pure A2 Gir Cow Bilona Ghee Online - Namo Narayana",
    description:
      "Traditional Bilona churned A2 Gir Cow Ghee from native Indian farms. 90+ quality checks and downloadable batch lab reports.",
    images: [
      {
        url: SITE_BRAND.assets.heroBanner,
        width: 1725,
        height: 912,
        alt: "Namo Narayana Pure A2 Gir Cow Bilona Ghee banner",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Buy Pure A2 Gir Cow Bilona Ghee Online - Namo Narayana",
    description:
      "Traditional Bilona churned A2 Gir Cow Ghee from native Indian farms with 90+ lab checks.",
    images: [SITE_BRAND.assets.heroBanner],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_BRAND.name,
    legalName: SITE_BRAND.legalName,
    url: getAbsoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: SITE_BRAND.assets.headerLogo,
    },
    email: SITE_BRAND.email,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_BRAND.phones[0],
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
    sameAs: [
      SITE_BRAND.social.instagram,
      SITE_BRAND.social.facebook,
      SITE_BRAND.social.youtube,
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_BRAND.name,
    url: getAbsoluteUrl("/"),
    potentialAction: {
      "@type": "SearchAction",
      target: `${getAbsoluteUrl("/search")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${figtree.variable} ${poppins.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-white text-[#242424] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
