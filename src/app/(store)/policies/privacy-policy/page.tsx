import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/common/PolicyPageLayout";
import { SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Privacy Policy",
  description:
    "Read Namo Narayana Privacy Policy detailing how Himani Foods Pvt. Ltd. collects, uses, stores, and protects customer data.",
  path: "/policies/privacy-policy",
});

const SECTIONS = [
  {
    paragraphs: [
      'Namo Narayana operates this store and website, including all related information, content, features, tools, products and services, in order to provide you, the customer, with a curated shopping experience (the "Services").',
      "This Privacy Policy describes how we collect, use, and disclose your personal information when you visit, use, or make a purchase or other transaction using the Services or otherwise communicate with us.",
      "Please read this Privacy Policy carefully. By using and accessing any of the Services, you acknowledge that you have read this Privacy Policy and understand the collection, use, and disclosure of your information as described in this Privacy Policy.",
    ],
  },
  {
    heading: "Personal Information We Collect or Process",
    paragraphs: [
      "Contact details including your name, address, billing address, shipping address, phone number, and email address.",
      "Financial information including payment card details, transaction details, form of payment, and payment confirmation details.",
      "Account information including your email, password, preferences and settings.",
      "Transaction information including the items you view, put in your cart, add to your wishlist, or purchase, return, exchange or cancel and your past transactions.",
      "Communications with us including customer support inquiries, device information, and usage information.",
    ],
  },
  {
    heading: "Personal Information Sources",
    paragraphs: [
      "Directly from you when you create an account, place an order, or communicate with us.",
      "Automatically through the Services via essential cookies and session identifiers.",
      "From our service providers who enable fulfillment, shipping, payments, and analytics on our behalf.",
    ],
  },
  {
    heading: "How We Use & Disclose Personal Information",
    paragraphs: [
      "Provide, Tailor, and Improve the Services: We use your information to fulfill orders, arrange shipping, maintain your account, enable product reviews, and provide customer support.",
      "Security and Fraud Prevention: To authenticate accounts and maintain secure transactions.",
      "Legal Reasons: To comply with applicable Indian and international legal requirements.",
      "We only disclose information to fulfillment partners (such as courier and payment providers) necessary to deliver your orders.",
    ],
  },
  {
    heading: "Security, Children's Data & Your Rights",
    paragraphs: [
      "We take reasonable security precautions to protect your information, though no transmission over the internet is guaranteed to be 100% impenetrable.",
      "The Services are not intended for individuals under the age of majority.",
      "Depending on applicable law, you may request access to, correction of, or deletion of personal information we hold about you, and you can opt out of promotional emails at any time.",
    ],
  },
  {
    heading: "Contact",
    paragraphs: [
      `Should you have any questions about our privacy practices or this Privacy Policy, please call ${SITE_BRAND.phones[1]} or email us at ${SITE_BRAND.email}.`,
      "You may also contact us at: HIMANI FOODS PRIVATE LIMITED, Rohat (215), Sampla Sonipat Road, District Sonipat, 131403, Sonipat, HR, India.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return <PolicyPageLayout title="Privacy policy" sections={SECTIONS} />;
}
