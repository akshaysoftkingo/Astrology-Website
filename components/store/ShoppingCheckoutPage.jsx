"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
  CreditCard,
  Landmark,
  LockKeyhole,
  MapPin,
  Plus,
  ShieldCheck,
  Smartphone,
  Truck,
  Wallet,
} from "lucide-react";

import {
  AVAILABLE_COUPONS,
  clearCartItems,
  useStoreCart,
} from "@/data/store/cart";
import {
  checkoutTrustItems,
  initialCheckoutAddresses,
} from "@/data/store/checkout";
import { formatINR } from "@/data/store/products";

const trustIcons = { LockKeyhole, ShieldCheck, Truck };

function SectionHeading({ icon: Icon, title, action }) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="m-0 flex items-center gap-2 text-base font-bold text-[#211e23]">
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#f7e7c2] text-[#987522]">
          <Icon size={15} />
        </span>
        {title}
      </h2>
      {action}
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 text-xs text-[#211e23]">
      <span>{label}</span>
      <strong className="shrink-0 font-semibold">{value}</strong>
    </div>
  );
}

export default function ShoppingCheckoutPage() {
  const { items } = useStoreCart();
  const [addresses, setAddresses] = useState(initialCheckoutAddresses);
  const [selectedAddressId, setSelectedAddressId] = useState("home");
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressDraft, setAddressDraft] = useState({
    name: "",
    label: "Home",
    address: "",
    phone: "",
  });
  const [deliveryMethod, setDeliveryMethod] = useState("standard");
  const [orderNotes, setOrderNotes] = useState("");
  const [billingSameAsDelivery, setBillingSameAsDelivery] = useState(true);
  const [billingAddress, setBillingAddress] = useState("");
  const [step, setStep] = useState("delivery");
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [upiIdStatus, setUpiIdStatus] = useState("");
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryCharge = deliveryMethod === "express" ? 99 : 0;
  const promo = AVAILABLE_COUPONS.find((coupon) => coupon.code === "ASTRO550");
  const couponDiscount =
    promo && subtotal >= (promo.minOrder || 0)
      ? Math.min(subtotal, promo.value)
      : 0;
  const totalPayable = subtotal + deliveryCharge - couponDiscount;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const walletBalance = 250;
  const walletInsufficient = totalPayable > walletBalance;
  const selectedAddress = addresses.find(
    (address) => address.id === selectedAddressId,
  );

  function handleAddAddress(event) {
    event.preventDefault();
    const newAddress = {
      ...addressDraft,
      id: editingAddressId || `address-${Date.now()}`,
    };
    setAddresses((current) =>
      editingAddressId
        ? current.map((address) =>
            address.id === editingAddressId ? newAddress : address,
          )
        : [...current, newAddress],
    );
    setSelectedAddressId(newAddress.id);
    setAddressDraft({ name: "", label: "Home", address: "", phone: "" });
    setEditingAddressId(null);
    setIsAddingAddress(false);
  }

  function startEditingAddress(address) {
    setAddressDraft({
      name: address.name,
      label: address.label,
      address: address.address,
      phone: address.phone,
    });
    setEditingAddressId(address.id);
    setIsAddingAddress(true);
  }

  function handlePlaceOrder() {
    clearCartItems();
    setOrderComplete(true);
  }

  function handleVerifyUpiId() {
    const isValid = /^[\w.-]+@[\w.-]+$/i.test(upiId.trim());
    setUpiIdStatus(
      isValid
        ? "UPI ID format looks valid."
        : "Enter a valid UPI ID, such as name@bank.",
    );
  }

  if (orderComplete) {
    return (
      <main className="min-h-[65vh] bg-[#fbf8fc] px-4 py-16 text-[#211e23]">
        <section className="mx-auto max-w-xl rounded-3xl border border-[#eee8ef] bg-white p-8 text-center shadow-sm">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#e9f8f2] text-[#07936b]">
            <CheckCircle2 size={28} />
          </span>
          <h1 className="mb-0 mt-4 text-2xl font-bold">Order confirmed</h1>
          <p className="mb-0 mt-2 text-sm leading-6 text-[#71685c]">
            Thank you. Your order is confirmed and will be prepared for secure
            delivery.
          </p>
          <Link
            href="/store"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#f3ae1c] px-6 py-3 text-sm font-bold text-[#503900] no-underline hover:bg-[#e99e00]"
          >
            Continue shopping <ArrowRight size={16} />
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fbf8fc] text-[#211e23]">
      <div className="mx-auto w-full max-w-[1640px] px-4 pb-8 pt-5 sm:px-6 sm:pt-7 lg:px-10">
        <nav
          aria-label="Breadcrumb"
          className="mb-2 flex flex-wrap items-center gap-1.5 text-[13px] text-[#71685c]"
        >
          <Link
            href="/"
            className="text-inherit no-underline hover:text-[#90650a]"
          >
            Home
          </Link>
          <ChevronRight size={12} />
          <Link
            href="/store"
            className="text-inherit no-underline hover:text-[#90650a]"
          >
            Store
          </Link>
          <ChevronRight size={12} />
          <Link
            href="/store/cart"
            className="text-inherit no-underline hover:text-[#90650a]"
          >
            Cart
          </Link>
          <ChevronRight size={12} />
          <span className="font-semibold text-[#211e23]">
            {step === "payment" ? "Payment" : "Checkout"}
          </span>
        </nav>

        <header className="mb-4 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="m-0 text-3xl font-bold leading-tight tracking-[-.04em] sm:text-[40px]">
              {step === "payment" ? "Complete Your Payment" : "Secure Checkout"}
            </h1>
            <p className="mb-0 mt-1 text-xs text-[#71685c] sm:text-sm">
              {step === "payment"
                ? "Choose your preferred payment method to securely place your order."
                : "Complete your delivery details and review your order before payment."}
            </p>
          </div>
          <ol
            aria-label="Checkout progress"
            className="m-0 flex list-none items-center gap-2 rounded-full bg-[#f4f0f5] px-3 py-2 text-[10px] font-semibold sm:gap-3 sm:px-4 sm:text-xs"
          >
            <li className="inline-flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-full bg-[#90650a] text-white">
                <Check size={10} />
              </span>
              <span>Shopping Cart</span>
            </li>
            <li aria-hidden="true" className="h-px w-3 bg-[#d8cbb3] sm:w-5" />
            <li
              className={`inline-flex items-center gap-1.5 ${
                step === "delivery" ? "font-bold" : ""
              }`}
            >
              <span
                className={`grid h-4 w-4 place-items-center rounded-full ${
                  step === "delivery"
                    ? "bg-[#f3ae1c] text-[#503900]"
                    : "bg-[#90650a] text-white"
                }`}
              >
                {step === "payment" ? <Check size={10} /> : "2"}
              </span>
              <span>Delivery</span>
            </li>
            <li aria-hidden="true" className="h-px w-3 bg-[#d8cbb3] sm:w-5" />
            <li
              aria-current={step === "payment" ? "step" : undefined}
              className={`inline-flex items-center gap-1.5 ${
                step === "payment" ? "font-bold" : ""
              }`}
            >
              <span
                className={`grid h-4 w-4 place-items-center rounded-full ${
                  step === "payment"
                    ? "bg-[#f3ae1c] text-[#503900]"
                    : "bg-white text-[#71685c]"
                }`}
              >
                3
              </span>
              <span>Payment</span>
            </li>
          </ol>
        </header>

        <div className="grid items-start gap-4 lg:grid-cols-[1.25fr_.9fr]">
          <div className="space-y-3">
            {step === "delivery" ? (
              <>
                <section className="rounded-[22px] bg-[#f4f0f5] p-4 sm:p-5">
                  <SectionHeading
                    icon={MapPin}
                    title="Delivery Address"
                    action={
                      <button
                        type="button"
                        onClick={() => {
                          setEditingAddressId(null);
                          setAddressDraft({
                            name: "",
                            label: "Home",
                            address: "",
                            phone: "",
                          });
                          setIsAddingAddress(
                            !(isAddingAddress && !editingAddressId),
                          );
                        }}
                        className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#211e23] hover:bg-[#fff3d7]"
                      >
                        <Plus size={12} /> Add New Address
                      </button>
                    }
                  />
                  <div className="grid gap-2 sm:grid-cols-2">
                    {addresses.map((address) => {
                      const selected = selectedAddressId === address.id;
                      return (
                        <article
                          key={address.id}
                          className={`rounded-[18px] border bg-white p-3 transition ${
                            selected
                              ? "border-[#9b6b00] shadow-[0_3px_10px_#39241610]"
                              : "border-[#eee8ef] hover:border-[#d7bd81]"
                          }`}
                        >
                          <button
                            type="button"
                            aria-pressed={selected}
                            onClick={() => setSelectedAddressId(address.id)}
                            className="w-full text-left"
                          >
                            <span className="flex items-center gap-1.5 text-xs font-bold">
                              <span
                                className={`grid h-3.5 w-3.5 place-items-center rounded-full border ${
                                  selected
                                    ? "border-[#986900] text-[#986900]"
                                    : "border-[#bdb5bc]"
                                }`}
                              >
                                {selected && (
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#986900]" />
                                )}
                              </span>
                              <span className="min-w-0 flex-1 truncate">
                                {address.name}
                              </span>
                              <span className="rounded-full bg-[#fff3d7] px-2 py-0.5 text-xs text-[#90650a]">
                                {address.label}
                              </span>
                            </span>
                            <span className="mt-2 block text-xs leading-[1.55] text-[#62574d]">
                              {address.address}
                              <br />
                              Mobile: {address.phone}
                            </span>
                          </button>
                          {selected && (
                            <div className="mt-2 flex items-center justify-between text-xs font-semibold text-[#07936b]">
                              <span className="inline-flex items-center gap-1">
                                <CheckCircle2 size={10} />
                                {address.id === "home"
                                  ? "Default Address"
                                  : "Selected for delivery"}
                              </span>
                              <button
                                type="button"
                                onClick={() => startEditingAddress(address)}
                                className="text-[#90650a] hover:underline"
                              >
                                Edit
                              </button>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                  {isAddingAddress && (
                    <form
                      onSubmit={handleAddAddress}
                      className="mt-3 grid gap-2 rounded-[18px] border border-[#eee8ef] bg-white p-3 sm:grid-cols-2"
                    >
                      <label className="grid gap-1 text-xs font-semibold text-[#504534]">
                        Full name
                        <input
                          required
                          value={addressDraft.name}
                          onChange={(event) =>
                            setAddressDraft((current) => ({
                              ...current,
                              name: event.target.value,
                            }))
                          }
                          className="rounded-lg border border-[#e6dfe7] px-3 py-2 text-xs outline-none focus:border-[#f3ae1c]"
                        />
                      </label>
                      <label className="grid gap-1 text-xs font-semibold text-[#504534]">
                        Address label
                        <select
                          value={addressDraft.label}
                          onChange={(event) =>
                            setAddressDraft((current) => ({
                              ...current,
                              label: event.target.value,
                            }))
                          }
                          className="rounded-lg border border-[#e6dfe7] bg-white px-3 py-2 text-xs outline-none focus:border-[#f3ae1c]"
                        >
                          <option>Home</option>
                          <option>Work</option>
                          <option>Other</option>
                        </select>
                      </label>
                      <label className="grid gap-1 text-xs font-semibold text-[#504534] sm:col-span-2">
                        Complete address
                        <textarea
                          required
                          rows={2}
                          value={addressDraft.address}
                          onChange={(event) =>
                            setAddressDraft((current) => ({
                              ...current,
                              address: event.target.value,
                            }))
                          }
                          className="resize-y rounded-lg border border-[#e6dfe7] px-3 py-2 text-xs outline-none focus:border-[#f3ae1c]"
                        />
                      </label>
                      <label className="grid gap-1 text-xs font-semibold text-[#504534]">
                        Mobile number
                        <input
                          required
                          type="tel"
                          value={addressDraft.phone}
                          onChange={(event) =>
                            setAddressDraft((current) => ({
                              ...current,
                              phone: event.target.value,
                            }))
                          }
                          className="rounded-lg border border-[#e6dfe7] px-3 py-2 text-xs outline-none focus:border-[#f3ae1c]"
                        />
                      </label>
                      <div className="flex items-end gap-2">
                        <button
                          type="submit"
                          className="rounded-full bg-[#f3ae1c] px-4 py-2 text-xs font-bold text-[#503900]"
                        >
                          {editingAddressId ? "Update Address" : "Save Address"}
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setIsAddingAddress(false);
                            setEditingAddressId(null);
                          }}
                          className="rounded-full px-3 py-2 text-xs font-semibold text-[#71685c]"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}
                </section>

                <section className="rounded-[22px] bg-[#f4f0f5] p-4 sm:p-5">
                  <SectionHeading icon={Truck} title="Delivery Method" />
                  <div className="space-y-2">
                    {[
                      {
                        id: "standard",
                        title: "Standard Delivery",
                        description:
                          "Estimated delivery in 5–7 business days via reliable courier partners.",
                        price: "FREE",
                      },
                      {
                        id: "express",
                        title: "Express Delivery",
                        description:
                          "Priority processing & delivery in 2–3 business days.",
                        price: formatINR(99),
                      },
                    ].map((method) => {
                      const selected = deliveryMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => setDeliveryMethod(method.id)}
                          className={`flex w-full items-center gap-3 rounded-[18px] border bg-white px-3 py-2.5 text-left ${
                            selected
                              ? "border-[#9b6b00] shadow-[0_2px_8px_#3924160a]"
                              : "border-[#eee8ef] hover:border-[#d7bd81]"
                          }`}
                        >
                          <span
                            className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-full border ${
                              selected ? "border-[#986900]" : "border-[#bdb5bc]"
                            }`}
                          >
                            {selected && (
                              <span className="h-1.5 w-1.5 rounded-full bg-[#986900]" />
                            )}
                          </span>
                          <span className="min-w-0 flex-1">
                            <strong className="block text-xs font-bold">
                              {method.title}
                            </strong>
                            <span className="mt-0.5 block text-xs leading-4 text-[#62574d]">
                              {method.description}
                            </span>
                          </span>
                          <strong className="shrink-0 text-xs font-bold">
                            {method.price}
                          </strong>
                        </button>
                      );
                    })}
                  </div>
                </section>

                <section className="rounded-[22px] bg-[#f4f0f5] p-4 sm:p-5">
                  <SectionHeading
                    icon={MapPin}
                    title={
                      <>
                        Order Notes{" "}
                        <span className="text-xs font-normal text-[#71685c]">
                          (Optional)
                        </span>
                      </>
                    }
                  />
                  <input
                    type="text"
                    value={orderNotes}
                    onChange={(event) => setOrderNotes(event.target.value)}
                    placeholder="Special instructions for delivery (e.g. Leave security guard, call upon arrival, energization request notes)..."
                    className="w-full resize-y rounded-[18px] border border-[#eee8ef] bg-white px-3 py-3 text-xs leading-5 text-[#211e23] outline-none placeholder:text-[#9b9eaa] focus:border-[#f3ae1c]"
                  />
                </section>
              </>
            ) : (
              <>
                <section className="rounded-[22px] border border-[#eee8ef] bg-white p-4 shadow-[0_2px_8px_#3924160b] sm:p-5">
                  <h2 className="mb-3 mt-0 text-base font-bold">
                    Select Payment Method
                  </h2>
                  <div className="space-y-2">
                    {[
                      {
                        id: "upi",
                        title: "UPI (Unified Payments Interface)",
                        description:
                          "Google Pay, PhonePe, Paytm, BHIM, or any other UPI ID",
                        icon: Smartphone,
                        badge: "Instant",
                      },
                      {
                        id: "card",
                        title: "Credit / Debit Card",
                        description: "Visa, Mastercard, RuPay, and Maestro",
                        icon: CreditCard,
                      },
                      {
                        id: "netbanking",
                        title: "Net Banking",
                        description: "All major Indian banks supported",
                        icon: Landmark,
                      },
                      {
                        id: "wallet",
                        title: "AstroMul Wallet",
                        description:
                          "Pay instantly using your AstroMul balance",
                        icon: Wallet,
                      },
                    ].map(({ id, title, description, icon: Icon, badge }) => {
                      const selected = paymentMethod === id;
                      return (
                        <article
                          key={id}
                          className={`overflow-hidden rounded-[22px] border ${
                            selected
                              ? "border-[#eadfc7] bg-[#fffdf9]"
                              : "border-[#f0ebf0] bg-white"
                          }`}
                        >
                          <label className="flex cursor-pointer items-center gap-2.5 px-3 py-3 sm:px-4">
                            <input
                              type="radio"
                              name="payment-method"
                              value={id}
                              checked={selected}
                              onChange={() => {
                                setPaymentMethod(id);
                                setUpiIdStatus("");
                              }}
                              className="text-[#EFAE24]"
                            />
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-center gap-2 text-sm font-bold">
                                {title}
                                {badge && (
                                  <span className="rounded-full bg-[#fff0ca] px-2 py-0.5 text-[10px] font-medium text-[#90650a]">
                                    {badge}
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 block text-[11px] leading-4 text-[#62574d]">
                                {description}
                              </span>
                            </span>
                            {id === "wallet" && (
                              <span
                                className={`shrink-0 rounded-full px-2 py-1 text-[10px] font-medium ${
                                  walletInsufficient
                                    ? "bg-[#fee4e2] text-[#b42318]"
                                    : "bg-[#e9f8f2] text-[#067647]"
                                }`}
                              >
                                {walletInsufficient
                                  ? "Insufficient Balance"
                                  : "Available"}
                              </span>
                            )}
                            {id !== "upi" && (
                              <Icon
                                size={17}
                                className="shrink-0 text-[#8a795f]"
                              />
                            )}
                          </label>

                          {selected && id === "upi" && (
                            <div className="border-t border-[#f0ebf0] px-4 pb-3 pt-2">
                              <label
                                htmlFor="upi-id"
                                className="mb-1 block text-[10px] font-semibold"
                              >
                                Enter UPI ID
                              </label>
                              <div className="flex gap-2">
                                <input
                                  id="upi-id"
                                  type="text"
                                  inputMode="email"
                                  autoComplete="off"
                                  value={upiId}
                                  onChange={(event) => {
                                    setUpiId(event.target.value);
                                    setUpiIdStatus("");
                                  }}
                                  placeholder="username@okhdfcbank"
                                  className="min-w-0 flex-1 rounded-full border border-[#eee8ef] bg-[#fbf8fc] px-3 py-2 text-xs outline-none placeholder:text-[#9b9eaa] focus:border-[#d7bd81]"
                                />
                                <button
                                  type="button"
                                  onClick={handleVerifyUpiId}
                                  className="rounded-full bg-[#f4f0f5] px-4 py-2 text-xs font-semibold hover:bg-[#eee8ef]"
                                >
                                  Verify
                                </button>
                              </div>
                              {upiIdStatus && (
                                <p
                                  aria-live="polite"
                                  className={`mb-0 mt-1 text-[10px] ${
                                    upiIdStatus.startsWith("UPI ID format")
                                      ? "text-[#067647]"
                                      : "text-[#b42318]"
                                  }`}
                                >
                                  {upiIdStatus}
                                </p>
                              )}
                              <div className="mt-2 flex flex-wrap gap-3 text-[9px] text-[#62574d]">
                                {["Google Pay", "PhonePe", "Paytm"].map(
                                  (provider) => (
                                    <span
                                      key={provider}
                                      className="inline-flex items-center gap-1"
                                    >
                                      <CheckCircle2
                                        size={10}
                                        className="text-[#987522]"
                                      />
                                      {provider}
                                    </span>
                                  ),
                                )}
                              </div>
                            </div>
                          )}

                          {selected && id === "wallet" && (
                            <div className="border-t border-[#f0ebf0] px-4 py-2 text-[10px] text-[#62574d]">
                              Available balance:{" "}
                              <strong className="text-[#211e23]">
                                {formatINR(walletBalance)}
                              </strong>
                            </div>
                          )}
                        </article>
                      );
                    })}
                  </div>
                </section>

                <section className="flex items-center gap-3 rounded-[22px] bg-[#f4f0f5] p-4">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f7e7c2] text-[#90650a]">
                    <ShieldCheck size={17} />
                  </span>
                  <div>
                    <h2 className="m-0 text-sm font-bold">
                      Encrypted &amp; Secure
                    </h2>
                    <p className="mb-0 mt-0.5 text-[11px] leading-4 text-[#62574d]">
                      Your transaction and payment information is protected with
                      bank-grade encryption standards.
                    </p>
                  </div>
                </section>
              </>
            )}
          </div>

          <aside className="space-y-3 lg:sticky lg:top-6">
            <section className="rounded-[22px] border border-[#eee8ef] bg-white p-4 shadow-[0_2px_8px_#3924160b] sm:p-5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 className="m-0 text-base font-bold">Order Summary</h2>
                {step === "payment" ? (
                  <span className="text-[10px] text-[#504534]">
                    {totalCount} {totalCount === 1 ? "Item" : "Items"}
                  </span>
                ) : (
                  <Link
                    href="/store/cart"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#90650a] no-underline hover:underline"
                  >
                    <ArrowLeft size={11} /> Edit Cart
                  </Link>
                )}
              </div>
              <div className="space-y-2">
                {items.length > 0 ? (
                  items.map((item) => (
                    <article
                      key={item.id}
                      className={`flex items-center gap-2 ${
                        step === "payment"
                          ? "border-b border-[#f0ebf0] py-2 last:border-b-0"
                          : "rounded-[17px] bg-[#fbf9fb] p-2"
                      }`}
                    >
                      <div
                        className={`relative h-10 w-10 shrink-0 overflow-hidden bg-[#f4f0ed] ${
                          step === "payment" ? "rounded-full" : "rounded-xl"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="40px"
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="m-0 truncate text-xs font-bold sm:text-sm">
                          {item.title}
                        </h3>
                        <p className="mb-0 mt-0.5 truncate text-[10px] text-[#71685c]">
                          {step === "payment"
                            ? `Qty: ${item.quantity} · ${item.variant}`
                            : `Variant: ${item.variant}`}
                        </p>
                        {step === "delivery" && (
                          <p className="mb-0 mt-0.5 text-xs text-[#71685c]">
                            Qty: {item.quantity}
                          </p>
                        )}
                      </div>
                      <strong className="shrink-0 text-xs">
                        {formatINR(item.price * item.quantity)}
                      </strong>
                    </article>
                  ))
                ) : (
                  <p className="rounded-xl bg-[#fbf9fb] p-3 text-xs text-[#71685c]">
                    Your cart is empty.{" "}
                    <Link
                      href="/store"
                      className="font-semibold text-[#90650a]"
                    >
                      Browse the store
                    </Link>
                    .
                  </p>
                )}
              </div>

              <div className="mt-3 space-y-2 border-t border-[#eee8ef] pt-3">
                <SummaryRow
                  label={step === "payment" ? "Subtotal" : "Bag Subtotal"}
                  value={formatINR(subtotal)}
                />
                <SummaryRow
                  label="Product Discounts"
                  value={`-${formatINR(0)}`}
                />
                <SummaryRow
                  label="Delivery Charges"
                  value={deliveryCharge ? formatINR(deliveryCharge) : "FREE"}
                />
                <SummaryRow
                  label="Estimated Taxes (GST 18% Incl.)"
                  value="Included"
                />
                {couponDiscount > 0 && (
                  <SummaryRow
                    label={`Coupon Discount (${promo.code})`}
                    value={`-${formatINR(couponDiscount)}`}
                  />
                )}
              </div>

              <div className="mt-3 flex items-end justify-between border-t border-[#eee8ef] pt-3">
                <div>
                  <strong className="block text-sm">Total Payable</strong>
                  <span className="text-xs text-[#71685c]">
                    Inclusive of all taxes
                  </span>
                </div>
                <strong className="text-[26px] leading-none font-bold text-[#90650a]">
                  {formatINR(totalPayable)}
                </strong>
              </div>
            </section>

            {step === "delivery" ? (
              <>
                <label className="flex cursor-pointer items-center gap-2 rounded-full bg-[#f4f0f5] px-4 py-3 text-xs font-semibold sm:text-sm">
                  <input
                    type="checkbox"
                    checked={billingSameAsDelivery}
                    onChange={(event) =>
                      setBillingSameAsDelivery(event.target.checked)
                    }
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="grid h-4 w-4 shrink-0 place-items-center rounded-[3px] border border-[#d59500] bg-white text-white peer-checked:bg-[#d59500] peer-focus-visible:ring-2 peer-focus-visible:ring-[#f3ae1c] peer-focus-visible:ring-offset-2"
                  >
                    {billingSameAsDelivery && (
                      <Check size={11} strokeWidth={3} />
                    )}
                  </span>
                  Billing address is same as delivery address
                </label>
                {!billingSameAsDelivery && (
                  <textarea
                    value={billingAddress}
                    onChange={(event) => setBillingAddress(event.target.value)}
                    required
                    rows={2}
                    placeholder="Enter your billing address"
                    className="w-full rounded-xl border border-[#eee8ef] bg-white p-3 text-xs outline-none focus:border-[#f3ae1c]"
                  />
                )}
              </>
            ) : (
              <section className="rounded-[22px] border border-[#eee8ef] bg-white p-4 shadow-[0_2px_8px_#3924160b]">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="m-0 text-xs font-bold">Delivery Address</h2>
                  <button
                    type="button"
                    onClick={() => setStep("delivery")}
                    className="text-xs font-semibold text-[#90650a] hover:underline"
                  >
                    Edit Address
                  </button>
                </div>
                {selectedAddress && (
                  <div className="mt-2 text-[10px] leading-[1.55] text-[#62574d]">
                    <strong className="block text-[11px] text-[#211e23]">
                      {selectedAddress.name}
                    </strong>
                    <span>{selectedAddress.address}</span>
                    <span className="mt-1 flex items-center gap-1 text-[#90650a]">
                      <Truck size={10} />
                      {deliveryMethod === "express"
                        ? `Express Delivery (${formatINR(deliveryCharge)})`
                        : "Standard Delivery (Free, 5–7 business days)"}
                    </span>
                  </div>
                )}
              </section>
            )}

            {step === "delivery" ? (
              <button
                type="button"
                disabled={!items.length || !selectedAddress}
                onClick={() => setStep("payment")}
                className="flex w-full items-center justify-center gap-1 rounded-full bg-[#f3ae1c] px-5 py-3 text-sm font-bold text-[#503900] shadow-[0_4px_12px_#d18e2930] transition hover:bg-[#e99e00] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue to Payment <ArrowRight size={14} />
              </button>
            ) : (
              <button
                type="button"
                disabled={
                  !items.length ||
                  (!billingSameAsDelivery && !billingAddress.trim()) ||
                  (paymentMethod === "wallet" && walletInsufficient)
                }
                onClick={handlePlaceOrder}
                className="flex w-full items-center justify-center gap-1 rounded-full bg-[#f3ae1c] px-5 py-3 text-sm font-bold text-[#503900] shadow-[0_4px_12px_#d18e2930] transition hover:bg-[#e99e00] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Pay Now · {formatINR(totalPayable)}
                <ArrowRight size={14} />
              </button>
            )}
            {step === "payment" ? (
              <button
                type="button"
                onClick={() => setStep("delivery")}
                className="flex w-full items-center justify-center gap-1 rounded-full border border-[#eee8ef] bg-white px-5 py-2.5 text-xs font-semibold text-[#504534] sm:text-sm"
              >
                <ArrowLeft size={12} /> Back to Checkout
              </button>
            ) : (
              <Link
                href="/store/cart"
                className="flex w-full items-center justify-center gap-1 rounded-full border border-[#eee8ef] bg-white px-5 py-2.5 text-xs font-semibold text-[#504534] no-underline sm:text-sm"
              >
                <ArrowLeft size={12} /> Back to Cart
              </Link>
            )}
            <p className="mb-0 text-center text-[10px] text-[#71685c]">
              {step === "payment" ? (
                "Your order will be placed after successful payment."
              ) : (
                <span className="inline-flex items-center justify-center gap-1 text-xs">
                  <ShieldCheck size={11} className="text-[#90650a]" />
                  Guaranteed 256-Bit Encrypted Secure Checkout
                </span>
              )}
            </p>
          </aside>
        </div>

        {step === "delivery" && (
          <>
            <div className="my-5 border-t border-[#eee8ef]" />
            <section className="grid gap-3 sm:grid-cols-3">
              {checkoutTrustItems.map(([iconName, title, description]) => {
                const Icon = trustIcons[iconName];
                return (
                  <article
                    key={title}
                    className="flex items-center gap-3 rounded-[22px] bg-[#f4f0f5] p-4"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f7e7c2] text-[#987522]">
                      <Icon size={16} />
                    </span>
                    <div>
                      <h2 className="m-0 text-sm font-bold">{title}</h2>
                      <p className="mb-0 mt-1 text-xs leading-5 text-[#62574d]">
                        {description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        )}
      </div>
    </main>
  );
}
