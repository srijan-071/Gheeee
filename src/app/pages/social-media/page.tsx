import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  FacebookIcon,
  InstagramIcon,
  YouTubeIcon,
} from "@/components/common/BrandIcons";
import { SITE_BRAND } from "@/data/site-content";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata({
  title: "Follow Namo Narayana on Social Media",
  description:
    "Connect with Namo Narayana Official across Instagram, Facebook, YouTube, and WhatsApp for behind-the-scenes Bilona updates and member offers.",
  path: "/pages/social-media",
});

export default function SocialMediaPage() {
  return (
    <div className="min-h-screen w-full bg-[#FBF7EF] flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-[560px] w-full rounded-[20px] bg-white border border-[#E7E1D5] p-8 sm:p-10 text-center space-y-6 shadow-sm">
        <Link href="/" className="inline-block">
          <Image
            src={SITE_BRAND.assets.headerLogo}
            alt="Namo Narayana"
            width={90}
            height={64}
            className="h-[64px] w-auto object-contain mx-auto"
          />
        </Link>

        <div className="space-y-2">
          <p className="text-[12px] font-bold uppercase tracking-[0.14em] text-[#00584B]">
            Stay Connected
          </p>
          <h1 className="font-heading text-[32px] font-semibold text-[#1C2B26]">
            Follow Namo Narayana
          </h1>
          <p className="text-[14px] text-[#5C6B65]">
            Join our community for updates, offers and behind-the-scenes content
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <a
            href={SITE_BRAND.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-3.5 px-5 rounded-full bg-[#082617] hover:bg-[#00584B] text-white font-semibold text-[15px] transition-colors"
          >
            <InstagramIcon className="w-5 h-5" />
            <span>Instagram</span>
          </a>

          <a
            href={SITE_BRAND.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-3.5 px-5 rounded-full border border-[#082617] text-[#082617] hover:bg-black/5 font-semibold text-[15px] transition-colors"
          >
            <FacebookIcon className="w-5 h-5" />
            <span>Facebook</span>
          </a>

          <a
            href={SITE_BRAND.social.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-3.5 px-5 rounded-full border border-[#082617] text-[#082617] hover:bg-black/5 font-semibold text-[15px] transition-colors"
          >
            <YouTubeIcon className="w-5 h-5" />
            <span>YouTube</span>
          </a>

          <a
            href={SITE_BRAND.social.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-3.5 px-5 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-[15px] transition-colors"
          >
            <span>WhatsApp</span>
          </a>
        </div>

        <div className="pt-2">
          <Link
            href="/"
            className="text-[13px] font-semibold text-[#00584B] underline underline-offset-4"
          >
            ← Back to Namo Narayana Store
          </Link>
        </div>
      </div>
    </div>
  );
}
