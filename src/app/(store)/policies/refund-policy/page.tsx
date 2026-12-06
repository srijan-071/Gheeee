import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/common/PolicyPageLayout";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Return & Refund Policy",
  description:
    "View Namo Narayana damaged or wrong-item replacement coverage and 5-7 working day UPI/bank refund timelines.",
  path: "/policies/refund-policy",
});

const SECTIONS = [
  {
    heading: "Returns",
    paragraphs: [
      "Because ghee is a sealed, perishable food product, we cannot accept returns of opened or used jars. This is a food-safety requirement, not a way of avoiding responsibility — and it is exactly why full replacement/refund protections exist for damaged, wrong, missing or defective products.",
    ],
  },
  {
    heading: "Refunds",
    paragraphs: [
      "Paid online: Refunded back to your original payment method in 5–7 working days.",
      "Cash on Delivery: Refunded via bank transfer or UPI to details you share in 5–7 working days.",
      "Refunds are initiated within 48 hours of approval. If a payment failed but money was debited from your account, your bank reverses it automatically, usually within 5–7 working days — share the transaction reference with us and we will follow it up with our payment partner on your behalf.",
      "Shipping charges are refunded when the fault is ours.",
    ],
  },
  {
    heading: "If Something Is Wrong With Your Order",
    paragraphs: [
      "We will provide a free replacement or full refund if: (1) the product arrives damaged, leaking, or with a broken seal, (2) the wrong product or variant was delivered, (3) an item is missing from your parcel, (4) the product is genuinely spoiled or defective, or (5) the shipment is lost in transit.",
      "Please notify us within 48 hours of delivery along with a photo of the outer box, shipping label, and product (an unboxing video is optional but speeds up claim approval).",
    ],
  },
  {
    heading: "Your Safety and Privacy",
    paragraphs: [
      "We use your contact and address details only to deliver your order and support you. We never sell or share your data.",
      "We will never ask you for an OTP, CVV, card number, UPI PIN, or to share your screen. If anyone claiming to be from Namo Narayana asks for these, it is fraud — please stop and inform us immediately. namonarayana.com is our only official store.",
    ],
  },
  {
    heading: "Still Not Satisfied?",
    paragraphs: [
      "If your issue has not been resolved to your satisfaction, reply on the same WhatsApp thread and ask for it to be escalated. Escalated cases receive a response within 24 working hours from our senior team.",
    ],
  },
  {
    heading: "Hamara Vaada (Hindi Summary)",
    paragraphs: [
      "Hum Pure A2 Gir Cow Bilona Ghee paramparik tarike se banate hain — haath ka bilaya makhan, dheemi aanch par paka ghee, kuch bhi milaya hua nahi. Aapke order mein kuch bhi theek na ho to hamein bataiye, hum thik karenge.",
      "Approval ke 48 ghante ke andar refund initiate kar dete hain (5–7 working days mein original method ya UPI/bank par wapas). Galti hamari ho to shipping charge bhi wapas milta hai.",
    ],
  },
];

export default function RefundPolicyPage() {
  return <PolicyPageLayout title="Refund policy" sections={SECTIONS} />;
}
