"use client";

import { Plus, User, Wallet } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const navLinks = [
  { name: "Home", href: "/", active: true },
  { name: "Talk to Astrologer", href: "/astrologers" },
  { name: "Horoscope", href: "/horoscope" },
  { name: "Kundli", href: "/kundli" },
  { name: "Kundli Matching", href: "/kundli-matching" },
  { name: "Puja", href: "/puja" },
  { name: "Store", href: "/#store" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <nav className="sticky top-0 z-50 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1640px] items-center justify-between gap-6 px-[18px] min-[761px]:px-6 min-[1101px]:px-10">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="logo-icon">
            <Image
              src="/images/logo.svg"
              alt="AstroMul"
              width={32}
              height={32}
            />
          </div>
          <p className="text-xl text-[#2a2118] font-bold tracking-[-0.01em] mr-0 flex items-center">
            Astro <span className="font-bold text-xl text-[#f2ae1e]">Mul</span>
          </p>
        </Link>

        {/* Desktop Nav Links */}
        <div className="flex items-center gap-1 p-1.5 bg-[#f6f2f7] rounded-full text-[#504534]">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`px-[18px] py-2 rounded-full text-sm font-semibold no-underline whitespace-nowrap transition-colors duration-150 ${pathname === link.href || (link.href === "/astrologers" && pathname.startsWith("/astrologers/")) || (link.href === "/kundli" && pathname.startsWith("/kundli/")) || (link.href === "/kundli-matching" && pathname.startsWith("/kundli-matching/")) ? "bg-[#f2ae1e] text-[#2a1c00] hover:bg-[#f2ae1e]" : "text-[#5b4630] hover:bg-[#f2ae1e]/15"}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          {/* Wallet */}
          <div className="flex items-center gap-2 py-[5px] pl-3 pr-[5px] bg-[#f6f2f8] border border-[#e9e2ee] rounded-full">
            <Wallet size={16} className="text-[#7a5200]" />
            <span className="text-sm font-bold text-[#2a2118]">₹250</span>
            <button
              className="w-[30px] h-[30px] grid place-items-center rounded-full bg-[#f2ae1e] text-[#2a1c00] transition-transform duration-150 hover:scale-[1.08]"
              aria-label="Add funds"
            >
              <Plus size={16} />
            </button>
          </div>

          {/* Login/Signup */}
          <Link
            href="/login"
            className="px-[22px] py-2.5 border border-[#c9b79a] rounded-full bg-white text-sm font-semibold text-[#1b1b1e] no-underline whitespace-nowrap transition-colors duration-150 hover:bg-[#fff8e8] hover:border-[#f2ae1e]"
          >
            Login/Signup
          </Link>

          {/* Profile */}
          <button
            className="w-[50px] h-[50px] grid place-items-center rounded-full bg-[#7a5200] text-white"
            aria-label="Profile"
          >
            <User size={20} color="#ffffff" />
          </button>
        </div>
      </div>
    </nav>
  );
}
