import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/common/PolicyPageLayout";
import { SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Terms of Service",
  description:
    "Review the Terms of Service governing orders, billing, and use of the Namo Narayana (Himani Foods Pvt. Ltd.) storefront.",
  path: "/policies/terms-of-service",
});

const SECTIONS = [
  {
    paragraphs: [
      'Welcome to Namo Narayana! The terms "we", "us" and "our" refer to Namo Narayana (operated by Himani Foods Private Limited). By visiting, interacting with or using our Services, you agree to be bound by these Terms of Service and our Privacy Policy.',
    ],
  },
  {
    heading: "Section 1 - Access and Account",
    paragraphs: [
      "By agreeing to these Terms of Service, you represent that you are at least the age of majority in your jurisdiction of residence. You represent that all information provided during checkout or account registration is accurate, current, and complete, and you are responsible for maintaining the security of your account credentials.",
    ],
  },
  {
    heading: "Section 2 - Our Products",
    paragraphs: [
      "We make every effort to represent our products accurately. Natural Bilona ghee grain (danedar texture) and golden shade can vary slightly by season and batch. All product descriptions and availability are subject to change at any time.",
    ],
  },
  {
    heading: "Section 3 - Orders & Billing",
    paragraphs: [
      "When you place an order, you are making an offer to purchase. Purchases are for personal or household use and not for unauthorized commercial resale. Return or replacement requests are governed by our Refund Policy.",
    ],
  },
  {
    heading: "Section 4 - Shipping and Delivery",
    paragraphs: [
      "All delivery timelines are estimates. Once handed over to our logistics partner, delivery speed may vary by region and weather conditions as described in our Shipping Policy.",
    ],
  },
  {
    heading: "Section 5 - Intellectual Property & Acceptable Use",
    paragraphs: [
      "All trademarks, logos, packaging imagery, product descriptions, and content on this site belong to Namo Narayana / Himani Foods Private Limited. You may access and use this website strictly for lawful, personal shopping purposes.",
    ],
  },
  {
    heading: "Section 6 - Disclaimer of Warranties & Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by applicable Indian law, the Services and products are provided on an 'as is' and 'as available' basis, and Namo Narayana shall not be liable for indirect, incidental, or consequential damages arising from use of the website.",
    ],
  },
  {
    heading: "Section 7 - Contact Information",
    paragraphs: [
      `Questions about the Terms of Service should be sent to us at ${SITE_BRAND.email}.`,
      `${SITE_BRAND.legalName} · ${SITE_BRAND.address} · Phone: ${SITE_BRAND.phones[0]} · FSSAI: ${SITE_BRAND.fssai} · GSTIN: ${SITE_BRAND.gstin}`,
    ],
  },
];

export default function TermsOfServicePage() {
  return <PolicyPageLayout title="Terms of service" sections={SECTIONS} />;
}
