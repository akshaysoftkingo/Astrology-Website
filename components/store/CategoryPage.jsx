"use client";

import Image from "next/image";
import { collections } from "@/data/store/categories";
import { getProductHref } from "@/data/store/products";
import StoreBenefits from "@/components/store/StoreBenefits";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  BadgeCheck,
  Check,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Grid2X2,
  Heart,
  List,
  SlidersHorizontal,
  ShoppingBag,
  Sparkles,
  Star,
} from "lucide-react";

const numberFormat = new Intl.NumberFormat("en-IN");
const PRICE_MIN = 500;
const PRICE_MAX = 25000;
const PRODUCTS_PER_PAGE = 6;

function ProductTile({ product, saved, onToggleSave, listView, categorySlug }) {
  const href = getProductHref(product.title, categorySlug);
  return (
    <article
      className={`group overflow-hidden rounded-[22px] border border-[#f0ebf0] bg-white shadow-[0_2px_10px_#39241608] transition hover:shadow-[0_6px_18px_#39241612] ${listView ? "sm:flex" : ""}`}
    >
      <div
        className={`relative overflow-hidden bg-[#f5f2ef] ${listView ? "aspect-[1.25] sm:w-56 sm:shrink-0" : "aspect-[1.5]"}`}
      >
        <Link href={href} className="block h-full w-full">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 700px) 90vw, 30vw"
            className="object-contain transition duration-300 group-hover:scale-[1.04]"
          />
        </Link>
        <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-[#f3ae1c] px-3 py-1 text-[10px] font-bold text-[#624400]">
          {product.badge}
        </span>
        <button
          onClick={onToggleSave}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#786e69] shadow-sm"
        >
          <Heart
            size={17}
            fill={saved ? "#ef4444" : "none"}
            className={saved ? "text-red-500" : ""}
          />
        </button>
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-[#6d6259]">
          <span className="inline-flex items-center gap-1 font-semibold text-[#302b2d]">
            <Star size={13} fill="#f3ae1c" className="text-[#f3ae1c]" />{" "}
            {product.rating}
          </span>
          <span>•</span>
          <span className="text-[#8a6415]">{product.origin}</span>
        </div>
        <Link href={href} className="text-inherit no-underline">
          <h2 className="mb-1 mt-0 line-clamp-2 text-base font-bold leading-snug text-[#211e23] transition-colors group-hover:text-[#90650a] sm:text-lg">
            {product.title}
          </h2>
        </Link>
        <p className="mb-4 mt-1 line-clamp-2 text-sm leading-5 text-[#71685c]">
          {product.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#f3eff2] pt-3">
          <div>
            <div className="flex items-baseline gap-2">
              <b className="text-lg font-bold">{product.price}</b>
              <del className="text-xs text-[#9a9189]">{product.old}</del>
            </div>
            <span className="text-xs font-semibold text-[#9b4f2d]">
              {product.discount}% OFF · {product.stock}
            </span>
          </div>
          <Link
            href={href}
            className="inline-flex items-center gap-2 rounded-full bg-[#f3ae1c] px-5 py-2.5 text-sm font-bold text-[#503900] no-underline shadow-[0_3px_10px_#d18e2930] transition hover:bg-[#e99e00]"
          >
            <ShoppingBag size={16} /> View
          </Link>
        </div>
      </div>
    </article>
  );
}

function matchesFacet(product, group, option) {
  const text =
    `${product.title} ${product.description} ${product.badge} ${product.origin}`.toLowerCase();
  const normalizedOption = option.split(" (")[0].toLowerCase();
  const includesAny = (...terms) => terms.some((term) => text.includes(term));

  if (group === "Rudraksha Mukhi") {
    const mukhi = normalizedOption.match(/\d+/)?.[0];
    return Boolean(
      mukhi && new RegExp(`\\b${mukhi}\\s*mukhi\\b`, "i").test(text),
    );
  }
  if (
    group === "Product Type" ||
    group === "Jewellery Type" ||
    group === "Accessory Type"
  ) {
    if (/single bead/i.test(option))
      return (
        /bead|mukhi/i.test(text) &&
        !/mala|bracelet|pendant/i.test(product.title)
      );
    if (/mala|japa|chanting/i.test(option))
      return /mala|kantha|japa/i.test(text);
    if (/bracelet|kada/i.test(option)) return /bracelet|kada/i.test(text);
    if (/pendant|locket/i.test(option)) return /pendant|locket/i.test(text);
    if (/ring/i.test(option)) return /ring/i.test(text);
    if (/necklace/i.test(option)) return /necklace/i.test(text);
    if (/japa bag/i.test(option)) return /japa bag/i.test(text);
    if (/shankh|bell/i.test(option))
      return /shankh|conch|bell|ghanti/i.test(text);
    if (/singing bowl/i.test(option)) return /singing bowl/i.test(text);
    if (/meditation cushion/i.test(option)) return /cushion/i.test(text);
  }
  if (group === "Origin & Certification" || group === "Certification") {
    if (/nepal origin/i.test(option)) return /nepal/i.test(text);
    if (/indonesian/i.test(option)) return /indonesia|java/i.test(text);
    if (/lab x-ray|lab certified/i.test(option))
      return /lab certified|lab grade|certified/i.test(text);
    if (/pran pratishtha/i.test(option))
      return /energized|consecrated|pratishtha/i.test(text);
    if (/natural untreated/i.test(option))
      return /natural|untreated/i.test(text);
    if (/origin verified/i.test(option)) return Boolean(product.origin);
  }
  if (group === "Gemstone") {
    if (/yellow sapphire/i.test(option))
      return includesAny("yellow sapphire", "pukhraj");
    if (/blue sapphire/i.test(option))
      return includesAny("blue sapphire", "neelam");
    if (/emerald/i.test(option)) return includesAny("emerald", "panna");
    if (/ruby/i.test(option)) return includesAny("ruby", "manikya");
    if (/pearl/i.test(option)) return includesAny("pearl", "basra");
    if (/red coral/i.test(option))
      return includesAny("red coral", "moonga", "coral");
  }
  if (group === "Stone") {
    if (/natural gemstone/i.test(option))
      return includesAny("natural", "pukhraj", "emerald", "ruby");
    return includesAny(normalizedOption);
  }
  if (group === "Material") {
    if (/natural & organic/i.test(option))
      return includesAny("natural", "organic");
    const material = normalizedOption.replace("pure ", "");
    return includesAny(material);
  }
  if (group === "Metal") {
    if (/925 sterling silver/i.test(option))
      return includesAny("925 silver", "sterling silver");
    if (/gold plated/i.test(option))
      return includesAny("gold plated", "gold finish");
    return includesAny(normalizedOption);
  }
  if (group === "Stone Profile") {
    return includesAny(normalizedOption);
  }
  if (group === "Yantra Type") {
    const term = normalizedOption.replace(" yantra", "");
    return includesAny(term, term.replace("shree", "shree"));
  }
  if (
    group === "Ritual" ||
    group === "Kit Type" ||
    group === "Use" ||
    group === "Practice"
  ) {
    const aliases = {
      "daily pooja": ["daily", "griha pooja", "home worship"],
      "havan & homam": ["havan", "homam"],
      "aarti & diya": ["aarti", "diya"],
      "pooja kit": ["pooja kit", "griha pooja kit"],
      "complete kit": ["kit", "complete set"],
      "individual items": ["kalash", "diya", "set", "spoon"],
      "pooja vessels": ["kalash", "panchpatra", "achmani", "copper"],
      "home mandir": ["mandir", "home", "puja", "yantra", "shankh"],
      "office & vastu": ["vastu", "office", "yantra"],
      "pocket yantra": ["pocket", "locket"],
      meditation: ["meditation", "singing bowl", "cushion"],
      "japa & chanting": ["japa", "mala", "beads"],
    };
    const terms = aliases[normalizedOption] || [normalizedOption];
    return includesAny(...terms);
  }

  return text.includes(normalizedOption);
}

function toggleFacet(current, group, option) {
  const currentGroup = current[group] || [];
  const nextGroup = currentGroup.includes(option)
    ? currentGroup.filter((item) => item !== option)
    : [...currentGroup, option];
  return { ...current, [group]: nextGroup };
}

export default function StoreCategoryPage({ categorySlug }) {
  const collection = collections[categorySlug] || collections.rudraksha;
  const [activeTab, setActiveTab] = useState(0);
  const [draftFilters, setDraftFilters] = useState({});
  const [activeFilters, setActiveFilters] = useState({});
  const [minPrice, setMinPrice] = useState("500");
  const [maxPrice, setMaxPrice] = useState("25000");
  const [priceRange, setPriceRange] = useState([500, 25000]);
  const [sort, setSort] = useState("Recommended");
  const [listView, setListView] = useState(false);
  const [savedItems, setSavedItems] = useState([]);
  const [page, setPage] = useState(1);
  const minSliderValue = Math.max(
    PRICE_MIN,
    Math.min(Number(minPrice) || PRICE_MIN, PRICE_MAX),
  );
  const maxSliderValue = Math.max(
    PRICE_MIN,
    Math.min(Number(maxPrice) || PRICE_MAX, PRICE_MAX),
  );
  const minSliderPercent =
    ((minSliderValue - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const maxSliderPercent =
    ((maxSliderValue - PRICE_MIN) / (PRICE_MAX - PRICE_MIN)) * 100;
  const products = useMemo(
    () =>
      collection.products.map(
        (
          [title, description, price, old, image, badge, origin, stock],
          index,
        ) => {
          const current = Number(price.replace(/\D/g, ""));
          const previous = Number(old.replace(/\D/g, ""));
          return {
            title,
            description,
            price,
            old,
            image,
            badge,
            origin,
            stock,
            current,
            discount: Math.round((1 - current / previous) * 100),
            rating: [
              "4.9 (1,420)",
              "5.0 (310)",
              "4.8 (540)",
              "4.9 (2,150)",
              "4.9 (180)",
              "4.8 (215)",
              "5.0 (95)",
              "5.0 (64)",
              "4.7 (420)",
            ][index],
          };
        },
      ),
    [collection],
  );
  const visibleProducts = useMemo(() => {
    let result = products.filter(
      (product) =>
        product.current >= priceRange[0] && product.current <= priceRange[1],
    );
    const selectedGroups = Object.entries(activeFilters).filter(
      ([, selected]) => selected.length > 0,
    );
    if (selectedGroups.length)
      result = result.filter((product) =>
        selectedGroups.every(([group, selected]) =>
          selected.some((option) => matchesFacet(product, group, option)),
        ),
      );
    if (activeTab > 0)
      result = result.filter(
        (product) =>
          product.title
            .toLowerCase()
            .includes(
              collection.subcategories[activeTab].split(" ")[0].toLowerCase(),
            ) ||
          product.description
            .toLowerCase()
            .includes(
              collection.subcategories[activeTab].split(" ")[0].toLowerCase(),
            ),
      );
    if (sort === "Price: Low to High")
      result.sort((a, b) => a.current - b.current);
    if (sort === "Price: High to Low")
      result.sort((a, b) => b.current - a.current);
    if (sort === "Top Rated")
      result.sort(
        (a, b) => Number(b.rating.slice(0, 3)) - Number(a.rating.slice(0, 3)),
      );
    return result;
  }, [products, priceRange, activeFilters, activeTab, sort, collection]);
  const pageCount = Math.max(
    1,
    Math.ceil(visibleProducts.length / PRODUCTS_PER_PAGE),
  );
  const rangeStart = visibleProducts.length
    ? (page - 1) * PRODUCTS_PER_PAGE + 1
    : 0;
  const rangeEnd = Math.min(page * PRODUCTS_PER_PAGE, visibleProducts.length);
  const shownProducts = visibleProducts.slice(
    (page - 1) * PRODUCTS_PER_PAGE,
    page * PRODUCTS_PER_PAGE,
  );
  const clearFilters = () => {
    setDraftFilters({});
    setActiveFilters({});
    setMinPrice("500");
    setMaxPrice("25000");
    setPriceRange([500, 25000]);
    setActiveTab(0);
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-[#fbf8fc] text-[#211e23]">
      <div className="mx-auto w-full max-w-[1640px] px-4 pb-14 pt-7 sm:px-6 lg:px-10 lg:pt-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-5 flex items-center gap-2 text-sm text-[#665b49]"
        >
          <Link
            className="inline-flex items-center gap-1.5 text-inherit no-underline hover:text-[#90650a]"
            href="/"
          >
            Home
          </Link>
          <ChevronRight size={14} />
          <Link
            className="text-inherit no-underline hover:text-[#90650a]"
            href="/store"
          >
            Store
          </Link>
          <ChevronRight size={14} />
          <span className="font-semibold text-[#211e23]">
            {collection.name}
          </span>
        </nav>

        <section className="relative mb-7 overflow-hidden rounded-[28px] bg-[linear-gradient(110deg,#2b2417,#514632)] px-6 py-8 text-white shadow-[0_8px_18px_#2b24171b] sm:px-10 sm:py-10 lg:px-12 lg:py-12">
          <div className="grid items-center gap-7 md:grid-cols-[1fr_300px] lg:grid-cols-[1fr_340px]">
            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-bold uppercase tracking-[.11em] text-[#f3ae1c]">
                <BadgeCheck size={18} /> {collection.origin}
              </p>
              <h1 className="mb-2 mt-0 max-w-[900px] text-3xl font-bold leading-tight tracking-[-.035em] sm:text-4xl lg:text-[42px]">
                {collection.headline}
              </h1>
              <p className="mb-4 max-w-[900px] text-sm leading-6 text-white/80 sm:text-base">
                {collection.description}
              </p>
              <div className="flex flex-wrap gap-2 text-xs font-semibold sm:text-sm">
                <span className="rounded-full bg-white/15 px-3 py-1.5">
                  ⛰ Carefully Selected
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1.5">
                  ▣ Individually Certified
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1.5">
                  ✦ Vedic Pooja Energized
                </span>
              </div>
            </div>
            <div className="relative hidden aspect-[1.8] overflow-hidden rounded-[26px] border border-white/20 bg-[#6a5332] shadow-xl md:block">
              <Image
                src={collection.image}
                alt={`${collection.name} collection`}
                fill
                sizes="340px"
                className="object-cover"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[#211e23]/75 px-3 py-1.5 text-xs font-bold text-white">
                Lab Grade A+
              </span>
            </div>
          </div>
        </section>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
          {collection.subcategories.map((name, index) => (
            <button
              key={name}
              onClick={() => {
                setActiveTab(index);
                setPage(1);
              }}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm font-semibold transition ${activeTab === index ? "bg-[#f3ae1c] text-[#2a2118] shadow-sm" : "bg-white text-[#504534] hover:bg-[#fff3d7]"}`}
            >
              {activeTab === index && "● "}
              {name}
              {index === 0 ? ` (${products.length})` : ""}
            </button>
          ))}
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)]">
          <aside className="rounded-[26px] bg-white p-5 shadow-[0_2px_12px_#3924160a] sm:p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="m-0 flex items-center gap-2 text-xl font-bold">
                <SlidersHorizontal size={20} className="text-[#987522]" />{" "}
                Filter Products
              </h2>
              <button
                onClick={clearFilters}
                className="text-xs font-semibold text-[#987522]"
              >
                Clear All
              </button>
            </div>
            <section className="mb-6 border-b border-[#f0ebf0] pb-5">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="m-0 text-base font-bold">Price Range</h3>
                <span className="text-sm font-semibold text-[#504534]">
                  ₹{numberFormat.format(Number(minPrice) || 0)} – ₹
                  {numberFormat.format(Number(maxPrice) || 0)}
                </span>
              </div>
              <div className="store-price-range-wrap mb-3">
                <div className="store-price-range-track" />
                <div
                  className="store-price-range-selected"
                  style={{
                    left: `${minSliderPercent}%`,
                    width: `${Math.max(0, maxSliderPercent - minSliderPercent)}%`,
                  }}
                />
                <input
                  aria-label="Maximum price slider"
                  className="store-price-range"
                  type="range"
                  min={PRICE_MIN}
                  max={PRICE_MAX}
                  step="100"
                  value={maxSliderValue}
                  onChange={(event) => {
                    const nextMax = Math.max(
                      Number(event.target.value),
                      minSliderValue + 100,
                    );
                    setMaxPrice(String(Math.min(PRICE_MAX, nextMax)));
                  }}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="text-xs font-semibold text-[#71685c]">
                  Min ₹
                  <input
                    type="number"
                    min={PRICE_MIN}
                    max={PRICE_MAX}
                    value={minPrice}
                    onChange={(event) => setMinPrice(event.target.value)}
                    className="mt-1 w-full rounded-md bg-[#f7f4f7] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#f3ae1c]"
                  />
                </label>
                <label className="text-xs font-semibold text-[#71685c]">
                  Max ₹
                  <input
                    type="number"
                    min={PRICE_MIN}
                    max={PRICE_MAX}
                    value={maxPrice}
                    onChange={(event) => setMaxPrice(event.target.value)}
                    className="mt-1 w-full rounded-md bg-[#f7f4f7] px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-[#f3ae1c]"
                  />
                </label>
              </div>
              <button
                onClick={() => {
                  const nextMin = Math.max(
                    PRICE_MIN,
                    Math.min(Number(minPrice) || PRICE_MIN, PRICE_MAX),
                  );
                  const nextMax = Math.max(
                    nextMin,
                    Math.min(Number(maxPrice) || PRICE_MAX, PRICE_MAX),
                  );
                  setMinPrice(String(nextMin));
                  setMaxPrice(String(nextMax));
                  setPriceRange([nextMin, nextMax]);
                  setPage(1);
                }}
                className="mt-3 w-full rounded-full bg-[#f3ae1c] px-4 py-2.5 text-sm font-bold text-[#503900]"
              >
                Apply Range
              </button>
            </section>
            {collection.filters.map(([group, options]) => (
              <section
                key={group}
                className="mb-5 border-b border-[#f0ebf0] pb-4 last:border-0"
              >
                <h3 className="mb-3 mt-0 text-base font-bold">{group}</h3>
                <div className="space-y-2.5">
                  {options.map((option) => {
                    const checked = (draftFilters[group] || []).includes(
                      option,
                    );
                    const matchCount = products.filter((product) =>
                      matchesFacet(product, group, option),
                    ).length;
                    const disabled = matchCount === 0;
                    return (
                      <label
                        key={option}
                        className={`group flex items-center gap-2.5 text-sm ${disabled ? "cursor-not-allowed text-[#a8a1a6]" : "cursor-pointer text-[#403b3a]"}`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          disabled={disabled}
                          onChange={() =>
                            setDraftFilters((current) =>
                              toggleFacet(current, group, option),
                            )
                          }
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-[4px] border transition ${checked ? "border-[#f3ae1c] bg-[#f3ae1c] text-white" : "border-[#cfc7cf] bg-white text-transparent group-hover:border-[#d99600]"} peer-focus-visible:ring-2 peer-focus-visible:ring-[#f3ae1c] peer-focus-visible:ring-offset-2`}
                        >
                          {checked && <Check size={13} strokeWidth={3} />}
                        </span>
                        <span className="flex-1">{option}</span>
                        <span
                          className={`text-xs ${disabled ? "text-[#aaa3a7]" : "text-[#71685c]"}`}
                        >
                          ({matchCount})
                        </span>
                      </label>
                    );
                  })}
                </div>
              </section>
            ))}
            <button
              onClick={() => {
                setActiveFilters(draftFilters);
                setPage(1);
              }}
              className="w-full rounded-full bg-[#f3ae1c] px-4 py-3 text-sm font-bold text-[#503900] shadow-[0_4px_12px_#d18e2930]"
            >
              Apply Filters
            </button>
            <button
              onClick={clearFilters}
              className="mt-3 w-full py-2 text-sm font-semibold text-[#504534]"
            >
              Reset All Filters
            </button>
            <div className="mt-5 flex gap-3 rounded-2xl bg-[#f6f2f7] p-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#fff0d2] text-[#987522]">
                <Sparkles size={19} />
              </span>
              <div>
                <b className="text-sm">Need Vedic advice?</b>
                <p className="mb-0 mt-1 text-xs leading-5 text-[#71685c]">
                  Ask our astrologer which {collection.name.toLowerCase()} suits
                  your spiritual practice.
                </p>
              </div>
            </div>
          </aside>

          <section className="min-w-0">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-full bg-white px-5 py-3 shadow-[0_2px_10px_#39241608]">
              <p className="m-0 text-sm text-[#504534]">
                Showing{" "}
                <b>
                  {rangeStart}–{rangeEnd}
                </b>{" "}
                of {visibleProducts.length} items
              </p>
              <div className="ml-auto flex items-center gap-2">
                <label className="flex items-center gap-2 text-xs font-semibold text-[#504534]">
                  Sort by:
                  <span className="relative">
                    <select
                      value={sort}
                      onChange={(event) => setSort(event.target.value)}
                      className="appearance-none rounded-full bg-[#f6f2f7] py-2.5 pl-4 pr-9 text-sm outline-none"
                    >
                      <option>Recommended</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Top Rated</option>
                    </select>
                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                    />
                  </span>
                </label>
                <div className="hidden items-center gap-1 rounded-full bg-[#f6f2f7] p-1 sm:flex">
                  <button
                    onClick={() => setListView(false)}
                    aria-label="Grid view"
                    className={`grid h-9 w-9 place-items-center rounded-full ${!listView ? "bg-white shadow-sm" : ""}`}
                  >
                    <Grid2X2 size={17} />
                  </button>
                  <button
                    onClick={() => setListView(true)}
                    aria-label="List view"
                    className={`grid h-9 w-9 place-items-center rounded-full ${listView ? "bg-white shadow-sm" : ""}`}
                  >
                    <List size={17} />
                  </button>
                </div>
              </div>
            </div>
            {shownProducts.length ? (
              <div
                className={
                  listView
                    ? "grid gap-4"
                    : "grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                }
              >
                {shownProducts.map((product) => (
                  <ProductTile
                    key={product.title}
                    product={product}
                    categorySlug={categorySlug}
                    saved={savedItems.includes(product.title)}
                    onToggleSave={() =>
                      setSavedItems((items) =>
                        items.includes(product.title)
                          ? items.filter((item) => item !== product.title)
                          : [...items, product.title],
                      )
                    }
                    listView={listView}
                  />
                ))}
              </div>
            ) : (
              <div className="rounded-3xl bg-white px-6 py-16 text-center">
                <h2 className="m-0 text-xl font-bold">No matching products</h2>
                <p className="mb-0 mt-2 text-sm text-[#71685c]">
                  Try changing the selected filters or price range.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-5 rounded-full bg-[#f3ae1c] px-5 py-2.5 text-sm font-bold"
                >
                  Clear filters
                </button>
              </div>
            )}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-full bg-white px-5 py-3 shadow-[0_2px_10px_#39241608]">
              <p className="m-0 text-sm text-[#504534]">
                Showing {rangeStart}–{rangeEnd} of {visibleProducts.length}{" "}
                items
              </p>
              <div className="flex items-center gap-1">
                <button
                  aria-label="Previous page"
                  disabled={page === 1}
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  className="inline-flex h-9 items-center gap-1 rounded-full bg-[#f6f2f7] px-3 text-sm font-semibold text-[#504534] enabled:hover:bg-[#fff3d7] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <ChevronLeft size={15} /> Prev
                </button>
                {Array.from({ length: pageCount }, (_, index) => index + 1).map(
                  (number) => (
                    <button
                      key={number}
                      onClick={() => setPage(number)}
                      aria-current={page === number ? "page" : undefined}
                      className={`h-9 min-w-9 rounded-full px-3 text-sm font-semibold ${page === number ? "bg-[#f3ae1c]" : "bg-[#f6f2f7]"}`}
                    >
                      {number}
                    </button>
                  ),
                )}
                <button
                  aria-label="Next page"
                  disabled={page === pageCount}
                  onClick={() =>
                    setPage((current) => Math.min(pageCount, current + 1))
                  }
                  className="inline-flex h-9 items-center gap-1 rounded-full bg-[#f6f2f7] px-3 text-sm font-semibold text-[#504534] enabled:hover:bg-[#fff3d7] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>
            </div>
          </section>
        </div>
        <StoreBenefits className="mt-10" />
      </div>
    </main>
  );
}

export { collections };
