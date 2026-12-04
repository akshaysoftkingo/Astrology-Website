"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BadgeCheck, ChevronRight, MapPin, ShieldCheck } from "lucide-react";
import BookingForm from "./booking-form";
import ReviewBooking from "@/components/puja/ReviewBooking";
import BookingProgressStep from "@/components/puja/BookingProgressStep";
import SummaryRow from "@/components/puja/SummaryRow";
import TrustItem from "@/components/puja/TrustItem";
import PujaPayment from "@/components/puja/PujaPayment";
import PujaConfirmation from "@/components/puja/PujaConfirmation";

export default function BookingPageClient({ puja, price }) {
  const router = useRouter();
  const [stage, setStage] = useState(1);
  const [booking, setBooking] = useState(null);
  const [consent, setConsent] = useState(true);
  const [payment, setPayment] = useState(null);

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
      <PujaPayment
        puja={puja}
        price={price}
        booking={booking}
        onBack={() => setStage(2)}
        onConfirm={(details) => {
          setPayment({ ...details, confirmedAt: new Date().toISOString() });
          setStage(4);
        }}
      />
    );
  }

  if (stage === 4) {
    return (
      <PujaConfirmation
        puja={puja}
        price={price}
        booking={booking}
        payment={payment}
        onViewBookings={() => router.push("/puja")}
      />
    );
  }

  return (
    <main className="mx-auto w-full max-w-[1640px] px-[18px] pb-16 pt-6 min-[761px]:px-6 min-[761px]:pt-8 min-[1101px]:px-10 min-[1101px]:pt-12 text-[var(--ink)]">
      <nav
        aria-label="Breadcrumb"
        className="page-breadcrumb mb-6 flex flex-wrap items-center gap-2 text-sm text-[#665b49]"
      >
        <Link href="/" className="no-underline hover:text-[#90650a]">
          Home
        </Link>
        <ChevronRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-[#a89d8f]"
        />
        <Link href="/puja" className="no-underline hover:text-[#90650a]">
          Puja
        </Link>
        <ChevronRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-[#a89d8f]"
        />
        <Link
          href={`/puja/${puja.slug}`}
          className="no-underline hover:text-[#90650a]"
        >
          {puja.title}
        </Link>
        <ChevronRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-[#a89d8f]"
        />
        <span className="text-[var(--ink)]">Booking</span>
      </nav>
      <header className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div>
          <h1 className="page-title m-0 text-[clamp(38px,5vw,58px)] font-bold leading-tight tracking-[-2px]">
            Book Your Puja
          </h1>
          <p className="page-description mb-0 mt-2">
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
