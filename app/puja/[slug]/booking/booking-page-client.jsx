"use client";

import { useState } from "react";
import Link from "next/link";
import {
  BadgeCheck,
  CircleCheck,
  LockKeyhole,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import BookingForm, { ReviewBooking } from "./booking-form";

export default function BookingPageClient({ puja, price }) {
  const [stage, setStage] = useState(1);
  const [booking, setBooking] = useState(null);
  const [consent, setConsent] = useState(true);

  if (stage === 2 && booking) {
    return (
      <ReviewBooking
        puja={puja}
        price={price}
        form={booking.form}
        muhurat={booking.muhurat}
        consent={consent}
        onConsentChange={setConsent}
        onEdit={() => setStage(1)}
        onPay={() => consent && setStage(3)}
      />
    );
  }

  if (stage === 3) {
    return (
      <main className="mx-auto w-full max-w-[900px] px-6 py-16 text-center text-[var(--ink)] sm:px-10">
        <section className="rounded-[32px] bg-white p-8 shadow-sm sm:p-12">
          <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-[#fff0d2] text-[#90650a]">
            <LockKeyhole size={28} />
          </span>
          <p className="m-0 text-sm font-bold uppercase tracking-[0.12em] text-[#90650a]">
            Dakshina &amp; Confirmation
          </p>
          <h1 className="mb-3 mt-2 text-3xl font-bold">
            Your booking is ready for payment
          </h1>
          <p className="mx-auto max-w-lg text-[#665b49]">
            Your {puja.title} details have been reviewed. Secure payment
            processing will be available here.
          </p>
          <p className="my-7 text-4xl font-bold text-[#90650a]">₹{price}</p>
          <button
            type="button"
            onClick={() => setStage(2)}
            className="rounded-full bg-[#eee9ed] px-6 py-3 font-medium"
          >
            Back to Review
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1440px] pb-16 pt-8 text-[var(--ink)]">
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-2 text-sm text-[#665b49]"
      >
        <Link href="/" className="no-underline hover:text-[#90650a]">
          Home
        </Link>
        <span>/</span>
        <Link href="/puja" className="no-underline hover:text-[#90650a]">
          Puja Services
        </Link>
        <span>/</span>
        <Link
          href={`/puja/${puja.slug}`}
          className="no-underline hover:text-[#90650a]"
        >
          {puja.title}
        </Link>
        <span>/</span>
        <span className="text-[var(--ink)]">Booking</span>
      </nav>
      <header className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <h1 className="m-0 text-[clamp(38px,5vw,58px)] font-bold leading-tight tracking-[-2px]">
            Book Your Puja
          </h1>
          <p className="mb-0 mt-2 text-lg leading-relaxed text-[#665b49]">
            Complete your sankalp details to invoke divine blessings with
            authentic Vedic rituals.
          </p>
        </div>
      </header>

      <ol className="mb-7 grid list-none gap-2 rounded-[28px] bg-[#f6f2f7] p-3 md:grid-cols-3">
        <BookingProgressStep
          number="01"
          title="Devotee & Intentions"
          state="active"
        />
        <BookingProgressStep
          number="02"
          title="Verification & Summary"
          state="pending"
        />
        <BookingProgressStep
          number="03"
          title="Dakshina & Confirmation"
          state="pending"
        />
      </ol>

      <div className="grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_400px]">
        <BookingForm
          puja={puja}
          price={price}
          initialValues={booking}
          onReview={(details) => {
            setBooking(details);
            setStage(2);
          }}
        />
        <aside className="rounded-[32px] bg-white p-7 shadow-[0_6px_18px_rgba(33,30,35,0.08)] lg:sticky lg:top-24 lg:p-8">
          <span className="inline-block rounded-lg bg-[#fff0d2] px-3 py-1 text-sm font-medium text-[#775500]">
            Step 1 of 3 · Summary
          </span>
          <h2 className="mb-2 mt-3 text-[27px] font-bold leading-tight">
            {puja.title}
          </h2>
          <p className="mb-6 flex items-center gap-2 text-[#665b49]">
            <MapPin size={17} className="shrink-0 text-[#90650a]" />
            {puja.temple}, {puja.region.split(",")[0]}
          </p>
          <div className="space-y-3 border-y border-[#eee9ed] py-5 text-sm">
            <SummaryRow label="Duration" value={puja.duration} />
            <SummaryRow
              label="Priests Performing"
              value={`${puja.pandits} Vedic Brahmins`}
            />
            <SummaryRow
              label="Scheduled Slot"
              value="Choose your date and time"
            />
            <SummaryRow label="Sankalp Type" value="Individual Devotee" />
          </div>
          <h3 className="mb-3 mt-6 text-base font-bold">Cost Breakdown</h3>
          <div className="space-y-3 text-sm text-[#665b49]">
            <SummaryRow label="Puja Dakshina & Samagri" value={`₹${price}`} />
            <SummaryRow label="Brahmins Dakshina" value="Included" gold />
            <SummaryRow
              label="Consecrated Prasad Dispatch"
              value="Complimentary"
              gold
            />
            <SummaryRow label="Taxes & GST" value="₹0" />
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-[#eee9ed] pt-5">
            <div>
              <span className="mt-1 block text-sm text-[#665b49]">
                Total Payable
              </span>
              <strong className="text-3xl">₹{price}</strong>
            </div>
            <BadgeCheck size={28} color="#90650a" />
          </div>
          <ul className="mt-5 space-y-3 rounded-[24px] bg-[#f6f2f7] p-4 text-[13px]">
            <TrustItem>100% Certified Vedic Pandits</TrustItem>
            <TrustItem>Video recording of Sankalp provided</TrustItem>
            <TrustItem>Energized Prasad with postal tracking</TrustItem>
          </ul>
          <div className="mt-5 flex items-center gap-2 text-xs text-[#665b49]">
            <ShieldCheck size={15} className="text-[#90650a]" />
            Secure booking details
          </div>
        </aside>
      </div>
    </main>
  );
}

function SummaryRow({ label, value, gold = false }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-[#504534]">{label}</span>
      <span
        className={`text-right ${gold ? "font-medium text-[#90650a]" : "text-[var(--ink)]"}`}
      >
        {value}
      </span>
    </div>
  );
}

function TrustItem({ children }) {
  return (
    <li className="flex items-center gap-2">
      <CircleCheck
        size={16}
        fill="#90650a"
        color="white"
        className="shrink-0"
      />
      {children}
    </li>
  );
}

function BookingProgressStep({ number, title, state }) {
  const active = state === "active";
  return (
    <li
      className={`flex min-h-[68px] items-center gap-3 rounded-full px-4 py-2 ${active ? "border border-[#f3ae1c] bg-white shadow-sm" : "text-[#8f8983]"}`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold ${active ? "bg-[#f3ae1c] text-[#604500]" : "bg-[#f0ecef]"}`}
      >
        {number}
      </span>
      <span>
        <span
          className={`block text-xs font-bold uppercase tracking-[0.1em] ${active ? "text-[#90650a]" : ""}`}
        >
          {active ? "Current Step" : "Pending"}
        </span>
        <strong className="text-sm sm:text-base">{title}</strong>
      </span>
    </li>
  );
}
