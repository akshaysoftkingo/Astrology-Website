"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarCheck,
  ChevronRight,
  Check,
  CircleCheck,
  Clock3,
  Download,
  Headphones,
  MapPin,
  Package,
  ShieldCheck,
  Truck,
  Video,
  Wheat,
} from "lucide-react";
import { Fact, getBookingId, Meta, Timeline } from "./ConfirmationParts";

export default function PujaConfirmation({
  puja,
  price,
  booking,
  payment,
  onViewBookings,
}) {
  const form = booking?.form ?? {};
  const bookingId = getBookingId(form);
  const ritualDate = form.date
    ? new Date(`${form.date}T12:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Date to be confirmed";
  const shortDate = form.date
    ? new Date(`${form.date}T12:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      })
    : "Scheduled soon";
  const slot =
    booking?.muhurat === "evening"
      ? "Evening (04:30 PM – 08:00 PM IST)"
      : "Morning (07:00 AM – 10:30 AM IST)";
  const confirmedAt = new Date(payment.confirmedAt);
  const transactionId = `AST-PAY-${bookingId.slice(-5)}`;
  const amount = `₹${Number(String(price).replace(/[^\d.]/g, "") || 0).toLocaleString("en-IN")}`;
  const address =
    [form.address, form.place, form.state, form.country]
      .filter(Boolean)
      .join(", ") || "Delivery address provided during booking";
  const materials =
    puja.slug === "maha-mrityunjaya-jaap-havan"
      ? [
          "Pure A2 Desi Cow Ghee",
          "Fresh Sacred Belpatra",
          "5-Mukhi Energized Mala",
          "Trimbakeshwar Bhasma (Vibhuti)",
        ]
      : [
          "Pure ritual Samagri",
          "Consecrated flowers & offerings",
          "Energized Prasad",
          "Temple blessed Vibhuti",
        ];

  function downloadReceipt() {
    const receipt = [
      "ASTROMUL PUJA BOOKING RECEIPT",
      `Booking ID: #${bookingId}`,
      `Payment ID: ${transactionId}`,
      `Ritual: ${puja.title}`,
      `Devotee: ${form.name || "Devotee"}`,
      `Gotra: ${form.gotra || "Not provided"}`,
      `Ritual date: ${ritualDate}`,
      `Muhurat: ${slot}`,
      `Amount paid: ${amount}`,
      `Confirmed: ${confirmedAt.toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })} IST`,
    ].join("\n");
    const url = URL.createObjectURL(
      new Blob([receipt], { type: "text/plain;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${bookingId}-receipt.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <main className="min-h-screen bg-[#fbf8fc] px-[18px] pb-10 pt-6 text-[var(--ink)] min-[761px]:px-6 min-[761px]:pt-8 min-[1101px]:px-10 min-[1101px]:pt-12">
      <div className="mx-auto max-w-[1560px]">
        <nav
          aria-label="Breadcrumb"
          className="page-breadcrumb mb-6 flex flex-wrap items-center gap-2 text-sm text-[#504534]"
        >
          <Link href="/">Home</Link>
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
          <span className="font-semibold text-[#1b1b1e]">Confirmation</span>
        </nav>

        <section className="rounded-[34px] bg-white px-6 py-10 text-center shadow-sm sm:px-10 sm:py-14 lg:py-16">
          <span className="mx-auto mb-7 grid h-20 w-20 place-items-center rounded-full bg-[#fff0d2] ring-8 ring-[#fff8e9]">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-[#f2ad1c] text-[#5f4300] shadow-md">
              <Check size={34} strokeWidth={3} />
            </span>
          </span>
          <p className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full bg-[#ffe0a4] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#674900]">
            <span className="h-2 w-2 rounded-full bg-[#896100]" />
            Payment Successful &amp; Confirmed
          </p>
          <h1 className="page-title mx-auto mb-3 mt-0 max-w-5xl text-[clamp(34px,5vw,62px)] font-bold leading-tight tracking-[-1.5px]">
            Your Puja Booking is Confirmed!
          </h1>
          <p className="page-description mx-auto mb-9 max-w-4xl">
            Your payment was successful and your sacred ritual has been
            registered with the temple parishad. AstroMul wishes you deep peace,
            restored vitality, and lasting prosperity.
          </p>
          <div className="mx-auto grid max-w-[1120px] gap-5 rounded-[24px] bg-[#f7f3f7] p-5 text-left sm:grid-cols-2 lg:grid-cols-4 lg:p-6">
            <Meta label="Booking ID" value={`#${bookingId}`} />
            <Meta label="Payment ID" value={transactionId} />
            <Meta label="Amount Paid" value={amount} accent />
            <Meta
              label="Date & Time"
              value={`${confirmedAt.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" })}, ${confirmedAt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" })} IST`}
            />
          </div>
        </section>

        <div className="mt-7 grid items-start gap-7 xl:grid-cols-[minmax(0,1.35fr)_minmax(400px,1fr)]">
          <section className="rounded-[32px] bg-white p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="m-0 flex items-center gap-2 text-2xl font-bold sm:text-3xl">
                <Building2 className="text-[#896100]" />
                Confirmed Sacred Ritual
              </h2>
              <span className="rounded-full bg-[#e0e6ff] px-4 py-2 text-xs font-semibold text-[#596481]">
                {puja.category || "Vedic Puja"} (
                {puja.category === "Health & Wellness"
                  ? "Ayushya Arogya"
                  : "Sankalp Seva"}
                )
              </span>
            </div>
            <div className="flex flex-col gap-5 rounded-[24px] bg-[#f7f3f7] p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-2xl bg-[#eee9ed] sm:h-36 sm:w-56">
                {puja.image && (
                  <Image
                    src={puja.image}
                    alt={`${puja.title} ritual`}
                    fill
                    sizes="(max-width: 640px) 100vw, 224px"
                    className="object-cover"
                  />
                )}
              </div>
              <div>
                <h3 className="mb-2 mt-0 text-2xl font-bold">{puja.title}</h3>
                <p className="mb-3 text-sm leading-relaxed text-[#5d5244]">
                  {puja.description}
                </p>
                <p className="mb-0 flex items-start gap-2 font-semibold text-[#896100]">
                  <MapPin size={19} className="mt-0.5 shrink-0" />
                  {puja.temple}, {puja.region}
                </p>
              </div>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <Fact
                label="Scheduled Muhurat Date"
                value={ritualDate}
                note="Auspicious date selected"
              />
              <Fact
                label="Ritual Muhurat Slot"
                value={slot}
                note="Temple local time"
              />
              <Fact
                label="Presiding Purohits"
                value={`${puja.pandits} Certified Vedic Brahmins`}
                note={`${puja.temple} Gurukul Certified`}
              />
              <Fact
                label="Primary Devotee & Gotra"
                value={form.name || "Devotee"}
                note={`${form.gotra || "Gotra not provided"} Gotra`}
              />
            </div>
            <div className="mt-5 rounded-[22px] bg-[#f7f3f7] p-5">
              <h3 className="mb-3 mt-0 flex items-center gap-2 text-base font-bold uppercase tracking-wide">
                <Wheat size={20} className="text-[#896100]" />
                Consecrated Samagri Included in Dakshina
              </h3>
              <div className="flex flex-wrap gap-2">
                {materials.map((item) => (
                  <span
                    key={item}
                    className="rounded-full bg-[#e9e5e9] px-3 py-1.5 text-xs font-semibold text-[#554a3b]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </section>

          <section className="rounded-[32px] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="mb-4 mt-0 flex items-center gap-2 text-2xl font-bold">
              <CalendarCheck className="text-[#896100]" />
              Vedic Vidhi Pipeline
            </h2>
            <p className="mb-5 leading-relaxed text-[#5d5244]">
              The ritual will follow canonical Vedic Shastra Vidhi, with your
              personalized name and gotra Sankalp recitation.
            </p>
            <div className="flex items-start gap-3 rounded-xl bg-[#fff7e7] p-4 text-sm leading-relaxed text-[#755300]">
              <Video size={21} className="mt-0.5 shrink-0" />
              HD recording of your personalized Sankalp recitation will be
              shared directly via WhatsApp.
            </div>
            <hr className="my-7 border-0 border-t border-[#eee9ed]" />
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h2 className="m-0 flex items-center gap-2 text-2xl font-bold">
                <Package className="text-[#896100]" />
                Prasad Delivery
              </h2>
              <span className="rounded-full bg-[#f1edf2] px-3 py-1.5 text-xs font-semibold">
                🚚 Insured Dispatch
              </span>
            </div>
            <div className="rounded-[22px] bg-[#f7f3f7] p-5">
              <div className="flex justify-between gap-3 text-sm">
                <span className="font-semibold uppercase tracking-wide text-[#665b49]">
                  Recipient
                </span>
                <strong>{form.name || "Devotee"}</strong>
              </div>
              <p className="mb-1 mt-5 text-sm font-semibold uppercase tracking-wide text-[#665b49]">
                Address
              </p>
              <p className="m-0 leading-relaxed">{address}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#ece8ed] px-4 py-3 text-sm">
                <span className="flex items-center gap-2">
                  <Clock3 size={18} className="text-[#896100]" />
                  Delivery Status
                </span>
                <strong className="text-[#896100]">Dispatch after Puja</strong>
              </div>
            </div>
            <p className="mb-0 mt-5 flex items-start gap-3 text-sm leading-relaxed text-[#5d5244]">
              <BadgeCheck
                size={20}
                className="mt-0.5 shrink-0 text-[#897d69]"
              />
              Blessed Prasad and energized ritual offerings will be carefully
              packed for delivery.
            </p>
          </section>
        </div>

        <section className="mt-7 rounded-[32px] bg-white p-6 sm:p-10">
          <div className="mb-7 flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-wider text-[#896100]">
                Execution Timeline
              </p>
              <h2 className="m-0 text-3xl font-bold sm:text-4xl">
                What Happens Next?
              </h2>
            </div>
            <p className="mb-0 max-w-xl leading-relaxed text-[#5d5244]">
              Your spiritual journey with AstroMul is guided with care and
              strict Vedic protocol at every step.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <Timeline
              step="01"
              title="Booking Confirmed"
              icon={CircleCheck}
              text={`Your Dakshina is secured, your ${booking?.muhurat || "morning"} Muhurat slot is reserved, and the ceremony is assigned to resident purohits.`}
              status="Completed"
              active
            />
            <Timeline
              step="02"
              title="Puja Preparation"
              icon={Clock3}
              text="Pandits prepare authentic Samagri and register your devotee name, birth details, and Gotra for Sankalp."
              status={`Preparation before ${shortDate}`}
            />
            <Timeline
              step="03"
              title="Puja & Prasad Dispatch"
              icon={Truck}
              text="The sacred ritual is performed. Your Sankalp recording is shared and Prasad is prepared for dispatch."
              status="Updates sent by SMS & WhatsApp"
            />
          </div>
        </section>

        <div className="my-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <button
            onClick={downloadReceipt}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f2ad1c] px-7 py-4 font-bold text-[#604500] shadow-md"
          >
            <Download size={20} />
            Download Booking Receipt
          </button>
          <button
            onClick={onViewBookings}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-semibold shadow-sm"
          >
            <CalendarCheck size={20} />
            View My Puja Bookings
          </button>
          <Link
            href="/puja"
            className="inline-flex items-center justify-center gap-2 px-5 py-4 font-semibold text-[#896100]"
          >
            Continue Exploring AstroMul <ArrowRight size={18} />
          </Link>
        </div>
        <footer className="flex flex-col items-start justify-between gap-4 rounded-[24px] bg-[#f5f1f5] p-5 sm:flex-row sm:items-center sm:px-7">
          <div className="flex items-start gap-3 text-sm leading-relaxed text-[#5d5244]">
            <Headphones size={22} className="mt-1 shrink-0 text-[#896100]" />
            <p className="m-0">
              For booking assistance, contact AstroMul Support at{" "}
              <strong className="text-[#1b1b1e]">support@astromul.com</strong>{" "}
              or call{" "}
              <strong className="text-[#1b1b1e]">1800-ASTRO-SEVA</strong>{" "}
              (Booking ID:{" "}
              <strong className="text-[#1b1b1e]">#{bookingId}</strong>).
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#eee9ed] px-4 py-2 text-xs font-bold uppercase tracking-wide text-[#665b49]">
            <ShieldCheck size={18} className="text-[#896100]" />
            256-Bit SSL Encrypted &amp; Temple Escrow Verified
          </span>
        </footer>
      </div>
    </main>
  );
}
