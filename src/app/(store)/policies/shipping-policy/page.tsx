import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/common/PolicyPageLayout";
import { SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Shipping & Delivery Policy",
  description:
    "Namo Narayana ships within 24-48 working hours across India via Delhivery & Xpressbees (3-7 working days) with Free Cash on Delivery.",
  path: "/policies/shipping-policy",
});

const SECTIONS = [
  {
    heading: "Our Promise to You",
    paragraphs: [
      "We make Pure A2 Gir Cow Bilona Ghee the traditional way — hand-churned, slow-cooked, with nothing added.",
      "If anything about your order is not right, tell us and we will fix it. That is the whole policy in one line; everything below is just the detail.",
    ],
  },
  {
    heading: "Shipping",
    paragraphs: [
      "Orders are dispatched within 24–48 working hours of confirmation.",
      "Delivery usually takes 3–7 working days, depending on your location.",
      "We ship through Delhivery and Xpressbees.",
      "Your tracking number is sent on WhatsApp and email as soon as the parcel leaves us.",
      "If your pincode is not serviceable, we will cancel and refund your order in full, and offer to deliver to an alternate address.",
      'Please note: your parcel may show "Himani Farm Food" or "Himani Foods" on the label instead of Namo Narayana. This is our registered company name — it is the correct parcel. Please accept it without concern.',
    ],
  },
  {
    heading: "Cash on Delivery",
    paragraphs: [
      "Cash on Delivery is available on eligible pincodes.",
      "We may call you to confirm your order before dispatch. Please do take the call — it helps us reach you correctly.",
      "Please keep the exact amount ready at delivery. If we cannot reach you after two attempts, your order may be placed on hold.",
    ],
  },
  {
    heading: "Cancellation",
    paragraphs: [
      "Before dispatch: cancel any time, free of charge. Prepaid refunds are initiated within 24 hours.",
      "After dispatch: the parcel is already with our shipment partner, so cancellation is not guaranteed. You may simply refuse the parcel at delivery and it will return to us — your refund follows automatically for prepaid orders.",
    ],
  },
  {
    heading: "If Something Is Wrong With Your Order",
    paragraphs: [
      "We will replace it free or refund you in full if: the product arrives damaged, leaking, or with a broken seal; the wrong product or variant was delivered; an item is missing from your parcel; the product is genuinely spoiled or defective; or your shipment is lost in transit.",
      "Please tell us within 48 hours of delivery, along with a photo of the outer box, a photo of the shipping label, and a photo of the product. An unboxing video is not compulsory, but it helps us approve your claim much faster.",
    ],
  },
];

export default function ShippingPolicyPage() {
  return (
    <PolicyPageLayout
      title="Shipping policy"
      subtitle={`Namo Narayana | Himani Farm Food a brand of ${SITE_BRAND.legalName} · FSSAI Licence ${SITE_BRAND.fssai} · GSTIN ${SITE_BRAND.gstin} · Last updated: September 2026`}
      sections={SECTIONS}
    />
  );
}
