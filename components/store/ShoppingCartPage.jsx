"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  LockKeyhole,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";

import {
  AVAILABLE_COUPONS,
  moveSavedItemToCart,
  removeCartItem,
  removeSavedItem,
  saveCartItemForLater,
  updateCartQuantity,
  useStoreCart,
} from "@/data/store/cart";

import { formatINR } from "@/data/store/products";
import { CART_TRUST_ITEMS } from "@/data/store/cart";

export default function ShoppingCartPage() {
  const { items, saved } = useStoreCart();
  const [pinCode, setPinCode] = useState("");
  const [pinStatus, setPinStatus] = useState({
    type: "default",
    message:
      "Standard delivery within 3–5 business days. Free energized ritual included.",
  });
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [offersOpen, setOffersOpen] = useState(false);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const itemsTotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const mrpTotal = items.reduce(
    (sum, item) =>
      sum + Math.max(item.price, item.oldPrice || item.price) * item.quantity,
    0,
  );
  const productDiscount = Math.max(0, mrpTotal - itemsTotal);

  let couponDiscount = 0;
  if (appliedCoupon && itemsTotal > 0) {
    if (appliedCoupon.minOrder && itemsTotal < appliedCoupon.minOrder) {
      couponDiscount = 0;
    } else if (appliedCoupon.type === "percent") {
      couponDiscount = Math.round((itemsTotal * appliedCoupon.value) / 100);
    } else {
      couponDiscount = Math.min(itemsTotal, appliedCoupon.value);
    }
  }

  const totalPayable = Math.max(0, itemsTotal - couponDiscount);
  const totalSavings = productDiscount + couponDiscount;

  const handleCheckPin = (event) => {
    event.preventDefault();
    const cleaned = pinCode.trim();
    if (!/^\d{6}$/.test(cleaned)) {
      setPinStatus({
        type: "error",
        message: "Please enter a valid 6-digit Indian Pincode (e.g. 110001).",
      });
      return;
    }
    setPinStatus({
      type: "success",
      message: `Expedited delivery confirmed for PIN ${cleaned} — arrives in 3–4 business days with free energization.`,
    });
  };

  const applyCouponCode = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    if (!code) {
      setCouponError("Enter a coupon code to apply.");
      return;
    }
    const found = AVAILABLE_COUPONS.find((c) => c.code === code);
    if (!found) {
      setCouponError("Invalid coupon code. Try VEDIC10 or SHIVA200.");
      return;
    }
    if (found.minOrder && itemsTotal < found.minOrder) {
      setCouponError(
        `Add items worth ${formatINR(found.minOrder)} or more to use ${found.code}.`,
      );
      return;
    }
    setAppliedCoupon(found);
    setCouponInput(found.code);
    setCouponError("");
    setOffersOpen(false);
  };

  return (
    <main className="min-h-screen bg-[#fbf8fc] text-[#211e23]">
      <div className="mx-auto w-full max-w-[1640px] px-4 pb-16 pt-6 sm:px-6 sm:pt-8 lg:px-10 lg:pt-10">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="page-breadcrumb mb-5 flex flex-wrap items-center gap-1.5 text-[13px] text-[#665b49]"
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
          <span className="font-semibold text-[#211e23]">Shopping Cart</span>
        </nav>

        {/* Page Header */}
        <div className="mb-7 grid grid-cols-1 gap-4 lg:grid-cols-[1.45fr_0.65fr] lg:items-end lg:gap-6">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff0ca] px-3 py-1 text-xs font-bold text-[#90650a]">
              <ShoppingBag size={12} />
              Secure Cart
            </span>
            <div className="mt-2.5 flex flex-wrap items-center gap-3">
              <h1 className="m-0 text-3xl font-bold tracking-[-0.035em] text-[#211e23] sm:text-[40px]">
                Your Shopping Cart
              </h1>
              <span className="rounded-full bg-[#eee9f0] px-3 py-1 text-xs font-semibold text-[#504534]">
                {totalCount} {totalCount === 1 ? "Item" : "Items"}
              </span>
            </div>
          </div>
          <p className="m-0 text-xs leading-5 text-[#71685c] sm:text-sm">
            Review your energized spiritual items before proceeding to safe and
            encrypted checkout.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.45fr_0.65fr]">
          {/* Left Column: Cart Items + Delivery Checker */}
          <div>
            {items.length > 0 ? (
              <div className="space-y-4">
                {items.map((item) => {
                  const lineTotal = item.price * item.quantity;
                  const lineOldTotal =
                    (item.oldPrice || item.price) * item.quantity;
                  return (
                    <article
                      key={item.id}
                      className="flex flex-col gap-4 rounded-[22px] border border-[#eee8ef] bg-white p-4 shadow-[0_2px_10px_#39241608] sm:flex-row sm:items-stretch sm:p-5"
                    >
                      <Link
                        href={item.href}
                        className="relative h-28 w-full shrink-0 overflow-hidden rounded-2xl bg-[#f5f2ef] sm:h-28 sm:w-28"
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="112px"
                          className="object-contain p-1"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="m-0 text-[11px] font-bold uppercase tracking-[0.08em] text-[#987522]">
                              {item.eyebrow}
                            </p>
                            <Link
                              href={item.href}
                              className="mt-0.5 block text-base font-bold leading-snug text-[#211e23] no-underline hover:text-[#90650a] sm:text-lg"
                            >
                              {item.title}
                            </Link>
                            <div className="mt-2 flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-[#f6f2f7] px-3 py-1 text-xs font-medium text-[#504534]">
                                Variant: {item.variant}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full bg-[#fff8e6] px-3 py-1 text-xs font-medium text-[#90650a]">
                                <BadgeCheck size={12} />
                                {item.badgeText}
                              </span>
                            </div>
                          </div>

                          <div className="text-left sm:text-right">
                            <strong className="block text-lg font-bold text-[#211e23] sm:text-xl">
                              {formatINR(lineTotal)}
                            </strong>
                            {lineOldTotal > lineTotal && (
                              <del className="text-xs text-[#9a9189]">
                                {formatINR(lineOldTotal)}
                              </del>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                          <div className="inline-flex items-center rounded-full border border-[#e6dfe7] bg-white px-1.5 py-1">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.title}`}
                              onClick={() => updateCartQuantity(item.id, -1)}
                              className="grid h-7 w-7 place-items-center rounded-full text-[#504534] transition hover:bg-[#f6f2f7]"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="min-w-8 text-center text-xs font-bold text-[#211e23]">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.title}`}
                              onClick={() => updateCartQuantity(item.id, 1)}
                              className="grid h-7 w-7 place-items-center rounded-full text-[#504534] transition hover:bg-[#f6f2f7]"
                            >
                              <Plus size={13} />
                            </button>
                          </div>

                          <div className="flex items-center gap-4 text-xs font-semibold">
                            <button
                              type="button"
                              onClick={() => saveCartItemForLater(item.id)}
                              className="inline-flex items-center gap-1.5 text-[#504534] transition hover:text-[#90650a]"
                            >
                              <Bookmark size={14} />
                              Save for Later
                            </button>
                            <button
                              type="button"
                              onClick={() => removeCartItem(item.id)}
                              className="inline-flex items-center gap-1.5 text-[#b42318] transition hover:text-[#912018]"
                            >
                              <Trash2 size={14} />
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-[24px] border border-[#eee8ef] bg-white px-6 py-14 text-center shadow-[0_2px_10px_#39241608]">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#fff0ca] text-[#987522]">
                  <ShoppingBag size={24} />
                </span>
                <h2 className="mb-0 mt-4 text-xl font-bold text-[#211e23]">
                  Your shopping cart is empty
                </h2>
                <p className="mx-auto mb-0 mt-2 max-w-md text-sm text-[#71685c]">
                  Explore consecrated Rudraksha beads, certified gemstones,
                  yantras, and daily puja essentials in the AstroMul store.
                </p>
                <Link
                  href="/store"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f3ae1c] px-6 py-3 text-sm font-bold text-[#503900] no-underline shadow-[0_4px_12px_#d18e2930] transition hover:bg-[#e99e00]"
                >
                  Browse Spiritual Store
                  <ArrowRight size={15} />
                </Link>
              </div>
            )}

            {/* Check Delivery Date */}
            <section className="mt-5 rounded-[22px] border border-[#eee8ef] bg-[#f7f4f7] p-5 sm:p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-[#211e23]">
                <Truck size={16} className="text-[#987522]" />
                <h2 className="m-0 text-sm font-bold text-[#211e23]">
                  Check Delivery Date
                </h2>
              </div>
              <p className="mb-0 mt-1 text-xs text-[#71685c]">
                Enter your postal code to verify expedited shipping energization
                availability.
              </p>
              <form
                onSubmit={handleCheckPin}
                className="mt-3.5 flex flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={pinCode}
                  onChange={(e) => setPinCode(e.target.value)}
                  placeholder="Enter 6-digit Pincode (e.g. 110001)"
                  aria-label="Enter 6-digit Pincode"
                  className="min-w-0 flex-1 rounded-full border border-[#e6dfe7] bg-white px-4 py-2.5 text-xs text-[#211e23] outline-none focus:border-[#f3ae1c] sm:text-sm"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#e6e1e8] px-6 py-2.5 text-xs font-bold text-[#211e23] transition hover:bg-[#211e23] hover:text-white sm:text-sm"
                >
                  Check
                </button>
              </form>
              <p
                className={`mb-0 mt-3 flex items-center gap-1.5 text-xs ${
                  pinStatus.type === "error"
                    ? "font-medium text-[#b42318]"
                    : pinStatus.type === "success"
                      ? "font-medium text-[#067647]"
                      : "text-[#71685c]"
                }`}
              >
                <CheckCircle2 size={14} className="shrink-0" />
                <span>{pinStatus.message}</span>
              </p>
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="rounded-[24px] border border-[#eee8ef] bg-white p-6 shadow-[0_4px_20px_#39241608] lg:sticky lg:top-24">
            <h2 className="m-0 text-xl font-bold text-[#211e23]">
              Order Summary
            </h2>

            <div className="mt-5 space-y-3 text-sm">
              <div className="flex items-center justify-between text-[#504534]">
                <span>
                  Bag Subtotal ({totalCount}{" "}
                  {totalCount === 1 ? "item" : "items"})
                </span>
                <strong className="font-semibold text-[#211e23]">
                  {formatINR(mrpTotal)}
                </strong>
              </div>
              {productDiscount > 0 && (
                <div className="flex items-center justify-between text-[#987522]">
                  <span>Product Discounts</span>
                  <strong className="font-semibold">
                    -{formatINR(productDiscount)}
                  </strong>
                </div>
              )}
              {couponDiscount > 0 && appliedCoupon && (
                <div className="flex items-center justify-between text-[#067647]">
                  <span className="inline-flex items-center gap-1.5">
                    Coupon ({appliedCoupon.code})
                    <button
                      type="button"
                      onClick={() => {
                        setAppliedCoupon(null);
                        setCouponInput("");
                      }}
                      className="text-[11px] font-bold underline"
                    >
                      Remove
                    </button>
                  </span>
                  <strong className="font-semibold">
                    -{formatINR(couponDiscount)}
                  </strong>
                </div>
              )}
              <div className="flex items-center justify-between text-[#504534]">
                <span>Delivery Charges</span>
                <strong className="font-bold text-[#927522]">FREE</strong>
              </div>
              <div className="flex items-start justify-between gap-4 text-[#504534]">
                <span>Astrological Energization Ritual</span>
                <strong className="shrink-0 text-right font-bold text-[#987522]">
                  Included
                  <span className="block text-xs font-semibold">(FREE)</span>
                </strong>
              </div>
            </div>

            {/* Coupon Box */}
            <div className="mt-5 border-t border-[#f0ebf0] pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#211e23]">Have a Coupon?</span>
                <button
                  type="button"
                  onClick={() => setOffersOpen((prev) => !prev)}
                  className="font-semibold text-[#987522] hover:underline"
                >
                  {offersOpen ? "Hide Offers" : "View Offers"}
                </button>
              </div>

              {offersOpen && (
                <div className="mt-2.5 space-y-2 rounded-2xl bg-[#fbf8fc] p-3">
                  {AVAILABLE_COUPONS.map((offer) => (
                    <div
                      key={offer.code}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#eee8ef] bg-white px-3 py-2 text-xs"
                    >
                      <div>
                        <span className="inline-flex items-center gap-1 font-bold text-[#90650a]">
                          <Tag size={11} />
                          {offer.code}
                        </span>
                        <p className="m-0 text-[11px] text-[#71685c]">
                          {offer.label}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => applyCouponCode(offer.code)}
                        className="shrink-0 rounded-full bg-[#fff0ca] px-3 py-1 text-[11px] font-bold text-[#90650a] hover:bg-[#f3ae1c] hover:text-[#503900]"
                      >
                        Apply
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  applyCouponCode(couponInput);
                }}
                className="mt-2.5 flex gap-2"
              >
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => {
                    setCouponInput(e.target.value);
                    if (couponError) setCouponError("");
                  }}
                  placeholder="Enter coupon code"
                  aria-label="Enter coupon code"
                  className="min-w-0 flex-1 rounded-full border border-[#e6dfe7] bg-[#f7f4f7] px-4 py-2 text-xs text-[#211e23] outline-none focus:border-[#f3ae1c]"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-full bg-[#e6e1e8] px-4 py-2 text-xs font-bold text-[#211e23] transition hover:bg-[#211e23] hover:text-white"
                >
                  Apply
                </button>
              </form>
              {couponError && (
                <p className="mb-0 mt-1.5 text-[11px] font-medium text-[#b42318]">
                  {couponError}
                </p>
              )}
              {appliedCoupon && !couponError && (
                <p className="mb-0 mt-1.5 text-[11px] font-medium text-[#067647]">
                  Coupon {appliedCoupon.code} applied!
                </p>
              )}
            </div>

            {/* Total Payable */}
            <div className="mt-5 flex items-end justify-between gap-2 border-t border-[#f0ebf0] pt-4">
              <div>
                <span className="block text-xs text-[#71685c]">
                  Total Payable
                </span>
                <strong className="text-3xl font-bold tracking-tight text-[#211e23]">
                  {formatINR(totalPayable)}
                </strong>
              </div>
              {totalSavings > 0 && (
                <span className="rounded-full bg-[#fff0ca] px-3 py-1 text-xs font-bold text-[#90650a]">
                  You Save {formatINR(totalSavings)}
                </span>
              )}
            </div>

            {items.length > 0 ? (
              <Link
                href="/store/checkout"
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#f3ae1c] py-3.5 text-sm font-bold text-[#503900] no-underline shadow-[0_4px_12px_#d18e2930] transition hover:bg-[#e99e00]"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#f3ae1c] py-3.5 text-sm font-bold text-[#503900] opacity-50"
              >
                Proceed to Checkout
                <ArrowRight size={16} />
              </button>
            )}

            <div className="mt-3 text-center">
              <Link
                href="/store"
                className="text-xs font-semibold text-[#504534] no-underline hover:text-[#90650a] hover:underline"
              >
                Continue Shopping
              </Link>
            </div>

            <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-[#f0ebf0] pt-3.5 text-[11px] text-[#71685c]">
              <LockKeyhole size={12} />
              <span>Safe &amp; Secure 256-Bit Encrypted Checkout</span>
            </div>
          </aside>
        </div>

        {/* Saved for Later */}
        <section className="mt-10">
          <div className="flex items-center gap-2">
            <Bookmark size={18} className="text-[#987522]" />
            <h2 className="m-0 text-lg font-bold text-[#211e23] sm:text-xl">
              Saved for Later ({saved.length}{" "}
              {saved.length === 1 ? "Item" : "Items"})
            </h2>
          </div>

          {saved.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {saved.map((item) => (
                <article
                  key={item.id}
                  className="flex items-center justify-between gap-4 rounded-[20px] border border-[#eee8ef] bg-white p-4 shadow-[0_2px_10px_#39241606]"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Link
                      href={item.href}
                      className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-[#f5f2ef]"
                    >
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="64px"
                        className="object-contain p-1"
                      />
                    </Link>
                    <div className="min-w-0">
                      <Link
                        href={item.href}
                        className="block truncate text-sm font-bold text-[#211e23] no-underline hover:text-[#90650a] sm:text-base"
                      >
                        {item.title}
                      </Link>
                      <strong className="mt-0.5 block text-sm font-bold text-[#211e23]">
                        {formatINR(item.price)}
                      </strong>
                      <span className="text-[11px] font-semibold text-[#0ba77a]">
                        In Stock
                      </span>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-col items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveSavedItemToCart(item.id)}
                      className="rounded-full bg-[#f3ae1c] px-4 py-1.5 text-xs font-bold text-[#503900] transition hover:bg-[#e99e00]"
                    >
                      Move to Cart
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSavedItem(item.id)}
                      className="text-[11px] font-semibold text-[#b42318] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="mb-0 mt-3 text-sm text-[#71685c]">
              No items saved for later.
            </p>
          )}
        </section>

        {/* Bottom Trust Bar */}
        <section className="mt-10 grid gap-5 rounded-[22px] bg-[#f5f1f4] p-5 sm:grid-cols-2 sm:p-6 lg:grid-cols-4">
          {CART_TRUST_ITEMS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="flex items-center gap-3.5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#fff0ca] text-[#987522]">
                <Icon size={18} />
              </span>
              <div>
                <strong className="block text-sm font-bold text-[#211e23]">
                  {title}
                </strong>
                <p className="m-0 text-xs text-[#71685c]">{description}</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </main>
  );
}
