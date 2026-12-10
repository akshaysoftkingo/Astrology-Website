"use client";

import { useState } from "react";
import { Menu, Plus, User, Wallet, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { useStoreWalletBalance } from "@/data/store/wallet";
import { useDemoAuth } from "@/data/store/auth";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Talk to Astrologer", href: "/astrologers" },
  { name: "Horoscope", href: "/horoscope" },
  { name: "Kundli", href: "/kundli" },
  { name: "Kundli Matching", href: "/kundli-matching" },
  { name: "Puja", href: "/puja" },
  { name: "Store", href: "/store" },
];

function isActiveNavLink(pathname, href) {
  return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
}

export default function Navbar() {
  const pathname = usePathname();
  const walletBalance = useStoreWalletBalance();
  const isAuthenticated = useDemoAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-[#f0ebf0] bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1640px] items-center justify-between gap-2 px-4 sm:px-6 lg:px-10 xl:gap-3">
        {/* Logo */}
        <Link href="/" className="flex shrink-0 items-center gap-2 no-underline">
          <Image
            src="/images/logo.svg"
            alt="AstroMul"
            width={32}
            height={32}
          />
          <p className="m-0 flex items-center text-lg font-bold tracking-[-0.01em] text-[#2a2118] xl:text-xl">
            Astro{" "}
            <span className="text-lg font-bold text-[#f2ae1e] xl:text-xl">
              Mul
            </span>
          </p>
        </Link>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-0 rounded-full bg-[#f6f2f7] p-1 text-[#504534] lg:flex xl:gap-1 xl:p-1.5">
          {navLinks.map((link) => {
            const active = isActiveNavLink(pathname, link.href);

            return (
              <Link
                key={link.name}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-semibold no-underline transition-colors duration-150 xl:px-[18px] xl:py-2 xl:text-sm ${
                  active
                    ? "bg-[#f2ae1e] text-[#2a1c00] hover:bg-[#f2ae1e]"
                    : "text-[#5b4630] hover:bg-[#f2ae1e]/15"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex shrink-0 items-center gap-2 xl:gap-3">
          {/* Wallet */}
          {isAuthenticated && <div className="hidden items-center gap-1.5 rounded-full border border-[#e9e2ee] bg-[#f6f2f8] py-0.5 pl-2.5 pr-1 sm:flex xl:gap-2 xl:py-1 xl:pl-3">
            <Wallet size={15} className="text-[#7a5200]" />
            <span className="text-xs font-bold text-[#2a2118] xl:text-sm">
              ₹{walletBalance.toLocaleString("en-IN")}
            </span>
            <button
              type="button"
              className="grid h-7 w-7 cursor-pointer place-items-center rounded-full bg-[#f2ae1e] text-[#2a1c00] transition-transform duration-150 hover:scale-[1.08] xl:h-[30px] xl:w-[30px]"
              aria-label="Add funds"
            >
              <Plus size={15} />
            </button>
          </div>}

          {/* Login/Signup */}
          {!isAuthenticated && <Link
            href="/login"
            className="hidden whitespace-nowrap rounded-full border border-[#c9b79a] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1b1b1e] no-underline transition-colors duration-150 hover:border-[#f2ae1e] hover:bg-[#fff8e8] md:inline-flex xl:px-[22px] xl:py-2.5 xl:text-sm"
          >
            Login/Signup
          </Link>}

          {/* Profile */}
          {isAuthenticated && <Link
            href="/account/profile"
            className="hidden h-9 w-9 place-items-center rounded-full bg-[#7a5200] text-white no-underline md:grid xl:h-11 xl:w-11"
            aria-label="Account profile"
          >
            <User size={18} color="#ffffff" />
          </Link>}

          {/* Mobile & Tablet Menu Toggle (<= 768px and < lg) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#e9e2ee] bg-[#f6f2f7] text-[#2a2118] transition-colors duration-150 hover:border-[#f2ae1e] hover:bg-[#fff8e8] lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Dropdown Menu */}
      {menuOpen && (
        <div className="border-t border-[#f0ebf0] bg-white px-4 py-4 shadow-lg sm:px-6 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active = isActiveNavLink(pathname, link.href);

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold no-underline transition-colors duration-150 ${
                    active
                      ? "bg-[#f2ae1e] text-[#2a1c00]"
                      : "text-[#5b4630] hover:bg-[#f6f2f7]"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0ebf0] pt-4 md:hidden">
            {isAuthenticated && <div className="flex items-center gap-2 rounded-full border border-[#e9e2ee] bg-[#f6f2f8] py-1 pl-3 pr-1 sm:hidden">
              <Wallet size={16} className="text-[#7a5200]" />
              <span className="text-sm font-bold text-[#2a2118]">₹{walletBalance.toLocaleString("en-IN")}</span>
              <button
                type="button"
                className="grid h-[30px] w-[30px] cursor-pointer place-items-center rounded-full bg-[#f2ae1e] text-[#2a1c00]"
                aria-label="Add funds"
              >
                <Plus size={16} />
              </button>
            </div>}

            <div className="flex flex-1 items-center justify-end gap-3">
              {!isAuthenticated && <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="inline-flex flex-1 items-center justify-center whitespace-nowrap rounded-full border border-[#c9b79a] bg-white px-5 py-2.5 text-sm font-semibold text-[#1b1b1e] no-underline transition-colors duration-150 hover:border-[#f2ae1e] hover:bg-[#fff8e8] sm:flex-initial"
              >
                Login/Signup
              </Link>}
              {isAuthenticated && <Link
                href="/account/profile"
                onClick={() => setMenuOpen(false)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#7a5200] text-white no-underline"
                aria-label="Account profile"
              >
                <User size={18} color="#ffffff" />
              </Link>}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
