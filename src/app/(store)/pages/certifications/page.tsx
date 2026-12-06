import type { Metadata } from "next";
import { ArrowRight, FileCheck2, ShieldCheck } from "lucide-react";
import { SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Certifications & Lab Quality Reports",
  description:
    "Explore Namo Narayana FSSAI licensing (20826020001243) and 90+ accredited batch lab tests verifying pure, preservative-free A2 Bilona Ghee.",
  path: "/pages/certifications",
});

export default function CertificationsPage() {
  return (
    <div className="w-full bg-[#FBF7EF]">
      <section className="w-full bg-[#082617] text-white py-16 px-4 lg:px-8 text-center">
        <div className="max-w-[780px] mx-auto space-y-3">
          <p className="text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFBC71]">
            Certified &amp; approved
          </p>
          <h1 className="font-heading text-[36px] md:text-[48px] font-semibold">
            Certifications
          </h1>
          <p className="text-[16px] text-white/85">
            Quality isn&apos;t a claim - it&apos;s a paper trail. Every Namo
            Narayana product is produced in certified facilities and tested in
            accredited labs.
          </p>
        </div>
      </section>

      <section className="max-w-[980px] mx-auto px-4 lg:px-8 py-14 space-y-8">
        <div className="rounded-[18px] bg-white border border-[#E7E1D5] p-7 sm:p-10 shadow-sm space-y-5 text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#00584B]">
            Certified &amp; approved
          </p>
          <h2 className="font-heading text-[28px] md:text-[36px] font-semibold text-[#1C2B26]">
            Because Pure Ghee Deserves Pure Proof
          </h2>
          <p className="text-[15px] text-[#5C6B65] max-w-[640px] mx-auto">
            Our products are made with care and tested to meet high standards
            for quality and purity.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="rounded-[12px] bg-[#FAF8F4] border border-[#E3DCCC] p-5">
              <p className="font-heading text-[24px] font-bold text-[#00584B]">
                90+ Lab Tests
              </p>
              <p className="text-[13px] text-[#5C6B65] mt-1">
                Verified for purity &amp; composition
              </p>
            </div>
            <div className="rounded-[12px] bg-[#FAF8F4] border border-[#E3DCCC] p-5">
              <p className="font-heading text-[24px] font-bold text-[#00584B]">
                Zero Preservatives
              </p>
              <p className="text-[13px] text-[#5C6B65] mt-1">
                100% Free from artificial essence
              </p>
            </div>
            <div className="rounded-[12px] bg-[#FAF8F4] border border-[#E3DCCC] p-5">
              <p className="font-heading text-[24px] font-bold text-[#00584B]">
                100% Pure
              </p>
              <p className="text-[13px] text-[#5C6B65] mt-1">
                Authentic Gir Cow Bilona Ghee
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-[18px] bg-[#082617] text-white p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-[#FFBC71] text-[13px] font-bold">
              <ShieldCheck className="w-5 h-5" />
              <span>FSSAI Licence: {SITE_BRAND.fssai}</span>
            </div>
            <h3 className="font-heading text-[24px] font-semibold">
              FSSAI — Licensed by India&apos;s food safety authority
            </h3>
            <p className="text-[14px] text-white/85">
              Batch No. NMO-260722-A0 · Batch-wise lab reports are available on
              request — write to us anytime at {SITE_BRAND.email}.
            </p>
          </div>

          <a
            href={SITE_BRAND.assets.labReportPdf}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white text-[#082617] hover:bg-[#FFF8F0] text-[14px] font-bold shrink-0"
          >
            <FileCheck2 className="w-4 h-4" />
            <span>View Lab Report PDF</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>
    </div>
  );
}
