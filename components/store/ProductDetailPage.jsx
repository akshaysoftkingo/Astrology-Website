"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Award,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronRight,
  Heart,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import { formatINR } from "@/data/store/products";
import { addItemToCart } from "@/data/store/cart";

const TABS = [
  "Description",
  "Product Specifications",
  "Benefits & Significance",
  "Certification & Authenticity",
  "Shipping & Returns",
];

function StarRow({ count = 5, size = 14 }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-hidden="true">
      {Array.from({ length: count }, (_, idx) => (
        <Star key={idx} size={size} fill="#8b5d00" className="text-[#8b5d00]" />
      ))}
    </span>
  );
}

export default function ProductDetailPage({ product, relatedProducts }) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [saved, setSaved] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [buyNowOpen, setBuyNowOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [pinCode, setPinCode] = useState("");
  const [pinStatus, setPinStatus] = useState({
    type: "default",
    message:
      "Usually delivered within 3–5 business days. Energized before dispatch.",
  });
  const [relatedAddedSlug, setRelatedAddedSlug] = useState(null);

  const selectedOption =
    product.options[selectedOptionIndex] || product.options[0];
  const unitPrice = Math.max(
    250,
    product.numericPrice + (selectedOption?.priceDelta || 0),
  );
  const unitOldPrice = Math.max(
    unitPrice + 200,
    product.numericOldPrice + (selectedOption?.priceDelta || 0),
  );
  const discountPercent = Math.round((1 - unitPrice / unitOldPrice) * 100);
  const activeImage = product.gallery[activeImageIndex] || product.image;
  const formattedCount = new Intl.NumberFormat("en-IN").format(
    product.reviewCount,
  );

  const handleAddToCart = () => {
    addItemToCart({
      title: product.title,
      categorySlug: product.categorySlug,
      slug: product.slug,
      href: product.href,
      eyebrow: product.eyebrow,
      image: product.image,
      variant: selectedOption?.label || "Standard",
      badgeText: "Lab Verified",
      price: unitPrice,
      oldPrice: unitOldPrice,
      quantity,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2200);
  };

  const handleCheckPin = (event) => {
    event.preventDefault();
    const cleaned = pinCode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPinStatus({
        type: "error",
        message: "Please enter a valid 6-digit Indian PIN code (e.g. 110001).",
      });
      return;
    }
    setPinStatus({
      type: "success",
      message: `Express delivery available for PIN ${cleaned} — estimated arrival in 3–4 business days.`,
    });
  };

  return (
    <main className="min-h-screen bg-[#fbf8fc] text-[#211e23]">
      <div className="mx-auto w-full max-w-[1640px] px-4 pb-16 pt-5 sm:px-6 sm:pt-6 lg:px-10 lg:pt-7">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="page-breadcrumb mb-4 flex flex-wrap items-center gap-1.5 text-[13px] text-[#665b49]"
        >
          <Link
            href="/"
            className="text-inherit no-underline hover:text-[#90650a]"
          >
            Home
          </Link>
          <ChevronRight
            size={14}
            aria-hidden="true"
            className="text-[#a89d8f]"
          />
          <Link
            href="/store"
            className="text-inherit no-underline hover:text-[#90650a]"
          >
            Store
          </Link>
          <ChevronRight
            size={14}
            aria-hidden="true"
            className="text-[#a89d8f]"
          />
          <Link
            href={`/store/${product.categorySlug}`}
            className="text-inherit no-underline hover:text-[#90650a]"
          >
            {product.categoryName}
          </Link>
          <ChevronRight
            size={14}
            aria-hidden="true"
            className="text-[#a89d8f]"
          />
          <span className="font-semibold text-[#211e23]">{product.title}</span>
        </nav>

        {/* Product Hero Section */}
        <section className="grid grid-cols-1 gap-7 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch lg:gap-10">
          {/* Left: Gallery */}
          <div className="flex w-full flex-col lg:h-full">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] border border-[#eee8ef] bg-[#f5f2ef] shadow-[0_4px_20px_#3924160a] lg:aspect-auto lg:min-h-[400px] lg:flex-1">
              <Image
                src={activeImage}
                alt={product.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-contain"
              />
              <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#211e23] shadow-sm backdrop-blur-sm">
                <BadgeCheck size={14} className="text-[#987522]" />
                Lab Certified
              </span>
              <div className="absolute right-3.5 top-3.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSaved((prev) => !prev)}
                  aria-label={
                    saved ? "Remove from wishlist" : "Save to wishlist"
                  }
                  className="grid h-8 w-8 place-items-center rounded-full bg-white/95 text-[#504534] shadow-sm transition hover:scale-105"
                >
                  <Heart
                    size={15}
                    fill={saved ? "#ef4444" : "none"}
                    className={saved ? "text-red-500" : ""}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label="Zoom product image"
                  className="grid h-8 w-8 place-items-center rounded-full bg-white/95 text-[#504534] shadow-sm transition hover:scale-105"
                >
                  <ZoomIn size={15} />
                </button>
              </div>
            </div>

            <div className="mt-3 grid shrink-0 grid-cols-4 gap-2.5 sm:gap-3">
              {product.gallery.map((thumb, index) => {
                const isActive = index === activeImageIndex;
                return (
                  <button
                    key={`${thumb}-${index}`}
                    type="button"
                    onClick={() => setActiveImageIndex(index)}
                    aria-label={`View thumbnail ${index + 1}`}
                    className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-[#f5f2ef] transition ${
                      isActive
                        ? "border-2 border-[#f3ae1c] ring-2 ring-[#f3ae1c]/20"
                        : "border border-[#eee8ef] opacity-85 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={thumb}
                      alt={`${product.title} view ${index + 1}`}
                      fill
                      sizes="(max-width: 1024px) 22vw, 11vw"
                      className="object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Details & Purchase Controls */}
          <div className="flex flex-col">
            <div className="mb-2.5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff0ca] px-3 py-1 text-xs font-bold text-[#90650a]">
                <Sparkles size={12} />
                {product.badge}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#8b7b67]">
                {product.eyebrow}
              </span>
            </div>

            <h1 className="m-0 text-3xl font-bold leading-tight tracking-[-0.03em] text-[#211e23] sm:text-4xl">
              {product.title}
            </h1>

            <div className="mt-2.5 flex flex-wrap items-center gap-2 text-sm">
              <StarRow count={5} size={15} />
              <span className="font-bold text-[#211e23]">{product.rating}</span>
              <a
                href="#reviews"
                className="text-[#71685c] no-underline hover:text-[#90650a] hover:underline"
              >
                ({formattedCount} Verified Reviews)
              </a>
            </div>

            {/* Price Banner */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#eee8ef] bg-[#f7f4f7] px-5 py-4">
              <div className="flex flex-wrap items-baseline gap-2.5">
                <strong className="text-3xl font-bold tracking-tight text-[#211e23]">
                  {formatINR(unitPrice)}
                </strong>
                <del className="text-base text-[#8a8179]">
                  {formatINR(unitOldPrice)}
                </del>
                <span className="rounded-full bg-[#fee4e2] px-2.5 py-0.5 text-xs font-bold text-[#b42318]">
                  {discountPercent}% OFF
                </span>
              </div>
              <span className="text-xs font-medium text-[#71685c]">
                Inclusive of all taxes
              </span>
            </div>

            {/* Short Description */}
            <p className="mb-0 mt-4 text-sm leading-6 text-[#504534] sm:text-[15px]">
              {product.description} Sourced directly with Vedic purity
              standards, individually lab-verified and consecrated prior to
              dispatch.
            </p>

            {/* Variant / Mounting Selector */}
            <div className="mt-5">
              <p className="mb-2 mt-0 text-xs font-semibold text-[#504534]">
                {product.optionLabel}
              </p>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {product.options.map((option, idx) => {
                  const active = idx === selectedOptionIndex;
                  return (
                    <button
                      key={option.label}
                      type="button"
                      onClick={() => setSelectedOptionIndex(idx)}
                      className={`rounded-full px-4 py-2.5 text-xs font-semibold transition sm:text-[13px] ${
                        active
                          ? "border-1 border-[#8b5d00] bg-[#EFAE241A] text-[#211e23]"
                          : "border border-[#e6dfe7] bg-white text-[#504534] hover:border-[#cbbec9]"
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Specs */}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl bg-[#f7f4f7] px-5 py-3.5 text-xs sm:text-[13px]">
              {product.quickSpecs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-center gap-1.5 whitespace-nowrap"
                >
                  <span className="text-[#71685c]">{spec.label}:</span>
                  <strong className="font-semibold text-[#211e23]">
                    {spec.value}
                  </strong>
                </div>
              ))}
            </div>

            {/* Quantity & Action Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#e6dfe7] bg-[#F0EDF1] px-2 py-1.5">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="grid h-8 w-8 place-items-center rounded-full text-[#504534] transition hover:bg-[#f6f2f7]"
                >
                  <Minus size={14} />
                </button>
                <span className="min-w-8 text-center text-sm font-bold text-[#211e23]">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="grid h-8 w-8 place-items-center rounded-full text-[#504534] transition hover:bg-[#f6f2f7]"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`inline-flex min-w-[148px] flex-1 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition ${
                  addedToCart
                    ? "border-[#0ba77a] bg-[#ecfdf5] text-[#067647]"
                    : "border-[#e6dfe7] bg-white text-[#211e23] hover:bg-[#f6f2f7]"
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check size={16} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingCart size={16} />
                    Add to Cart
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setBuyNowOpen(true)}
                className="inline-flex min-w-[148px] flex-1 items-center justify-center rounded-full bg-[#f3ae1c] px-6 py-3 text-sm font-bold text-[#503900] shadow-[0_4px_12px_#d18e2930] transition hover:bg-[#e99e00]"
              >
                Buy Now
              </button>
            </div>

            {/* Delivery & PIN Checker */}
            <div className="mt-5 rounded-2xl border border-[#eee8ef] bg-[#F6F2F7] p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-2 font-bold text-[#211e23]">
                  <Truck size={15} className="text-[#987522]" />
                  Delivery &amp; Estimated Time
                </span>
                <span className="font-bold text-[#0ba77a]">
                  Free Express Shipping
                </span>
              </div>
              <form onSubmit={handleCheckPin} className="flex gap-2">
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="Enter PIN Code (e.g. 110001)"
                  aria-label="Enter PIN Code"
                  className="min-w-0 flex-1 rounded-full border border-[#e6dfe7] bg-[#fbf8fc] px-4 py-2 text-xs text-[#211e23] outline-none focus:border-[#f3ae1c]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#211e23] px-5 py-2 text-xs font-bold text-white transition hover:bg-[#37333a]"
                >
                  Check
                </button>
              </form>
              <p
                className={`mb-0 mt-2.5 text-xs ${
                  pinStatus.type === "error"
                    ? "font-medium text-[#b42318]"
                    : pinStatus.type === "success"
                      ? "font-medium text-[#067647]"
                      : "text-[#71685c]"
                }`}
              >
                {pinStatus.message}
              </p>
            </div>

            {/* 3 Mini Trust Badges */}
            <div className="mt-4 grid grid-cols-3 gap-3 border-t border-[#eee8ef] pt-4 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#fff0ca] text-[#987522]">
                  <BadgeCheck size={16} />
                </span>
                <span className="text-[11px] font-semibold text-[#504534]">
                  100% Authentic
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#fff0ca] text-[#987522]">
                  <Award size={16} />
                </span>
                <span className="text-[11px] font-semibold text-[#504534]">
                  Lab Tested &amp; Sealed
                </span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[#fff0ca] text-[#987522]">
                  <PackageCheck size={16} />
                </span>
                <span className="text-[11px] font-semibold text-[#504534]">
                  Secure Packaging
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Tabbed Information Section */}
        <section className="mt-14 border-t border-[#eee8ef] pt-6">
          <div
            role="tablist"
            aria-label="Product details"
            className="flex gap-6 overflow-x-auto border-b border-[#eee8ef]"
          >
            {TABS.map((tab) => {
              const isSelected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab)}
                  className={`shrink-0 whitespace-nowrap border-b-2 pb-3.5 text-sm transition ${
                    isSelected
                      ? "border-[#f3ae1c] font-bold text-[#211e23]"
                      : "border-transparent font-medium text-[#71685c] hover:text-[#211e23]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="pt-8">
            {activeTab === "Description" && (
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h2 className="m-0 text-2xl font-bold tracking-[-0.02em] text-[#211e23]">
                    {product.descriptionSection.heading}
                  </h2>
                  <div className="mt-4 space-y-3 text-sm leading-6 text-[#504534]">
                    {product.descriptionSection.paragraphs.map((text, idx) => (
                      <p key={idx} className="m-0">
                        {text}
                      </p>
                    ))}
                  </div>
                  <ul className="mb-0 mt-5 list-none space-y-2.5 p-0">
                    {product.descriptionSection.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#211e23]"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-0.5 shrink-0 text-[#987522]"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="relative aspect-[1.55] overflow-hidden rounded-[22px] border border-[#eee8ef] bg-[#f4ece2] shadow-sm">
                  <Image
                    src={product.descriptionSection.featureImage}
                    alt={`${product.title} ritual presentation`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            )}

            {activeTab === "Product Specifications" && (
              <div className="overflow-hidden rounded-2xl border border-[#eee8ef] bg-white">
                <div className="grid grid-cols-1 divide-y divide-[#eee8ef] sm:grid-cols-2 sm:divide-x">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-center justify-between gap-4 px-5 py-4 text-sm"
                    >
                      <span className="text-[#71685c]">{spec.label}</span>
                      <strong className="text-right font-semibold text-[#211e23]">
                        {spec.value}
                      </strong>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "Benefits & Significance" && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="rounded-2xl border border-[#eee8ef] bg-white p-6">
                  <h2 className="m-0 text-xl font-bold text-[#211e23]">
                    Spiritual &amp; Vedic Benefits
                  </h2>
                  <ul className="mb-0 mt-4 list-none space-y-3 p-0">
                    {product.benefitsSection.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-2.5 text-sm leading-6 text-[#504534]"
                      >
                        <CheckCircle2
                          size={17}
                          className="mt-1 shrink-0 text-[#987522]"
                        />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-4 rounded-2xl border border-[#eee8ef] bg-white p-6">
                  <div>
                    <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#987522]">
                      Auspicious Usage / Wearing Day
                    </p>
                    <p className="mb-0 mt-1 text-sm font-semibold text-[#211e23]">
                      {product.benefitsSection.wearingDay}
                    </p>
                  </div>
                  <div className="border-t border-[#f0ebf0] pt-4">
                    <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#987522]">
                      Prescribed Vedic Mantra
                    </p>
                    <p className="mb-0 mt-1 text-sm font-semibold text-[#211e23]">
                      “{product.benefitsSection.mantra}”
                    </p>
                  </div>
                  <div className="border-t border-[#f0ebf0] pt-4">
                    <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#987522]">
                      Care &amp; Preservation
                    </p>
                    <p className="mb-0 mt-1 text-sm leading-6 text-[#504534]">
                      {product.benefitsSection.careTip}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "Certification & Authenticity" && (
              <div className="rounded-2xl border border-[#eee8ef] bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-[#fff0ca] text-[#987522]">
                    <ShieldCheck size={20} />
                  </span>
                  <h2 className="m-0 text-xl font-bold text-[#211e23]">
                    {product.certificationSection.labTitle}
                  </h2>
                </div>
                <ul className="mb-0 mt-5 list-none space-y-3 p-0">
                  {product.certificationSection.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-6 text-[#504534]"
                    >
                      <BadgeCheck
                        size={18}
                        className="mt-1 shrink-0 text-[#0ba77a]"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "Shipping & Returns" && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-[#eee8ef] bg-white p-5">
                  <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#987522]">
                    Ritual Dispatch
                  </p>
                  <p className="mb-0 mt-2 text-sm leading-6 text-[#504534]">
                    {product.shippingSection.dispatch}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#eee8ef] bg-white p-5">
                  <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#987522]">
                    Insured Delivery
                  </p>
                  <p className="mb-0 mt-2 text-sm leading-6 text-[#504534]">
                    {product.shippingSection.delivery}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#eee8ef] bg-white p-5">
                  <p className="m-0 text-xs font-bold uppercase tracking-wider text-[#987522]">
                    7-Day Return Policy
                  </p>
                  <p className="mb-0 mt-2 text-sm leading-6 text-[#504534]">
                    {product.shippingSection.returns}
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Customer Reviews & Ratings */}
        <section id="reviews" className="mt-16 scroll-mt-24">
          <h2 className="m-0 text-2xl font-bold tracking-[-0.02em] text-[#211e23] sm:text-[28px]">
            Customer Reviews &amp; Ratings
          </h2>
          <p className="mb-0 mt-1 text-sm text-[#71685c]">
            Real experiences from verified spiritual seekers.
          </p>

          <div className="mt-5 grid grid-cols-1 items-center gap-6 rounded-2xl bg-[#f4f1f5] p-6 sm:p-8 md:grid-cols-[240px_1fr]">
            <div className="flex flex-col items-center text-center">
              <strong className="text-5xl font-bold tracking-tight text-[#211e23]">
                {product.rating}
              </strong>
              <div className="mt-2">
                <StarRow count={5} size={17} />
              </div>
              <span className="mt-1.5 text-xs text-[#71685c]">
                Based on {formattedCount} ratings
              </span>
            </div>

            <div className="space-y-2.5">
              {product.ratingBreakdown.map((row) => {
                const percent =
                  product.reviewCount > 0
                    ? Math.round((row.count / product.reviewCount) * 100)
                    : 0;
                return (
                  <div
                    key={row.stars}
                    className="grid grid-cols-[54px_1fr_54px] items-center gap-3 text-xs"
                  >
                    <span className="font-medium text-[#504534]">
                      {row.stars} Star
                    </span>
                    <div className="h-2.5 overflow-hidden rounded-full bg-[#e6e0e7]">
                      <div
                        className="h-full rounded-full bg-[#8b5d00]"
                        style={{
                          width: `${Math.max(percent, row.count > 0 ? 2 : 0)}%`,
                        }}
                      />
                    </div>
                    <span className="text-right font-medium text-[#71685c]">
                      {new Intl.NumberFormat("en-IN").format(row.count)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {product.reviews.map((review) => (
              <article
                key={review.author}
                className="flex flex-col rounded-2xl border border-[#eee8ef] bg-white p-5 shadow-[0_2px_10px_#39241605]"
              >
                <div className="flex items-center justify-between gap-2">
                  <StarRow count={5} size={13} />
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0ba77a]">
                    <CheckCircle2 size={12} />
                    Verified Buyer
                  </span>
                </div>
                <h3 className="mb-0 mt-3 text-base font-bold leading-snug text-[#211e23]">
                  {review.headline}
                </h3>
                <p className="mb-0 mt-2 flex-1 text-xs leading-5 text-[#504534] sm:text-[13px]">
                  {review.body}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#f3eff2] pt-3 text-xs text-[#71685c]">
                  <strong className="font-semibold text-[#211e23]">
                    {review.author}
                  </strong>
                  <span>{review.date}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* You May Also Like */}
        <section className="mt-16">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="m-0 text-2xl font-bold tracking-[-0.02em] text-[#211e23] sm:text-[28px]">
              You May Also Like
            </h2>
            <Link
              href="/store"
              className="text-xs font-bold text-[#987522] no-underline sm:text-sm"
            >
              View All Store Items →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((item) => {
              const isJustAdded = relatedAddedSlug === item.slug;
              return (
                <article
                  key={item.href}
                  className="group flex flex-col overflow-hidden rounded-[20px] border border-[#eee8ef] bg-white p-3 shadow-[0_2px_10px_#39241608]"
                >
                  <Link
                    href={item.href}
                    className="relative mb-3 block aspect-[4/3] overflow-hidden rounded-2xl bg-[#f5f2ef]"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
                      className="object-contain transition duration-300 group-hover:scale-[1.04]"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-[#f3ae1c] px-2.5 py-1 text-[10px] font-bold text-[#503900]">
                      {item.badge}
                    </span>
                  </Link>
                  <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8b7b67]">
                    {item.categoryName}
                  </span>
                  <Link
                    href={item.href}
                    className="mt-1 text-base font-bold leading-snug text-[#211e23] no-underline hover:text-[#90650a]"
                  >
                    {item.title}
                  </Link>
                  <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                    <strong className="text-base font-bold text-[#211e23]">
                      {item.price}
                    </strong>
                    <button
                      type="button"
                      onClick={() => {
                        addItemToCart({
                          title: item.title,
                          categorySlug: item.categorySlug,
                          slug: item.slug,
                          href: item.href,
                          eyebrow: item.eyebrow,
                          image: item.image,
                          variant: item.options?.[0]?.label || "Standard",
                          badgeText: item.badge || "Lab Verified",
                          price: item.numericPrice,
                          oldPrice: item.numericOldPrice,
                          quantity: 1,
                        });
                        setRelatedAddedSlug(item.slug);
                        setTimeout(() => setRelatedAddedSlug(null), 1800);
                      }}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                        isJustAdded
                          ? "bg-[#ecfdf5] text-[#067647]"
                          : "bg-[#f3ae1c] text-[#503900] hover:bg-[#e99e00]"
                      }`}
                    >
                      {isJustAdded ? "Added ✓" : "Add to Cart"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </div>

      {/* Image Zoom Lightbox */}
      {zoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${product.title} enlarged preview`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setZoomOpen(false)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-3xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close image zoom"
              className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-[#211e23] shadow"
            >
              <X size={18} />
            </button>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#f4ece2]">
              <Image
                src={activeImage}
                alt={product.title}
                fill
                sizes="(max-width: 768px) 95vw, 640px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}

      {/* Quick Buy Now Order Summary Modal */}
      {buyNowOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick order summary"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
          onClick={() => setBuyNowOpen(false)}
        >
          <div
            className="relative w-full max-w-md rounded-3xl border border-[#eee8ef] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setBuyNowOpen(false)}
              aria-label="Close order summary"
              className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-[#f6f2f7] text-[#504534]"
            >
              <X size={16} />
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0ca] px-3 py-1 text-xs font-bold text-[#90650a]">
              <BadgeCheck size={13} /> Consecrated Express Order
            </span>
            <h2 className="mb-0 mt-3 text-xl font-bold text-[#211e23]">
              {product.title}
            </h2>
            <p className="mb-0 mt-1 text-xs text-[#71685c]">
              Option: <b className="text-[#211e23]">{selectedOption.label}</b> ·
              Quantity: <b className="text-[#211e23]">{quantity}</b>
            </p>
            <div className="mt-4 space-y-2 rounded-2xl bg-[#f7f4f7] p-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#71685c]">Item Subtotal</span>
                <strong className="text-[#211e23]">
                  {formatINR(unitPrice * quantity)}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71685c]">
                  Vedic Energization &amp; Lab Card
                </span>
                <span className="font-semibold text-[#0ba77a]">Included</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#71685c]">Express Shipping</span>
                <span className="font-semibold text-[#0ba77a]">FREE</span>
              </div>
              <div className="flex justify-between border-t border-[#e8e1ea] pt-2 text-base font-bold text-[#211e23]">
                <span>Total Payable</span>
                <span>{formatINR(unitPrice * quantity)}</span>
              </div>
            </div>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setBuyNowOpen(false);
                  handleAddToCart();
                }}
                className="flex-1 rounded-full bg-[#f3ae1c] px-5 py-3 text-sm font-bold text-[#503900] hover:bg-[#e99e00]"
              >
                Confirm &amp; Reserve Item
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
