import type { Metadata } from "next";
import { Fraunces, Figtree, Poppins } from "next/font/google";
import { StoreProvider } from "@/context/StoreContext";
import { SITE_BRAND } from "@/data/site-content";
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

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Buy Pure A2 Gir Cow Bilona Ghee Online - Namo Narayana",
    template: "%s - Namo Narayana",
  },
  description:
    "Order 100% pure A2 Gir Cow Ghee hand-churned using traditional Bilona method. Lab tested with 90+ quality checks, free COD pan-India, farm fresh & preservative-free.",
  openGraph: {
    type: "website",
    siteName: "Namo Narayana",
    title: "Buy Pure A2 Gir Cow Bilona Ghee Online - Namo Narayana",
    description:
      "Traditional Bilona churned A2 Gir Cow Ghee from native Indian farms. 90+ quality checks, lab report in every pack.",
    images: [
      {
        url: SITE_BRAND.assets.heroBanner,
        width: 1725,
        height: 912,
        alt: "Namo Narayana Pure A2 Gir Cow Bilona Ghee",
      },
    ],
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
    url: siteUrl,
    logo: SITE_BRAND.assets.headerLogo,
    email: SITE_BRAND.email,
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
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/search?q={search_term_string}`,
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
