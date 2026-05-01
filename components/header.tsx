"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/cart-context";

const navLinks = [
  { href: "/products", label: "URUNLER" },
  { href: "/hakkinda", label: "HAKKINDA" },
  { href: "/iletisime-gec", label: "ILETISIM" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toneClass = "text-[#1d1d1d]";

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-2 md:px-8 md:py-3">
        <Link href="/" className="inline-flex items-center" aria-label="BK Boutique Ana Sayfa">
          <Image
            src="/foto/logo.jpg"
            alt="BK Boutique Burcu Kutsal logo"
            width={200}
            height={88}
            className="h-10 w-auto object-contain md:h-12"
            priority
          />
        </Link>

        <nav className={`hidden items-center gap-8 text-xs font-medium tracking-[0.2em] md:flex ${toneClass}`}>
          {navLinks.map((link) => (
            <Link
              key={`${link.href}-${link.label}`}
              href={link.href}
              className={
                pathname === link.href
                  ? "text-[#024e82]"
                  : "transition duration-200 hover:text-[#024e82]"
              }
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={`flex items-center gap-3 text-sm ${toneClass}`}>
          <Link
            href="/products"
            aria-label="Search"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 transition hover:border-[#024e82] hover:text-[#024e82]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.7" />
              <path d="m20 20-4.1-4.1" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </Link>
          <Link
            href="/profil"
            aria-label="Profil"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 transition hover:border-[#024e82] hover:text-[#024e82]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M12 12.3a4.3 4.3 0 1 0 0-8.6 4.3 4.3 0 0 0 0 8.6ZM4.7 20.2c1.2-3.2 4.1-5 7.3-5s6.1 1.8 7.3 5"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          <Link
            href="/cart"
            aria-label="Sepet"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 transition hover:border-[#024e82] hover:text-[#024e82]"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
              <path
                d="M4.6 8.3h14.8l-1.1 10.8a1.9 1.9 0 0 1-1.9 1.7H7.6a1.9 1.9 0 0 1-1.9-1.7L4.6 8.3Z"
                stroke="currentColor"
                strokeWidth="1.7"
              />
              <path d="M8.7 10V7.8a3.3 3.3 0 0 1 6.6 0V10" stroke="currentColor" strokeWidth="1.7" />
            </svg>
            <span
              suppressHydrationWarning
              className="absolute -right-2 -top-2 rounded-full bg-[#024e82] px-1.5 py-0.5 text-[10px] font-bold text-white"
            >
              {itemCount}
            </span>
          </Link>
          <button
            type="button"
            aria-label="Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-neutral-300 md:hidden"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            ☰
          </button>
        </div>
      </div>
      {isMobileMenuOpen ? (
        <nav className="border-t border-neutral-200 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3 text-xs font-bold tracking-[0.6px] text-black">
            {navLinks.map((link) => (
              <Link
                key={`${link.href}-${link.label}`}
                href={link.href}
                className={pathname === link.href ? "text-[#024e82]" : "transition hover:text-[#024e82]"}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
    </header>
  );
}
