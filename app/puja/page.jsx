"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";
import {
  Search,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
  Award,
  Package,
  Clock,
  Users,
  Sparkles,
  ArrowRight,
  Church,
} from "lucide-react";

import {
  featuredPujas,
  getPujaCatalogSlug,
  pujas,
  pujaCategories,
} from "@/data/puja";

export default function PujaPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState(pujaCategories[0]);
  const [page, setPage] = useState(1);
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const filteredPujas = useMemo(() => {
    let list = pujas.filter((puja) => {
      const searchMatches = `${puja.title} ${puja.description} ${puja.category}`
        .toLowerCase()
        .includes(query.toLowerCase());
      const categoryMatches =
        activeCategory === pujaCategories[0] ||
        puja.category === activeCategory ||
        (activeCategory === "Health & Wellness" &&
          puja.category.includes("Health")) ||
        (activeCategory === "Wealth & Prosperity" &&
          puja.category.includes("Wealth")) ||
        (activeCategory === "Marriage & Relationships" &&
          puja.category.includes("Marriage")) ||
        (activeCategory === "Graha Shanti" && puja.category.includes("Graha"));
      return searchMatches && categoryMatches;
    });
    return list;
  }, [query, activeCategory]);

  const ITEMS_PER_PAGE = 6;
  const totalPages = Math.ceil(filteredPujas.length / ITEMS_PER_PAGE);
  const paginatedPujas = filteredPujas.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE,
  );

  const resetFilters = () => {
    setQuery("");
    setActiveCategory(pujaCategories[0]);
    setPage(1);
  };

  const CARDS_PER_VIEW = 3;
  const maxFeaturedIndex = Math.max(0, featuredPujas.length - CARDS_PER_VIEW);

  const handleFeaturedPrev = () => {
    setFeaturedIndex(Math.max(0, featuredIndex - 1));
  };

  const handleFeaturedNext = () => {
    setFeaturedIndex(Math.min(maxFeaturedIndex, featuredIndex + 1));
  };

  const visibleFeaturedPujas = featuredPujas.slice(
    featuredIndex,
    featuredIndex + CARDS_PER_VIEW,
  );

  return (
    <main className="w-full m-0 px-[max(40px,calc((100vw-1560px)/2))] max-[1100px]:px-6 max-[760px]:px-[18px] pt-12 max-[1100px]:pt-8 max-[760px]:pt-6 pb-[60px] bg-[var(--paper)] text-[var(--ink)] border-b border-[var(--line)]">
      {/* Breadcrumb */}
      <nav
        className="page-breadcrumb flex items-center gap-[5px] mb-4 text-[#8b7b67] text-[13px]"
        aria-label="Breadcrumb"
      >
        <Link
          href="/"
          className="text-[#504534] hover:text-[var(--gold-dark)] transition-colors"
        >
          Home
        </Link>
        <ChevronRight size={14} aria-hidden="true" className="text-[#a89d8f]" />
        <strong className="text-[#1b1b1e] font-semibold">Puja</strong>
      </nav>

      {/* Vedic Rituals Tag */}
      <div className="inline-flex items-center gap-2 bg-[#fff0d2] text-[var(--gold-dark)] rounded-full px-4 py-1.5 text-xs font-bold mb-3">
        <Sparkles size={14} />
        <span>VEDIC RITUALS & PUJA SEVA</span>
      </div>

      {/* Header Section */}
      <header className="mb-5">
        <h1 className="page-title m-0 text-[40px] leading-[1.12] tracking-[-2px] font-bold text-[var(--ink)]">
          Book Vedic Pujas & Sacred Rituals
        </h1>
        <p className="page-description max-w-[900px] mt-2">
          Perform sacred Vedic homams, dosha nivaran pujas, and temple rituals
          conducted by accomplished Vedic pandits with dedicated Sankalp
          tailored to your lineage.
        </p>
      </header>

      {/* Trust Badges */}
      <div className="flex flex-wrap gap-3 mb-5">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#f6f2f7] px-4 py-1.5 text-[#504534] text-sm font-medium">
          <BadgeCheck size={18} className="text-[var(--gold-dark)]" />
          100% Certified Vedic Pandits
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#f6f2f7] px-4 py-1.5 text-[#504534] text-sm font-medium">
          <Award size={18} className="text-[var(--gold-dark)]" />
          Individual Sankalp with Name & Gotra
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-[#f6f2f7] px-4 py-1.5 text-[#504534] text-sm font-medium">
          <Package size={18} className="text-[var(--gold-dark)]" />
          Sacred Prasad Dispatched Post Ritual
        </span>
      </div>

      {/* Filter Bar */}
      <section className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 mb-5">
        <nav className="flex flex-wrap gap-3" aria-label="Puja categories">
          {pujaCategories.map((category) => (
            <button
              key={category}
              className={`flex-none border-0 rounded-full px-5 py-2.5 text-sm cursor-pointer transition-all ${
                activeCategory === category
                  ? "bg-[var(--ink)] text-white font-semibold"
                  : "bg-[#f6f2f7] text-[#504534] font-medium hover:bg-[#e5e5e5]"
              }`}
              onClick={() => {
                setActiveCategory(category);
                setPage(1);
              }}
            >
              {category}
            </button>
          ))}
        </nav>
        <label className="flex items-center gap-3 h-[46px] px-4 rounded-full bg-[#f6f2f7] text-[#8b7b67] w-full lg:w-auto">
          <Search size={19} />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search pujas..."
            className="min-w-0 w-full border-0 outline-0 bg-transparent text-[var(--ink)] text-[15px] placeholder:text-[#8b7b67]"
          />
        </label>
      </section>

      {/* Featured Pujas Section */}
      <section className="mb-8">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="m-0 text-[26px] leading-[1.2] tracking-[-1px] font-bold text-[var(--ink)]">
              Featured & Auspicious Pujas
            </h2>
            <p className="text-[#504534] text-sm mt-1">
              Highly recommended rituals for planetary alignment and spiritual
              breakthrough
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleFeaturedPrev}
              disabled={featuredIndex === 0}
              className="w-10 h-10 rounded-full border border-[var(--line)] bg-[#E4E1E6] flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleFeaturedNext}
              disabled={featuredIndex === maxFeaturedIndex}
              className="w-10 h-10 rounded-full border border-[var(--line)] bg-[#E4E1E6] flex items-center justify-center cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300">
          {visibleFeaturedPujas.map((puja, index) => (
            <article
              key={`${puja.title}-${featuredIndex + index}`}
              className="bg-white border border-[var(--line)] rounded-[24px] overflow-hidden"
            >
              <div className="relative h-[200px] min-[1101px]:h-[170px] bg-[#f6f2f7]">
                <Image
                  src={puja.image}
                  alt={puja.title}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-[var(--ink)] text-xs font-semibold px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                  <Church size={12} className="text-[var(--gold-dark)]" />
                  {puja.temple}
                </span>
                <span className="absolute bottom-3 right-3 bg-[#7D5800] text-[#fff4d4] text-sm px-4 py-2 rounded-[32px]">
                  {puja.price}
                </span>
              </div>
              <div className="p-5 min-[1101px]:p-4">
                <div className="flex items-center gap-2 text-[#8b7b67] text-xs mb-2">
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {puja.duration}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Users size={12} />
                    {puja.pandits} Pandits
                  </span>
                </div>
                <h3 className="font-bold text-[var(--ink)] text-lg min-[1101px]:text-[17px] mb-2">
                  {puja.title}
                </h3>
                <p className="text-[#504534] text-sm leading-[1.5] mb-3 line-clamp-2">
                  {puja.description}
                </p>
                <div className="border-t border-[var(--line)] my-3"></div>
                <div className="flex items-center justify-between">
                  <span className="text-[#504534] font-semibold  text-xs whitespace-nowrap">
                    Includes Prasad & Video
                  </span>
                  <Link
                    href={`/puja/${puja.slug}`}
                    className="rounded-full bg-[var(--gold)] px-4 py-2 min-[1101px]:py-1.5 text-sm font-semibold text-[#604500] no-underline flex items-center gap-2 whitespace-nowrap"
                  >
                    View Details
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* All Pujas Section */}
      <section className="mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="m-0 text-[28px] leading-[1.2] tracking-[-1px] font-bold text-[var(--ink)]">
            All Vedic Puja Services - {filteredPujas.length} Rituals Available
          </h2>
        </div>
        {paginatedPujas.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {paginatedPujas.map((puja, index) => (
                <article
                  key={`${puja.title}-${index}`}
                  className="flex min-h-[290px] flex-col rounded-[34px] border border-[#eee9ed] bg-white p-8 max-[650px]:min-h-[260px] max-[650px]:rounded-[27px] max-[650px]:p-6"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="rounded-full bg-[#f0ecef] px-4 py-1.5 text-[12px] font-semibold tracking-[0.02em] text-[#514634] max-[650px]:px-3 max-[650px]:text-[10px]">
                      {puja.category}
                    </span>
                    <div className="shrink-0 text-[20px] font-semibold leading-none text-[#805900] max-[650px]:text-[17px]">
                      {puja.price}
                    </div>
                  </div>
                  <h3 className="m-0 text-[20px] font-semibold leading-[1.2] text-[#211e23] max-[650px]:text-[17px]">
                    {puja.title}
                  </h3>
                  <p className="mt-2 mb-0 text-[14px] leading-[1.4] text-[#504534] max-[650px]:text-[11px]">
                    {puja.description}
                  </p>
                  <div className="mt-auto border-t border-[#eee9ed] pt-5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 text-[12px] font-medium capitalize text-[#514634] max-[650px]:text-[10px]">
                        <Clock size={16} aria-hidden="true" />
                        {puja.duration}
                      </span>
                      <Link
                        href={`/puja/${getPujaCatalogSlug(puja.title)}/booking`}
                        className="inline-flex items-center justify-center rounded-full border-0 bg-[#eee9ed] px-6 py-3 text-[12px] font-medium text-[#211e23] no-underline max-[650px]:px-5 max-[650px]:py-2.5 max-[650px]:text-[10px]"
                      >
                        Book Puja
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
            {/* Pagination */}
            <nav
              className="flex items-center justify-center px-0 py-[29px] text-sm text-[#504534]"
              aria-label="Puja pagination"
            >
              <div className="flex items-center gap-3">
                <button
                  disabled={page === 1}
                  onClick={() => setPage(Math.max(1, page - 1))}
                  className="inline-flex h-12 items-center gap-2 rounded-full border-0 bg-[#f6f2f7] px-5 font-semibold text-[#665d52] transition-colors hover:bg-[#ece8ed] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ChevronLeft size={16} aria-hidden="true" />
                  Previous
                </button>
                {[1, 2, 3].map((number) => (
                  <button
                    key={number}
                    aria-current={page === number ? "page" : undefined}
                    className={`h-12 w-12 rounded-full border-0 transition-colors ${
                      page === number
                        ? "bg-[#302f33] font-semibold text-white"
                        : "bg-[#f6f2f7] text-[#504534] hover:bg-[#ece8ed]"
                    }`}
                    onClick={() => setPage(number)}
                  >
                    {number}
                  </button>
                ))}
                {totalPages > 3 && <span>…</span>}
                {totalPages > 3 && (
                  <button
                    onClick={() => setPage(totalPages)}
                    className="h-12 w-12 rounded-full border-0 bg-[#f6f2f7] text-[#504534] transition-colors hover:bg-[#ece8ed]"
                  >
                    {totalPages}
                  </button>
                )}
                <button
                  onClick={() => setPage(Math.min(totalPages, page + 1))}
                  disabled={page === totalPages}
                  className="inline-flex h-12 items-center gap-2 rounded-full border-0 bg-[#f6f2f7] px-5 font-semibold text-[#665d52] transition-colors hover:bg-[#ece8ed] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </div>
            </nav>
          </>
        ) : (
          <div className="grid justify-items-center px-5 py-[50px] border border-[var(--line)] bg-white text-[var(--muted)] text-center">
            <Search size={28} />
            <h2 className="mt-3 text-[var(--ink)]">No pujas found</h2>
            <p className="mt-[5px] mb-[15px]">
              Try changing your search or filters to see more pujas.
            </p>
            <button
              onClick={resetFilters}
              className="border-0 rounded-[99px] bg-[var(--gold)] px-[17px] py-[9px] font-[650] cursor-pointer hover:bg-[#e09e1e] transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}
      </section>

      {/* How It Works Section */}
      <section aria-labelledby="puja-process-title bg-[#F6F2F7]">
        <h2
          id="puja-process-title"
          className="m-0 text-center text-[clamp(30px,2.4vw,42px)] leading-[1.15] font-bold tracking-[-1.2px] text-[var(--ink)]"
        >
          How AstroMul Puja Seva Works
        </h2>
        <p className="mx-auto mt-4 mb-0 max-w-[900px] text-center text-[16px] leading-[1.45] text-[#665b49]">
          A seamless bridge between ancient temple traditions and transparent
          digital participation.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          <div className="min-h-[240px] rounded-[40px] border border-[#f0ebf0] bg-white p-6 max-[650px]:min-h-[200px] max-[650px]:rounded-[28px] max-[650px]:p-5">
            <div className="mb-4 inline-flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[var(--gold)] text-[34px] font-bold text-[#604500] max-[650px]:h-14 max-[650px]:w-14 max-[650px]:text-[28px]">
              1
            </div>
            <h3 className="mb-2 text-[22px] leading-[1.25] font-semibold text-[var(--ink)] max-[650px]:text-[17px]">
              Select Ritual & Kshetra
            </h3>
            <p className="m-0 text-[15px] leading-[1.5] text-[#504534] max-[650px]:text-[13px]">
              Choose the desired Vedic puja from our catalog of verified temples
              and sacred sites across India.
            </p>
          </div>

          <div className="min-h-[240px] rounded-[40px] border border-[#f0ebf0] bg-white p-6 max-[650px]:min-h-[200px] max-[650px]:rounded-[28px] max-[650px]:p-5">
            <div className="mb-4 inline-flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[var(--gold)] text-[34px] font-bold text-[#604500] max-[650px]:h-14 max-[650px]:w-14 max-[650px]:text-[28px]">
              2
            </div>
            <h3 className="mb-2 text-[22px] leading-[1.25] font-semibold text-[var(--ink)] max-[650px]:text-[17px]">
              Enter Sankalp Details
            </h3>
            <p className="m-0 text-[15px] leading-[1.5] text-[#504534] max-[650px]:text-[13px]">
              Provide your full name, birth details, Gotra, and specific prayer
              intentions for personalized invocation.
            </p>
          </div>

          <div className="min-h-[240px] rounded-[40px] border border-[#f0ebf0] bg-white p-6 max-[650px]:min-h-[200px] max-[650px]:rounded-[28px] max-[650px]:p-5">
            <div className="mb-4 inline-flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[var(--gold)] text-[34px] font-bold text-[#604500] max-[650px]:h-14 max-[650px]:w-14 max-[650px]:text-[28px]">
              3
            </div>
            <h3 className="mb-2 text-[22px] leading-[1.25] font-semibold text-[var(--ink)] max-[650px]:text-[17px]">
              Pandits Perform Puja
            </h3>
            <p className="m-0 text-[15px] leading-[1.5] text-[#504534] max-[650px]:text-[13px]">
              Accomplished Vedic priests execute precise mantras, havans, and
              offerings on your designated date.
            </p>
          </div>

          <div className="min-h-[240px] rounded-[40px] border border-[#FBF8FC] bg-white p-6 max-[650px]:min-h-[200px] max-[650px]:rounded-[28px] max-[650px]:p-5">
            <div className="mb-4 inline-flex h-[55px] w-[55px] items-center justify-center rounded-full bg-[var(--gold)] text-[34px] font-bold text-[#604500] max-[650px]:h-14 max-[650px]:w-14 max-[650px]:text-[28px]">
              4
            </div>
            <h3 className="mb-2 text-[22px] leading-[1.25] font-semibold text-[var(--ink)] max-[650px]:text-[17px]">
              Video & Prasad Delivery
            </h3>
            <p className="m-0 text-[15px] leading-[1.5] text-[#504534] max-[650px]:text-[13px]">
              Receive recorded video highlights of your ritual along with
              blessed sacred prasad shipped to your address.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
