import type { Metadata } from "next";
import { SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata, getAbsoluteUrl } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Contact Us",
  description:
    "Reach Himani Foods Pvt. Ltd. (Namo Narayana) for batch lab reports, order support, or wholesale enquiries via WhatsApp, phone, or email.",
  path: "/pages/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Namo Narayana",
    url: getAbsoluteUrl("/pages/contact"),
    mainEntity: {
      "@type": "Organization",
      name: SITE_BRAND.name,
      legalName: SITE_BRAND.legalName,
      email: SITE_BRAND.email,
      telephone: SITE_BRAND.phones[0],
      address: {
        "@type": "PostalAddress",
        streetAddress: "Behal, Near Akta Furniture and Electronics",
        addressLocality: "Bhiwani",
        addressRegion: "Haryana",
        postalCode: "127028",
        addressCountry: "IN",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {children}
    </>
  );
}
