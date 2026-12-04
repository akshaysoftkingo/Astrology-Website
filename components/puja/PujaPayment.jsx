"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Bell,
  Building2,
  CalendarDays,
  ChevronRight,
  Check,
  Clock3,
  CreditCard,
  Info,
  MapPin,
  ShieldCheck,
  UserRound,
  Wallet,
} from "lucide-react";
import BookingProgressStep from "@/components/puja/BookingProgressStep";
import { Line, money, Summary, Trust, VideoIcon } from "./PaymentParts";
import { paymentMethods } from "@/data/payment-methods";

export default function PujaPayment({
  puja,
  price,
  booking,
  onBack,
  onConfirm,
}) {
  const [method, setMethod] = useState("upi");
  const [vpa, setVpa] = useState("");
  const [verified, setVerified] = useState(false);
  const [message, setMessage] = useState("");
  const form = booking?.form ?? {};
  const amount = money(price);
  const ritualDate = form.date
    ? new Date(`${form.date}T12:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "To be confirmed";
  const slot =
    booking?.muhurat === "evening"
      ? "04:30 PM – 08:00 PM"
      : "07:00 AM – 10:30 AM";

  function verifyUpi() {
    if (!/^[\w.-]+@[\w.-]+$/.test(vpa.trim())) {
      setVerified(false);
      setMessage("Enter a valid UPI ID, such as name@bank.");
      return;
    }
    setVerified(true);
    setMessage("UPI ID is ready. You can proceed with your payment.");
  }

  function confirmPayment() {
    if (method === "upi" && !verified) {
      setMessage("Verify your UPI ID before proceeding.");
      return;
    }
    onConfirm({ method, vpa: method === "upi" ? vpa.trim() : "" });
  }

  return (
    <main className="payment-page min-h-screen bg-[#fbf8fc] text-[var(--ink)]">
      <header className="bg-[#f8f4f8] pb-8 pt-12 max-[1100px]:pt-8 max-[760px]:pt-6 min-[1101px]:pb-5 min-[1101px]:pt-8">
        <div className="mx-auto w-full max-w-[1640px] px-10 max-[1100px]:px-6 max-[760px]:px-[18px]">
          <nav
            aria-label="Breadcrumb"
            className="page-breadcrumb mb-4 flex flex-wrap items-center gap-2 text-sm text-[#504534]"
          >
            <Link href="/">⌂ Home</Link>
            <ChevronRight
              size={14}
              aria-hidden="true"
              className="shrink-0 text-[#a89d8f]"
            />
            <Link href="/puja">Puja</Link>
            <ChevronRight
              size={14}
              aria-hidden="true"
              className="shrink-0 text-[#a89d8f]"
            />
            <Link href={`/puja/${puja.slug}`}>{puja.title}</Link>
            <ChevronRight
              size={14}
              aria-hidden="true"
              className="shrink-0 text-[#a89d8f]"
            />
            <button
              onClick={onBack}
              className="border-0 bg-transparent p-0 text-inherit"
            >
              Booking
            </button>
            <ChevronRight
              size={14}
              aria-hidden="true"
              className="shrink-0 text-[#a89d8f]"
            />
            <span className="font-semibold text-[#1b1b1e]">Payment</span>
          </nav>
          <p className="payment-step-badge mb-2 inline-flex rounded-full bg-[#faebcc] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#755300]">
            ✺ Sacred Ritual Configuration · Step 03 of 03
          </p>
          <h1 className="page-title m-0 text-[clamp(38px,5vw,64px)] font-bold leading-tight tracking-[-2px]">
            Complete Your Payment
          </h1>
        </div>
      </header>

      <section className="border-y border-[#f0ebf0] bg-white px-5 py-5 sm:px-8 lg:px-12 min-[1101px]:py-3">
        <ol className="mx-auto grid w-full max-w-[1640px] list-none gap-3 px-10 py-0 max-[1100px]:px-6 max-[760px]:px-[18px] md:grid-cols-3">
          <BookingProgressStep
            number={<Check size={20} />}
            title="Devotee & Intentions"
            state="complete"
          />
          <BookingProgressStep
            number={<Check size={20} />}
            title="Review & Summary"
            state="complete"
          />
          <BookingProgressStep
            number="03"
            title="Payment & Confirmation"
            state="active"
          />
        </ol>
      </section>

      <div className="mx-auto grid max-w-[1640px] items-start gap-7 px-[18px] py-8 min-[761px]:px-6 min-[1101px]:grid-cols-[minmax(0,1.6fr)_minmax(350px,0.78fr)] min-[1101px]:px-10 min-[1101px]:py-5">
        <div>
          <section className="overflow-hidden rounded-[30px] bg-white shadow-[0_8px_22px_rgba(33,30,35,0.08)]">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-[#faf7fa] px-6 py-6 sm:px-9 min-[1101px]:px-7 min-[1101px]:py-4">
              <div>
                <h2 className="payment-method-title m-0 text-2xl font-bold sm:text-3xl min-[1101px]:text-2xl">
                  Select Payment Method
                </h2>
                <p className="payment-method-subtitle mb-0 mt-1 text-sm text-[#5d5244] sm:text-base min-[1101px]:text-sm">
                  Choose your preferred sacred Dakshina remittance mode
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#f1edf2] px-4 py-2 text-sm">
                <ShieldCheck size={19} className="text-[#896100]" />
                256-Bit SSL Encrypted
              </span>
            </div>
            <div className="space-y-4 p-5 sm:p-8 min-[1101px]:space-y-3 min-[1101px]:p-5">
              {paymentMethods.map((item) => (
                <label
                  key={item.id}
                  className={`payment-method-option block rounded-[24px] p-5 sm:p-6 min-[1101px]:p-4 ${item.disabled ? "cursor-not-allowed opacity-65" : "cursor-pointer"} ${method === item.id ? "bg-[#f8f4f8]" : "bg-[#fbf9fb]"}`}
                >
                  <div className="flex flex-wrap items-center gap-3">
                    <input
                      type="radio"
                      name="payment-method"
                      value={item.id}
                      disabled={item.disabled}
                      checked={method === item.id}
                      onChange={() => {
                        setMethod(item.id);
                        setMessage("");
                      }}
                      className="h-5 w-5"
                    />
                    {item.id === "card" && (
                      <CreditCard size={24} className="text-[#566078]" />
                    )}
                    {item.id === "bank" && (
                      <Building2 size={24} className="text-[#566078]" />
                    )}
                    {item.id === "wallet" && (
                      <Wallet size={24} className="text-[#827b70]" />
                    )}
                    <span className="payment-method-option-title text-xl font-bold sm:text-2xl min-[1101px]:text-xl">
                      {item.title}
                    </span>
                    <span className="ml-auto flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="payment-method-tag rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#554a3b] shadow-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </span>
                  </div>
                  <p className="payment-method-option-description mb-0 ml-8 mt-2 text-sm leading-relaxed text-[#5d5244] sm:ml-[52px] sm:text-base min-[1101px]:text-sm">
                    {item.description}
                    {item.disabled && (
                      <span className="block font-semibold text-[#d84343]">
                        Insufficient balance for this booking (Total: {amount}).
                        Please select UPI, card, or net banking.
                      </span>
                    )}
                  </p>
                  {method === item.id && item.id === "upi" && (
                    <div className="mt-5 rounded-[28px] bg-white p-5 shadow-sm sm:ml-[52px] sm:p-7 min-[1101px]:ml-[52px] min-[1101px]:mt-3 min-[1101px]:p-4">
                      <label
                        htmlFor="upi-id"
                        className="payment-entry-label mb-2 block text-sm font-medium"
                      >
                        Enter your Virtual Payment Address (VPA) / UPI ID
                      </label>
                      <div className="flex flex-col gap-3 sm:flex-row">
                        <div className="flex min-w-0 flex-1 items-center rounded-full bg-[#f7f3f7] px-5">
                          <span className="mr-3 font-bold text-[#665b49]">
                            @
                          </span>
                          <input
                            id="upi-id"
                            type="text"
                            inputMode="email"
                            autoComplete="off"
                            placeholder="name@bank"
                            value={vpa}
                            onChange={(event) => {
                              setVpa(event.target.value);
                              setVerified(false);
                              setMessage("");
                            }}
                            className="h-14 w-full min-w-0 border-0 bg-transparent text-base outline-none min-[1101px]:h-12"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={verifyUpi}
                          className="payment-verify-button inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-[#1b1b1e] px-6 font-semibold text-white hover:bg-black min-[1101px]:min-h-12"
                        >
                          <BadgeCheck size={20} />
                          Verify & Proceed
                        </button>
                      </div>
                      <p className="mb-0 mt-4 flex items-start gap-2 text-sm text-[#5d5244] min-[1101px]:mt-3">
                        <Info
                          size={18}
                          className="mt-0.5 shrink-0 text-[#916700]"
                        />
                        A payment request will be sent to your UPI app. Approve
                        it within 5 minutes.
                      </p>
                    </div>
                  )}
                  {method === item.id && item.id !== "upi" && (
                    <p className="mb-0 ml-8 mt-4 text-sm text-[#665b49] sm:ml-[52px]">
                      You’ll continue to the secure {item.title.toLowerCase()}{" "}
                      payment flow.
                    </p>
                  )}
                </label>
              ))}
            </div>
          </section>
          <section className="mt-6 grid gap-5 rounded-[24px] bg-[#f5f1f5] p-5 sm:grid-cols-3 sm:p-6">
            <Trust
              icon={ShieldCheck}
              title="256-Bit SSL Encryption"
              text="Your credentials are encrypted and protected."
            />
            <Trust
              icon={Building2}
              title="Direct Temple Escrow"
              text="Dakshina supports Vedic rituals and Samagri."
            />
            <Trust
              icon={Bell}
              title="Instant Confirmation"
              text="WhatsApp and SMS receipt with priest assignment."
            />
          </section>
          {message && (
            <p
              role="status"
              className={`mt-4 rounded-2xl px-5 py-3 text-sm ${verified ? "bg-green-50 text-green-800" : "bg-[#fff4da] text-[#705000]"}`}
            >
              {message}
            </p>
          )}
          <div className="mt-7 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 self-start rounded-full bg-[#f0edf1] px-6 py-3 font-semibold"
            >
              <ArrowLeft size={18} />
              Back to Review
            </button>
            <button
              type="button"
              onClick={confirmPayment}
              className="payment-confirm-button inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#f2ad1c] px-7 py-4 text-lg font-bold text-[#624600] shadow-md transition hover:bg-[#e6a111] sm:w-auto sm:px-9"
            >
              {`Pay ${amount} & Confirm Booking`} <ArrowRight size={21} />
            </button>
          </div>
          <p className="mt-5 text-center text-sm leading-relaxed text-[#5d5244]">
            Your sacred Puja will be registered with the Temple Board upon
            successful transaction.
          </p>
        </div>

        <aside className="payment-order-panel overflow-hidden rounded-[30px] border-t-[7px] border-[#f2ad1c] bg-white p-6 shadow-[0_8px_22px_rgba(33,30,35,0.1)] lg:sticky lg:top-6 sm:p-8 min-[1101px]:p-5">
          <div className="mb-4 flex items-center justify-between">
            <span className="rounded-full bg-[#faebcc] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#755300]">
              Puja Booking #PUJA-{String(form.mobile || "84920").slice(-5)}
            </span>
            <CalendarDays className="text-[#817765]" size={22} />
          </div>
          <h2 className="payment-order-title mb-4 mt-0 text-3xl font-bold min-[1101px]:text-2xl">
            Order Summary
          </h2>
          <div className="payment-order-summary rounded-[24px] bg-[#f7f3f7] p-5 min-[1101px]:p-4">
            <div className="mb-4 flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[#eee9ed] min-[1101px]:h-12 min-[1101px]:w-12">
                {puja.image && (
                  <Image
                    src={puja.image}
                    alt="Puja ritual"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                )}
              </div>
              <div>
                <h3 className="m-0 text-xl font-bold leading-tight min-[1101px]:text-lg">
                  {puja.title}
                </h3>
                <p className="mb-0 mt-1 text-xs font-semibold text-[#896100]">
                  Vedic Puja • {puja.category || "Health & Wellness"}
                </p>
              </div>
            </div>
            <Summary
              icon={MapPin}
              label="Kshetra"
              value={`${puja.temple}, ${puja.region.split(",")[0]}`}
            />
            <Summary
              icon={CalendarDays}
              label="Date"
              value={`${ritualDate}${form.date ? "" : ""}`}
            />
            <Summary icon={Clock3} label="Muhurat" value={`${slot} IST`} />
            <Summary
              icon={UserRound}
              label="Priests"
              value={`${puja.pandits} Vedic Brahmins Assigned`}
            />
            <Summary
              icon={UserRound}
              label="Devotee"
              value={`${form.name || "Devotee"}${form.gotra ? ` (Gotra: ${form.gotra})` : ""}`}
            />
          </div>
          <div className="space-y-2 py-4 text-sm">
            <Line label="Puja & Authentic Samagri" value={amount} />
            <Line
              label={`${puja.pandits} Brahmins Dakshina`}
              value="Included"
              gold
            />
            <Line
              label="Consecrated Prasad Express Postal"
              value="Complimentary (₹0)"
              gold
            />
            <Line label="Taxes & GST" value="₹0.00" />
          </div>
          <div className="rounded-[22px] bg-[#fff1d1] p-4">
            <div className="flex items-end justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-wide text-[#554a3b]">
                Total Payable
              </span>
              <strong className="text-4xl font-bold sm:text-5xl min-[1101px]:text-4xl">
                {amount}
              </strong>
            </div>
            <p className="mb-0 mt-2 text-xs font-medium text-[#554a3b]">
              All inclusive sacred Dakshina • No hidden charges
            </p>
          </div>
          <div className="mt-3 space-y-2 rounded-[24px] bg-[#fbf9fb] p-4 text-sm">
            <Trust icon={BadgeCheck} title="Authentic Vedic Shastra Vidhi" />
            <Trust
              icon={VideoIcon}
              title="Personalized Sankalp Video via WhatsApp"
            />
            <Trust
              icon={Bell}
              title="Live SMS & Muhurat updates from Temple Kshetra"
            />
          </div>
        </aside>
      </div>
    </main>
  );
}
