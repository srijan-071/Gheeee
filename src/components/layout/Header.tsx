"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { ProductDTO } from "@/lib/catalog-queries";
import { SITE_BRAND } from "@/data/site-content";
import { formatINR } from "@/lib/format";

interface HeaderProps {
  previewProducts: ProductDTO[];
}

export function Header({ previewProducts }: HeaderProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { cart, openCart } = useStore();

  const [shopOpenPath, setShopOpenPath] = useState<string | null>(null);
  const [mobileMenuPath, setMobileMenuPath] = useState<string | null>(null);
  const [mobileShopExpanded, setMobileShopExpanded] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);

  const shopOpen = shopOpenPath === pathname;
  const mobileMenuOpen = mobileMenuPath === pathname;

  const shopMenuRef = useRef<HTMLDivElement | null>(null);
  const searchWrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        shopMenuRef.current &&
        !shopMenuRef.current.contains(e.target as Node)
      ) {
        setShopOpenPath(null);
      }
      if (
        searchWrapRef.current &&
        !searchWrapRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShopOpenPath(null);
        setSearchFocused(false);
        setMobileMenuPath(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchFocused(false);
    if (!trimmed) {
      router.push("/search");
      return;
    }
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const quickSearchMatches = searchQuery.trim()
    ? previewProducts.filter((p) =>
        p.name.toLowerCase().includes(searchQuery.trim().toLowerCase())
      )
    : [];

  const isActiveRoute = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/collections/all-products") {
      return (
        pathname.startsWith("/collections") || pathname.startsWith("/products")
      );
    }
    return pathname === href;
  };

  const navLinkClass = (href: string) =>
    `relative inline-flex items-center gap-1 px-[14px] py-[8px] rounded-[8px] text-[14px] font-semibold tracking-[0.02em] transition-colors whitespace-nowrap ${
      isActiveRoute(href)
        ? "text-[#00584B] bg-black/[0.03] after:content-[''] after:absolute after:bottom-0 after:left-[14px] after:right-[14px] after:h-[2px] after:bg-[#00584B]"
        : "text-[#1A1A1A] hover:text-[#00584B] hover:bg-black/[0.02]"
    }`;

  return (
    <header
      id="nn-header"
      className="sticky top-0 z-40 w-full bg-white border-b border-[#E8E8E8]"
    >
      {/* Desktop Header */}
      <div className="relative max-w-[1360px] mx-auto px-4 lg:px-8">
        <div className="hidden lg:grid grid-cols-[1fr_auto_1fr] items-center h-[72px] gap-4">
          {/* Left Navigation */}
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-1"
            ref={shopMenuRef}
          >
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>

            <div
              className="relative"
              onMouseEnter={() => setShopOpenPath(pathname)}
              onMouseLeave={() => setShopOpenPath(null)}
            >
              <button
                type="button"
                aria-expanded={shopOpen}
                aria-haspopup="menu"
                onClick={() =>
                  setShopOpenPath((prev) =>
                    prev === pathname ? null : pathname
                  )
                }
                className={
                  navLinkClass("/collections/all-products") + " cursor-pointer"
                }
              >
                <span>Shop</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    shopOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {shopOpen && (
                <div className="absolute left-0 top-[calc(100%+8px)] w-[920px] xl:w-[980px] z-50 rounded-[20px] bg-white/95 backdrop-blur-md border border-[#E7E1D5] shadow-[0_24px_48px_rgba(0,0,0,0.14)] p-6">
                  <div className="grid grid-cols-[210px_1fr] gap-6">
                    {/* Left Category Links matching Screenshot 108 */}
                    <div className="border-r border-[#EAEAEA] pr-5 space-y-2">
                      <Link
                        href="/collections/ghee"
                        onClick={() => setShopOpenPath(null)}
                        className="flex items-center justify-between px-4 py-3 rounded-[10px] bg-[#EEF4F1] text-[#082617] font-semibold text-[14px] hover:bg-[#E2EDE8] transition-colors"
                      >
                        <span>Ghee</span>
                        <ChevronRight className="w-4 h-4 text-[#00584B]" />
                      </Link>
                      <Link
                        href="/collections/all-products"
                        onClick={() => setShopOpenPath(null)}
                        className="flex items-center gap-2.5 px-4 py-3 rounded-[10px] text-[#1A1A1A] font-medium text-[14px] hover:bg-[#F7F6F2] transition-colors"
                      >
                        <span aria-hidden="true">🎁</span>
                        <span>All Products</span>
                      </Link>
                    </div>

                    {/* Right 4-Card Product Preview Grid */}
                    <div>
                      <div className="grid grid-cols-4 gap-4">
                        {previewProducts.slice(0, 4).map((product) => (
                          <Link
                            key={product.id}
                            href={`/products/${product.slug}`}
                            onClick={() => setShopOpenPath(null)}
                            className="group block"
                          >
                            <div className="aspect-square w-full rounded-[12px] bg-[#FAF8F4] overflow-hidden border border-[#ECE7DD] mb-2.5 flex items-center justify-center p-2">
                              <Image
                                src={product.images[0]}
                                alt={product.name}
                                width={220}
                                height={220}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                              />
                            </div>
                            <p className="text-[13px] font-medium text-[#1A1A1A] group-hover:text-[#00584B] leading-snug line-clamp-2">
                              {product.name}
                            </p>
                            <div className="mt-1 flex items-baseline gap-1.5 text-[11px] xl:text-[12px] whitespace-nowrap">
                              <s className="text-[#7A827E]">
                                {formatINR(product.compareAtPrice)}
                              </s>
                              <span className="font-bold text-[#00584B]">
                                {formatINR(product.price)}
                              </span>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#F0ECE4]">
                        <Link
                          href="/collections/ghee"
                          onClick={() => setShopOpenPath(null)}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-[10px] bg-[#E8EFEA] hover:bg-[#dce7e0] text-[13px] font-bold text-[#082617] transition-colors"
                        >
                          <span>View all Ghee</span>
                          <span aria-hidden="true">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/pages/contact" className={navLinkClass("/pages/contact")}>
              Contact
            </Link>
            <Link
              href="/pages/about-us"
              className={navLinkClass("/pages/about-us")}
            >
              About Us
            </Link>
            <Link
              href="/pages/track-order"
              className={navLinkClass("/pages/track-order")}
            >
              Track Order
            </Link>
          </nav>

          {/* Center Logo */}
          <Link
            href="/"
            aria-label="Namo Narayana Home"
            className="flex items-center justify-center shrink-0"
          >
            <Image
              src={SITE_BRAND.assets.headerLogo}
              alt="Namo Narayana crest logo"
              width={78}
              height={54}
              sizes="78px"
              priority
              className="h-[54px] w-auto object-contain"
            />
          </Link>

          {/* Right Utilities */}
          <div className="flex items-center justify-end gap-3.5">
            <div className="relative" ref={searchWrapRef}>
              <form
                role="search"
                onSubmit={handleSearchSubmit}
                className="flex items-center h-[40px] w-[230px] xl:w-[270px] rounded-full border border-[#242424] bg-white px-4 focus-within:border-[#00584B]"
              >
                <input
                  id="header-desktop-search"
                  name="q"
                  type="search"
                  aria-label="Search products"
                  placeholder="A2 Ghee"
                  value={searchQuery}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-[14px] text-[#1A1A1A] placeholder:text-[#6B5D55] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Search products"
                  className="text-[#1A1A1A] hover:text-[#00584B] pl-2 cursor-pointer"
                >
                  <Search className="w-[17px] h-[17px]" />
                </button>
              </form>

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute right-0 top-[46px] w-[320px] bg-white border border-[#E7E1D5] rounded-[12px] shadow-xl p-2 z-50">
                  {quickSearchMatches.length > 0 ? (
                    <div className="space-y-1">
                      {quickSearchMatches.slice(0, 4).map((p) => (
                        <Link
                          key={p.id}
                          href={`/products/${p.slug}`}
                          onClick={() => setSearchFocused(false)}
                          className="flex items-center gap-3 p-2 rounded-[8px] hover:bg-[#FAF8F4]"
                        >
                          <Image
                            src={p.images[0]}
                            alt={`${p.name} thumbnail`}
                            width={40}
                            height={40}
                            sizes="40px"
                            className="w-10 h-10 rounded object-cover border border-[#EFEAE0]"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-[13px] font-semibold text-[#1A1A1A] truncate">
                              {p.name}
                            </p>
                            <p className="text-[12px] font-bold text-[#00584B]">
                              {formatINR(p.price)}
                            </p>
                          </div>
                        </Link>
                      ))}
                      <button
                        type="submit"
                        onClick={handleSearchSubmit}
                        className="w-full text-left px-3 py-2 text-[12px] font-semibold text-[#00584B] hover:bg-[#F2F7F4] rounded-[8px] cursor-pointer"
                      >
                        Search for &ldquo;{searchQuery.trim()}&rdquo; →
                      </button>
                    </div>
                  ) : (
                    <button
                      type="submit"
                      onClick={handleSearchSubmit}
                      className="w-full text-left px-3 py-2 text-[13px] text-[#5C6B65] hover:bg-[#FAF8F4] rounded-[8px] cursor-pointer"
                    >
                      Search store for &ldquo;{searchQuery.trim()}&rdquo; →
                    </button>
                  )}
                </div>
              )}
            </div>

            <Link
              href="/account"
              aria-label="Account"
              className="p-2 rounded-full text-[#1A1A1A] hover:text-[#00584B] hover:bg-black/[0.03] transition-colors"
            >
              <User className="w-[21px] h-[21px]" />
            </Link>

            <button
              type="button"
              onClick={openCart}
              aria-label={`Cart (${cart.totalQuantity} items)`}
              aria-haspopup="dialog"
              className="relative p-2 rounded-full text-[#1A1A1A] hover:text-[#00584B] hover:bg-black/[0.03] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[21px] h-[21px]" />
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#00584B] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                {cart.totalQuantity}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Header (<= 1023px) matching Screenshot 218 */}
        <div className="lg:hidden">
          <div className="flex items-center justify-between h-[60px]">
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMobileMenuPath(pathname)}
              className="p-2 -ml-2 text-[#1A1A1A] cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>

            <Link href="/" aria-label="Namo Narayana Home" className="shrink-0">
              <Image
                src={SITE_BRAND.assets.headerLogo}
                alt="Namo Narayana crest logo"
                width={66}
                height={46}
                sizes="66px"
                priority
                className="h-[46px] w-auto object-contain"
              />
            </Link>

            <div className="flex items-center gap-1.5">
              <Link
                href="/account"
                aria-label="Account"
                className="p-2 text-[#1A1A1A]"
              >
                <User className="w-[20px] h-[20px]" />
              </Link>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Cart (${cart.totalQuantity} items)`}
                className="relative p-2 -mr-1 text-[#1A1A1A] cursor-pointer"
              >
                <ShoppingBag className="w-[20px] h-[20px]" />
                <span className="absolute top-0.5 right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#00584B] text-white text-[10px] font-bold flex items-center justify-center leading-none">
                  {cart.totalQuantity}
                </span>
              </button>
            </div>
          </div>

          <form role="search" onSubmit={handleSearchSubmit} className="pb-2.5">
            <div className="flex items-center h-[38px] w-full rounded-full border border-[#242424] bg-white px-4">
              <input
                id="header-mobile-search"
                name="q"
                type="search"
                aria-label="Search products mobile"
                placeholder="A2 Ghee"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent text-[14px] text-[#1A1A1A] placeholder:text-[#6B5D55] focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Search"
                className="text-[#1A1A1A] pl-2 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuPath(null)}
          />
          <div className="relative z-10 w-[85vw] max-w-[340px] h-full bg-white flex flex-col shadow-2xl">
            <div className="flex items-center justify-between px-5 h-[62px] border-b border-[#EAE5DC]">
              <Link href="/" onClick={() => setMobileMenuPath(null)}>
                <Image
                  src={SITE_BRAND.assets.headerLogo}
                  alt="Namo Narayana"
                  width={62}
                  height={44}
                  className="h-[44px] w-auto object-contain"
                />
              </Link>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileMenuPath(null)}
                className="p-2 rounded-full hover:bg-black/5 text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1 text-[15px] font-semibold">
              <Link
                href="/"
                onClick={() => setMobileMenuPath(null)}
                className="block px-3 py-3 rounded-[8px] text-[#1A1A1A] hover:bg-[#FAF8F4]"
              >
                Home
              </Link>

              <div className="rounded-[8px] overflow-hidden">
                <button
                  type="button"
                  aria-expanded={mobileShopExpanded}
                  onClick={() => setMobileShopExpanded((prev) => !prev)}
                  className="w-full flex items-center justify-between px-3 py-3 text-[#1A1A1A] hover:bg-[#FAF8F4] cursor-pointer"
                >
                  <span>Shop</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileShopExpanded ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileShopExpanded && (
                  <div className="pl-5 pr-2 pb-2 space-y-1 text-[14px] font-medium">
                    <Link
                      href="/collections/ghee"
                      onClick={() => setMobileMenuPath(null)}
                      className="block px-3 py-2 rounded-[6px] text-[#00584B] bg-[#F2F7F4]"
                    >
                      Ghee
                    </Link>
                    <Link
                      href="/collections/all-products"
                      onClick={() => setMobileMenuPath(null)}
                      className="block px-3 py-2 rounded-[6px] text-[#2B211D] hover:bg-[#FAF8F4]"
                    >
                      All Products
                    </Link>
                    <Link
                      href="/collections/ghee"
                      onClick={() => setMobileMenuPath(null)}
                      className="block px-3 py-2 text-[13px] font-semibold text-[#00584B]"
                    >
                      Shop all Ghee →
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href="/pages/contact"
                onClick={() => setMobileMenuPath(null)}
                className="block px-3 py-3 rounded-[8px] text-[#1A1A1A] hover:bg-[#FAF8F4]"
              >
                Contact
              </Link>
              <Link
                href="/pages/about-us"
                onClick={() => setMobileMenuPath(null)}
                className="block px-3 py-3 rounded-[8px] text-[#1A1A1A] hover:bg-[#FAF8F4]"
              >
                About Us
              </Link>
              <Link
                href="/pages/track-order"
                onClick={() => setMobileMenuPath(null)}
                className="block px-3 py-3 rounded-[8px] text-[#1A1A1A] hover:bg-[#FAF8F4]"
              >
                Track Order
              </Link>
              <Link
                href="/blogs/news"
                onClick={() => setMobileMenuPath(null)}
                className="block px-3 py-3 rounded-[8px] text-[#1A1A1A] hover:bg-[#FAF8F4]"
              >
                Blog
              </Link>
            </nav>

            <div className="border-t border-[#EAE5DC] p-4">
              <Link
                href="/account"
                onClick={() => setMobileMenuPath(null)}
                className="flex items-center gap-2.5 w-full px-4 py-3 rounded-[10px] bg-[#082617] text-white font-semibold text-[14px]"
              >
                <User className="w-4 h-4" />
                <span>Log in / Account</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
