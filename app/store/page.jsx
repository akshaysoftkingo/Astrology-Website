"use client";

import Image from "next/image";
import ProductSection from "@/components/store/ProductSection";
import StoreBenefits from "@/components/store/StoreBenefits";
import {
  categories,
  featured,
  bestsellers,
  recommendations,
  formatINR,
} from "@/data/store";
import { useStoreCart } from "@/data/store/cart";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Gem,
  Search,
  ShieldCheck,
} from "lucide-react";

export default function StorePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Essentials");
  const [slide, setSlide] = useState(0);
  const { items: cartItems } = useStoreCart();
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const filteredCategories = useMemo(
    () =>
      categories.filter(
        ([name]) =>
          category === "All Essentials" ||
          name === category ||
          !query ||
          name.toLowerCase().includes(query.toLowerCase()),
      ),
    [category, query],
  );
  return (
    <main className="min-h-screen bg-[#fbf8fc] text-[#211e23]">
      <div className="mx-auto w-full max-w-[1640px] px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-10 lg:pt-12">
        <nav
          className="page-breadcrumb mb-5 flex flex-wrap items-center gap-1.5 text-[13px] text-[#8b7b67] sm:mb-6"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="text-[#504534]">
            Home
          </Link>
          <ChevronRight
            size={14}
            aria-hidden="true"
            className="text-[#a89d8f]"
          />
          <span className="font-semibold text-[#211e23]">Store</span>
        </nav>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="m-0 text-3xl font-bold tracking-[-.04em] sm:text-[40px]">
                AstroMul Spiritual Store
              </h1>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0ca] px-2 py-1 text-xs font-bold text-[#90650a]">
                <BadgeCheck size={11} />
                100% Certified Vedic Authenticity
              </span>
            </div>
            <p className="mb-0 mt-1 text-sm text-[#71685c]">
              Explore authentic spiritual products, sacred essentials and
              astrology-inspired collections.
            </p>
          </div>
          <Link
            href="/store/cart"
            className="inline-flex items-center rounded-full border border-[#eee8ef] bg-white px-4 py-2 text-sm font-semibold text-[#211e23] no-underline shadow-sm transition hover:border-[#f3ae1c] hover:bg-[#fffaf0]"
          >
            🛒 Cart
            {cartCount > 0 && (
              <span className="ml-1.5 rounded-full bg-[#f6f2f7] px-2.5 py-1 text-xs">
                {cartCount} {cartCount === 1 ? "item" : "items"} ·{" "}
                {formatINR(cartTotal)}
              </span>
            )}
          </Link>
        </div>
        <div className="mb-5 flex flex-wrap items-center gap-2 overflow-x-auto pb-1">
          <label className="flex min-w-[240px] flex-1 items-center gap-2 rounded-full border border-[#eee8ef] bg-white px-3 py-2.5 text-[#8a8179]">
            <Search size={14} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search products, Rudraksha, Gemstones, Yantras, Puja Essentials"
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          {[
            "All Essentials",
            "Rudraksha",
            "Gemstones",
            "Natural Gemstones",
            "Energized Yantras",
            "Puja Copper",
            "Idols & Murtis",
          ].map((item) => (
            <button
              onClick={() => setCategory(item)}
              key={item}
              className={`shrink-0 rounded-full px-3 py-2 text-sm font-semibold ${category === item ? "bg-[#211e23] text-white" : "bg-white text-[#504534]"}`}
            >
              {item}
            </button>
          ))}
        </div>
        <section className="relative mb-2 overflow-hidden rounded-[20px] border border-[#46351a] bg-[#20180c] p-6 text-white sm:p-8 lg:min-h-[280px] lg:px-9 lg:py-8">
          <div className="relative z-10 grid min-h-[230px] items-center gap-5 md:grid-cols-[1.2fr_.8fr]">
            <div className="max-w-[570px]">
              <div className="mb-2 flex gap-2">
                <span className="rounded-full bg-[#efad1e] px-3 py-1 text-xs font-bold text-[#4b3300]">
                  ✦ LAB TESTED & CERTIFIED
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                  ✦ Vedic Consecration Included
                </span>
              </div>
              <h2 className="mb-1 mt-0 text-4xl font-bold leading-tight tracking-[-.04em] sm:text-[40px]">
                {
                  [
                    "Sacred Rudraksha Collection",
                    "Certified Gemstone Collection",
                    "Vedic Puja Essentials",
                  ][slide]
                }
              </h2>
              <p className="mb-4 max-w-[500px] text-base leading-6 text-white/85">
                Discover 100% lab-certified, energized spiritual essentials
                consecrated for spiritual awakening, emotional resilience, and
                divine protection.
              </p>
              <button className="rounded-full bg-[#f3ae1c] px-6 py-2.5 text-sm font-bold text-[#503900]">
                Explore Collection{" "}
                <ArrowRight className="ml-2 inline" size={14} />
              </button>
              <span className="ml-3 text-xs text-white/75">
                ✦ Free Consecrated Shipping Across India
              </span>
            </div>
            {/* <div className="relative mx-auto hidden h-[180px] w-full max-w-[300px] overflow-hidden rounded-2xl border border-white/20 bg-[#3b2913] shadow-xl sm:block">
              <Image
                src="/images/slider-image-1.svg"
                alt="Sacred Rudraksha mala"
                fill
                sizes="400px"
                className="object-cover"
              />
              <span className="absolute bottom-0 flex w-full justify-between bg-white/90 px-3 py-2 text-xs font-bold text-[#604500]">
                Lab Consecrated <span>108+1 Beads</span>
              </span>
            </div> */}
            <div className="relative mx-auto h-[260px] w-full max-w-[290px] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src="/images/slider-image-1.svg"
                alt="Sacred Rudraksha mala"
                fill
                sizes="300px"
                className="object-cover"
              />

              {/* Floating pill label */}
              <span className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-[#967013] backdrop-blur-sm">
                Lab Consecrated
                <span className="font-mono tracking-tight">108+1 Beads</span>
              </span>
            </div>
          </div>
          <button
            onClick={() => setSlide((slide + 2) % 3)}
            aria-label="Previous featured collection"
            className="absolute left-0 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/20"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => setSlide((slide + 1) % 3)}
            aria-label="Next featured collection"
            className="absolute right-0 top-1/2 z-20 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-white/20"
          >
            <ChevronRight size={18} />
          </button>
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-1.5">
            {[0, 1, 2].map((i) => (
              <button
                aria-label={`Show slide ${i + 1}`}
                onClick={() => setSlide(i)}
                key={i}
                className={`h-1.5 rounded-full ${i === slide ? "w-5 bg-[#f3ae1c]" : "w-1.5 bg-white/50"}`}
              />
            ))}
          </div>
        </section>
        <div className="mb-9 mt-3 grid gap-3 sm:grid-cols-2">
          <Link
            href="#products"
            className="flex items-center gap-3 rounded-xl border border-[#f0ebf0] bg-white p-3 text-inherit no-underline"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#fff2d7] text-[#987522]">
              <Gem size={18} />
            </span>
            <span className="flex-1">
              <small className="block text-xs font-bold text-[#987522]">
                SLIDE 2 PREVIEW
              </small>
              <b className="block text-sm">Certified Astrological Gemstones</b>
              <small className="text-xs text-[#71685c]">
                Curated by Senior Vedic Astrologers • Natural Rashi Ratna
              </small>
            </span>
            <span className="text-xs text-[#987522]">Shop Now →</span>
          </Link>
          <Link
            href="/puja"
            className="flex items-center gap-3 rounded-xl border border-[#f0ebf0] bg-white p-3 text-inherit no-underline"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e9edff] text-[#6273b2]">
              <ShieldCheck size={18} />
            </span>
            <span className="flex-1">
              <small className="block text-xs font-bold text-[#7580a8]">
                SLIDE 3 PREVIEW
              </small>
              <b className="block text-sm">Vedic Puja Essentials</b>
              <small className="text-xs text-[#71685c]">
                Samagri, Pure Brass & Copper Vessels for Havan & Daily Archana
              </small>
            </span>
            <span className="text-xs text-[#71685c]">Discover →</span>
          </Link>
        </div>

        <section className="mb-11" id="products">
          <div className="mb-4 flex items-end justify-between">
            <div>
              <p className="mb-1 text-xs font-bold uppercase tracking-[.1em] text-[#a17920]">
                CURATED COLLECTIONS
              </p>
              <h2 className="m-0 text-[28px] font-bold leading-tight tracking-[-.04em]">
                Shop by Categories
              </h2>
              <p className="mb-0 mt-1 text-sm text-[#71685c]">
                Handcrafted, certified, and spiritually energized for your
                sacred rituals.
              </p>
            </div>
            <a
              href="#products"
              className="hidden text-sm font-bold text-[#987522] no-underline sm:block"
            >
              View All Collections →
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {(filteredCategories.length ? filteredCategories : categories).map(
              ([name, sub, image]) => (
                <Link
                  key={name}
                  href={`/store/${name.toLowerCase().replaceAll(" ", "-")}`}
                  className="group rounded-xl border border-[#f0ebf0] bg-white p-2 text-left"
                >
                  <div className="relative mb-2 aspect-square overflow-hidden rounded-xl bg-[#f4f0ec]">
                    <Image
                      src={image}
                      alt={name}
                      fill
                      sizes="(max-width:640px) 45vw, 16vw"
                      className="object-cover transition duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <b className="block truncate text-sm">{name}</b>
                  <span className="block truncate text-xs text-[#71685c]">
                    {sub}
                  </span>
                  <span className="text-xs font-semibold text-[#987522]">
                    Explore →
                  </span>
                </Link>
              ),
            )}
          </div>
        </section>
        <ProductSection
          eyebrow="EDITOR'S CONSECRATED PICKS"
          title="Featured Products"
          items={featured}
        />
        <ProductSection
          eyebrow="CUSTOMER FAVORITES"
          title="Bestselling Spiritual Products"
          description="Loved and trusted by over 250,000 devotees across India."
          items={bestsellers}
        />
        <ProductSection
          eyebrow="PERSONALIZED ENERGY ALIGNMENT"
          title="Recommended for Your Spiritual Journey"
          description="Handpicked essentials based on auspicious planetary alignments and canonical remedies."
          items={recommendations}
          compact
        />
        <StoreBenefits />
      </div>
    </main>
  );
}
