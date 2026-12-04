"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  CalendarDays,
  ChevronRight,
  Check,
  CircleCheck,
  Gift,
  LockKeyhole,
  UserRound,
  Video,
} from "lucide-react";
import ProgressStep from "./ProgressStep";
import ReviewPanel from "./ReviewPanel";
import ReviewRows from "./ReviewRows";
import ReviewValue from "./ReviewValue";
import Guarantee from "./Guarantee";

export default function ReviewBooking({
  puja,
  price,
  form,
  muhurat,
  consent,
  onConsentChange,
  onEdit,
  onPay,
}) {
  const ritualDate = form.date
    ? new Date(`${form.date}T12:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date not selected";
  const birthDate = form.dob
    ? new Date(`${form.dob}T12:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "—";
  const location = [form.place, form.state, form.country]
    .filter(Boolean)
    .join(", ");
  const selectedSlot =
    muhurat === "morning"
      ? "Morning Muhurat (07:00 AM – 10:30 AM)"
      : "Evening Muhurat (04:30 PM – 08:00 PM)";

  return (
    <main className="mx-auto w-full max-w-[1640px] px-[18px] pb-12 pt-6 text-[var(--ink)] min-[761px]:px-6 min-[761px]:pt-8 min-[1101px]:px-10 min-[1101px]:pt-12">
      <nav
        aria-label="Breadcrumb"
        className="page-breadcrumb mb-5 flex flex-wrap items-center gap-2 text-xs text-[#504534]"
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
          Puja Services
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
        <button
          type="button"
          onClick={onEdit}
          className="border-0 bg-transparent p-0 text-[#504534]"
        >
          Booking
        </button>
        <ChevronRight
          size={14}
          aria-hidden="true"
          className="shrink-0 text-[#a89d8f]"
        />
        <span className="text-[var(--ink)]">Review</span>
      </nav>
      <div className="mb-7">
        <p className="mb-2 mt-0 text-xs font-bold uppercase tracking-[0.1em] text-[#90650a]">
          [ Sacred Ritual Configuration ]
        </p>
        <h1 className="page-title m-0 text-[clamp(30px,4vw,46px)] font-bold leading-tight tracking-[-1.5px]">
          Review Your Puja Booking
        </h1>
        <p className="page-description mb-0 mt-2 max-w-[850px]">
          Please carefully verify your ritual parameters, sankalp intentions,
          and devotee details before proceeding to the secure Dakshina payment
          gateway.
        </p>
      </div>

      <ol className="mb-7 grid list-none gap-2 rounded-[28px] bg-[#f6f2f7] p-3 md:grid-cols-3">
        <ProgressStep
          number={<Check size={20} strokeWidth={2.5} />}
          title="Devotee & Intentions"
          state="complete"
        />
        <ProgressStep
          number="02"
          title="Verification & Summary"
          state="active"
        />
        <ProgressStep
          number="03"
          title="Dakshina & Confirmation"
          state="pending"
        />
      </ol>

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.3fr)_minmax(380px,0.92fr)]">
        <div className="space-y-6">
          <ReviewPanel
            icon={Building2}
            title="Puja Details"
            action="Edit Puja"
            onEdit={onEdit}
          >
            <ReviewRows
              items={[
                ["Ritual Name", puja.title],
                [
                  "Associated Temple",
                  `${puja.temple}, ${puja.region.split(",")[0]}`,
                ],
                ["Estimated Duration", puja.duration],
                ["Assigned Vedic Pandits", `${puja.pandits} Expert Priests`],
              ]}
            />
          </ReviewPanel>

          <ReviewPanel
            icon={UserRound}
            title="Devotee Details"
            action="Edit Details"
            onEdit={onEdit}
          >
            <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <ReviewValue label="Full Name" value={form.name} strong />
              <ReviewValue label="Gender" value={form.gender} strong />
              <ReviewValue label="Date of Birth" value={birthDate} />
              <ReviewValue label="Gotra" value={form.gotra} />
              <ReviewValue label="Email Address" value={form.email} />
              <ReviewValue label="Mobile Number" value={`+91 ${form.mobile}`} />
              <ReviewValue label="Place of Birth" value={location} />
            </div>
          </ReviewPanel>

          <ReviewPanel
            icon={CircleCheck}
            title="Sankalp Details"
            action="Edit Details"
            onEdit={onEdit}
          >
            <ReviewRows items={[["Primary Purpose", form.purpose]]} />
            <p className="mb-2 mt-5 text-xs text-[#504534]">
              Specific Intention (Sankalp)
            </p>
            <blockquote className="m-0 rounded-[24px] bg-[#f6f2f7] p-5 text-sm leading-relaxed text-[var(--ink)]">
              “{form.intention}”
            </blockquote>
            {form.instructions && (
              <div className="mt-4">
                <ReviewValue
                  label="Additional Instructions"
                  value={form.instructions}
                />
              </div>
            )}
          </ReviewPanel>

          <ReviewPanel
            icon={CalendarDays}
            title="Puja Schedule & Delivery"
            action="Edit Schedule"
            onEdit={onEdit}
          >
            <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              <ReviewValue label="Scheduled Date" value={ritualDate} strong />
              <ReviewValue label="Muhurat Slot" value={selectedSlot} strong />
              <ReviewValue
                label="Devotee Count"
                value={`${form.devotees} ${Number(form.devotees) === 1 ? "Person" : "People"} (Individual Sankalp)`}
              />
              <ReviewValue
                label="Prasad Delivery"
                value="Home Dispatch Included"
              />
              <div className="sm:col-span-2">
                <ReviewValue label="Delivery Address" value={form.address} />
              </div>
            </div>
          </ReviewPanel>

          <label className="flex cursor-pointer items-start gap-4 rounded-[24px] bg-[#f6f2f7] p-5 text-sm leading-relaxed text-[var(--ink)] sm:p-6">
            <input
              type="checkbox"
              checked={consent}
              onChange={(event) => onConsentChange(event.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#90650a]"
            />
            <span>
              I hereby confirm that all astrological and personal particulars
              provided above (Name, Gotra, Birth Details) are accurate to the
              best of my knowledge. I authorize the temple priests to perform
              the sacred {puja.title} on my behalf.
            </span>
          </label>
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center gap-2 rounded-full bg-[#eee9ed] px-6 py-3 font-medium text-[var(--ink)]"
          >
            <ArrowLeft size={18} /> Back to Edit Details
          </button>
        </div>

        <aside className="space-y-6 xl:sticky xl:top-6">
          <section className="rounded-[32px] border border-[#f0ebf0] bg-white p-6 shadow-[0_8px_22px_rgba(33,30,35,0.08)] sm:p-8">
            <div className="flex items-center gap-4 border-b border-[#eee9ed] pb-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full bg-[#f6f2f7]">
                <Image
                  src={puja.image}
                  alt="Puja offerings"
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="m-0 text-xs font-bold uppercase tracking-[0.12em] text-[#90650a]">
                  Sacred Package
                </p>
                <h2 className="mb-0 mt-1 text-lg font-bold leading-tight">
                  {puja.title}
                </h2>
              </div>
            </div>
            <div className="space-y-3 py-4 text-xs sm:text-sm">
              <ReviewRows
                items={[
                  ["Puja Dakshina & Samagri", `₹${price}`],
                  [
                    `Brahmins Dakshina (${puja.pandits} Priests)`,
                    "Included",
                    true,
                  ],
                  ["Consecrated Prasad Dispatch", "Complimentary", true],
                  ["Taxes & GST (0%)", "₹0"],
                ]}
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-[#eee9ed] pt-5">
              <div>
                <h3 className="m-0 text-xl font-bold">Total Payable</h3>
                <p className="m-0 text-sm text-[#504534]">
                  All-inclusive ritual offering
                </p>
              </div>
              <strong className="text-3xl font-bold text-[#90650a]">
                ₹{price}
              </strong>
            </div>
            <button
              type="button"
              onClick={onPay}
              disabled={!consent}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f3ae1c] px-5 py-4 text-base font-semibold text-[#604500] shadow-[0_12px_24px_rgba(243,174,28,0.22)] transition hover:bg-[#e6a111] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <LockKeyhole size={20} /> Confirm &amp; Pay ₹{price}
            </button>
          </section>
          <section className="rounded-[32px] bg-[#f6f2f7] p-6 sm:p-8">
            <h3 className="mb-4 mt-0 text-base font-bold uppercase tracking-[0.06em]">
              AstroMul Temple Guarantee
            </h3>
            <Guarantee
              icon={BadgeCheck}
              title="100% Certified Vedic Pandits"
              text="Performed strictly according to Grihya Sutras and authentic shastras."
            />
            <Guarantee
              icon={Video}
              title="HD Video Recording"
              text="Personalized sankalp video clip delivered directly to your WhatsApp and portal."
            />
            <Guarantee
              icon={Gift}
              title="Energized Prasad Box"
              text="Sacred offerings are packed and shipped securely to your address."
            />
          </section>
        </aside>
      </div>
    </main>
  );
}
