"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  Check,
  CircleCheck,
  Gift,
  LockKeyhole,
  Pencil,
  UserRound,
  Video,
} from "lucide-react";

const purposes = [
  "Health & Longevity (Mahamrityunjaya)",
  "Peace and wellbeing for my family",
  "Recovery and strength during a difficult time",
  "Other personal prayer",
];

export default function BookingForm({ puja, price, onReview, initialValues }) {
  const [step, setStep] = useState(1);
  const [muhurat, setMuhurat] = useState(initialValues?.muhurat ?? "morning");
  const [reviewConsent, setReviewConsent] = useState(true);
  const [form, setForm] = useState(
    () =>
      initialValues?.form ?? {
        name: "",
        gender: "",
        dob: "",
        gotra: "",
        email: "",
        mobile: "",
        place: "",
        state: "",
        country: "India",
        purpose: purposes[0],
        intention: "",
        instructions: "",
        date: "",
        devotees: "1",
        address: "",
      },
  );
  const update = (event) =>
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));

  if (step === 2) {
    return (
      <ReviewBooking
        puja={puja}
        price={price}
        form={form}
        muhurat={muhurat}
        consent={reviewConsent}
        onConsentChange={setReviewConsent}
        onEdit={() => setStep(1)}
        onPay={() => reviewConsent && setStep(3)}
      />
    );
  }

  if (step > 1) {
    return (
      <section className="rounded-[32px] bg-white p-7 shadow-sm sm:p-10">
        <div className="mb-6 flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-full bg-[#fff0d2] text-[#90650a]">
            <CircleCheck />
          </span>
          <div>
            <p className="m-0 text-sm text-[#90650a]">
              {step === 2 ? "Step 2 of 3 · Review" : "Step 3 of 3 · Payment"}
            </p>
            <h2 className="m-0 text-2xl font-bold">
              {step === 2 ? "Review your booking" : "Booking details confirmed"}
            </h2>
          </div>
        </div>
        <div className="grid gap-4 rounded-2xl bg-[#f6f2f7] p-5 sm:grid-cols-2">
          {[
            ["Devotee", form.name],
            ["Email", form.email],
            ["Puja date", form.date],
            [
              "Muhurat",
              muhurat === "morning"
                ? "Morning · 07:00 AM–10:30 AM"
                : "Evening · 04:30 PM–08:00 PM",
            ],
            ["Purpose", form.purpose],
            ["Total payable", `₹${price}`],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="m-0 text-xs text-[#81786e]">{label}</p>
              <p className="m-0 font-semibold">{value || "—"}</p>
            </div>
          ))}
        </div>
        {step === 2 ? (
          <div className="mt-7 flex flex-wrap justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-full bg-[#eee9ed] px-6 py-3 font-medium"
            >
              Edit details
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-2 rounded-full bg-[#f3ae1c] px-7 py-3 font-semibold text-[#342500]"
            >
              Continue to Payment <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setStep(2)}
            className="mt-7 rounded-full bg-[#f3ae1c] px-7 py-3 font-semibold text-[#342500]"
          >
            Back to booking summary
          </button>
        )}
      </section>
    );
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onReview({ form, muhurat });
        setStep(2);
      }}
      className="space-y-6"
    >
      <Section
        letter="A"
        title="Devotee Details"
        description="Enter details of the primary person for whom the Sankalp is being performed."
      >
        <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
          <Field
            label="Full Name"
            name="name"
            placeholder="e.g. Rajesh Sharma"
            required
            value={form.name}
            onChange={update}
            autoComplete="name"
          />
          <label className="grid gap-1.5 text-sm font-medium">
            Gender *
            <select
              name="gender"
              required
              value={form.gender}
              onChange={update}
              className={inputClass}
            >
              <option value="" disabled>
                Select Gender
              </option>
              <option>Male</option>
              <option>Female</option>
              <option>Other</option>
            </select>
          </label>
          <Field
            label="Date of Birth"
            name="dob"
            type="date"
            required
            value={form.dob}
            onChange={update}
          />
          <Field
            label="Gotra (Family Lineage)"
            name="gotra"
            placeholder="e.g. Kashyap / Vashistha"
            required
            value={form.gotra}
            onChange={update}
          />
          <Field
            label="Email Address"
            name="email"
            type="email"
            placeholder="rajesh.sharma@example.com"
            required
            value={form.email}
            onChange={update}
            autoComplete="email"
          />
          <label className="grid min-w-0 gap-1.5 text-sm font-medium">
            Mobile Number *
            <span className="grid min-w-0 grid-cols-[100px_minmax(0,1fr)] gap-2">
              <span
                className={`${inputClass} flex items-center justify-center whitespace-nowrap px-2 text-sm`}
              >
                +91 (IND)
              </span>
              <input
                name="mobile"
                type="tel"
                inputMode="numeric"
                pattern="[0-9]{10}"
                title="Enter a 10-digit mobile number"
                placeholder="98765 43210"
                required
                value={form.mobile}
                onChange={update}
                autoComplete="tel"
                className={`${inputClass} min-w-0`}
              />
            </span>
          </label>
        </div>
      </Section>
      <Section
        letter="B"
        title="Birth Details"
        description="Required for precise astrological alignment and mantra chanting."
      >
        <div className="grid gap-4 sm:grid-cols-3">
          <Field
            label="Place of Birth"
            name="place"
            placeholder="City / Town"
            required
            value={form.place}
            onChange={update}
          />
          <Field
            label="State"
            name="state"
            placeholder="State"
            required
            value={form.state}
            onChange={update}
          />
          <Field
            label="Country"
            name="country"
            placeholder="Country"
            required
            value={form.country}
            onChange={update}
          />
        </div>
      </Section>
      <Section
        letter="C"
        title="Sankalp Details"
        description="Define the core intent of your prayer to be chanted by the priests."
      >
        <div className="grid gap-5">
          <label className="grid gap-1.5 text-sm font-medium">
            Primary Purpose of Puja *
            <input
              type="text"
              name="purpose"
              value={form.purpose}
              onChange={update}
              placeholder="Enter your purpose"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Sankalp Intention / Specific Prayers *
            <textarea
              name="intention"
              required
              minLength={5}
              value={form.intention}
              onChange={update}
              placeholder="Mention names of family members to include in sankalp or specific wishes (e.g. recovery from prolonged illness...)"
              className={`${inputClass} min-h-28 resize-none py-4 placeholder:opacity-100`}
              style={{ fontSize: "16px", fontWeight: 400 }}
            />
          </label>
          <label className="grid gap-1.5 text-sm font-medium">
            Additional Instructions (Optional)
            <textarea
              name="instructions"
              value={form.instructions}
              onChange={update}
              placeholder="Any specific ritual preferences or timing notes..."
              className={`${inputClass} min-h-24 resize-none py-4 placeholder:opacity-100`}
              style={{ fontSize: "16px", fontWeight: 400 }}
            />
          </label>
        </div>
      </Section>
      <Section
        letter="D"
        title="Puja Schedule & Delivery"
        description="Choose your preferred muhurat and where to receive the blessed prasad."
      >
        <div className="grid gap-5 sm:grid-cols-2">
          <Field
            label="Select Auspicious Date"
            name="date"
            type="date"
            required
            value={form.date}
            onChange={update}
          />
          <Field
            label="Number of Devotees Named"
            name="devotees"
            type="number"
            min="1"
            max="20"
            required
            value={form.devotees}
            onChange={update}
          />
        </div>
        <fieldset className="mt-5">
          <legend className="mb-3 text-sm font-medium">
            Preferred Muhurat Selection *
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <MuhuratCard
              selected={muhurat === "morning"}
              onClick={() => setMuhurat("morning")}
              title="Morning Muhurat"
              time="07:00 AM – 10:30 AM"
              recommended
            />
            <MuhuratCard
              selected={muhurat === "evening"}
              onClick={() => setMuhurat("evening")}
              title="Evening Muhurat"
              time="04:30 PM – 08:00 PM"
            />
          </div>
        </fieldset>
        <label className="mt-5 grid gap-1.5 text-sm font-medium">
          Delivery Address for Blessed Prasad *
          <textarea
            name="address"
            required
            minLength={8}
            value={form.address}
            onChange={update}
            placeholder="House No., Street Name, Landmark, City, State, Pincode"
            className={`${inputClass} min-h-24 resize-none py-4 placeholder:opacity-100`}
            style={{ fontSize: "16px", fontWeight: 400 }}
          />
        </label>
      </Section>
      <label className="flex items-start gap-3 px-1 text-sm leading-relaxed text-[#665b49]">
        <input
          type="checkbox"
          required
          className="mt-1 h-4 w-4 accent-[#90650a]"
        />
        <span>
          I hereby declare that the details provided above are correct. I
          authorize AstroMul and associated priests to perform the Sankalp and
          Puja rituals on my behalf. I agree to the{" "}
          <a href="/terms" className="text-[#90650a] underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="/privacy" className="text-[#90650a] underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={`/puja/${puja.slug}`}
          className="inline-flex items-center justify-center gap-2 self-start rounded-full bg-[#eee9ed] px-6 py-3 font-medium text-[var(--ink)] no-underline hover:bg-[#e6e0e6]"
        >
          <ArrowLeft size={18} /> Back to Puja Details
        </Link>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f3ae1c] px-7 py-4 font-semibold text-[#342500] transition hover:bg-[#e6a111]"
        >
          Continue to Review Booking <ArrowRight size={18} />
        </button>
      </div>
    </form>
  );
}

const inputClass =
  "w-full rounded-full border-0 bg-[#f6f2f7] px-4 py-3 text-base font-normal text-[var(--ink)] outline-none transition placeholder:text-[#9aa0aa]";

function Field({ label, name, type = "text", ...props }) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      {label} *
      <input name={name} type={type} className={inputClass} {...props} />
    </label>
  );
}
function Section({ letter, title, description, children }) {
  return (
    <section className="rounded-[32px] bg-white p-6 shadow-[0_2px_4px_rgba(33,30,35,0.04)] sm:p-9">
      <div className="mb-6 flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffe0aa] text-lg font-semibold text-[#90650a]">
          {letter}
        </span>
        <div>
          <h2 className="m-0 text-2xl font-bold tracking-tight">{title}</h2>
          <p className="mb-0 mt-1 text-sm text-[#665b49]">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
function MuhuratCard({ selected, onClick, title, time, recommended = false }) {
  return (
    <button
      type="button"
      onClick={onClick}
      role="radio"
      aria-checked={selected}
      className={`flex items-start gap-3 rounded-full px-5 py-4 text-left transition ${selected ? "bg-[#fff4dc] ring-1 ring-[#edb02d]" : "bg-[#f6f2f7] hover:bg-[#f0ebf0]"}`}
    >
      <span
        aria-hidden="true"
        className={`mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full border bg-white ${selected ? "border-[#90650a]" : "border-[#888]"}`}
      >
        {selected && <span className="h-2.5 w-2.5 rounded-full bg-[#90650a]" />}
      </span>
      <span>
        <span className="flex flex-wrap items-center gap-2 font-semibold">
          {title}
          {recommended && (
            <span className="rounded-full bg-[#f3ae1c] px-2 py-0.5 text-xs">
              Recommended
            </span>
          )}
        </span>
        <span className="block text-sm font-normal text-[#665b49]">{time}</span>
      </span>
    </button>
  );
}

export function ReviewBooking({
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
    <main className="mx-auto w-full max-w-[1600px] px-5 pb-12 pt-7 text-[var(--ink)] sm:px-8 lg:px-12">
      <nav
        aria-label="Breadcrumb"
        className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#504534]"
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
        <button
          type="button"
          onClick={onEdit}
          className="border-0 bg-transparent p-0 text-[#504534]"
        >
          Booking
        </button>
        <span>/</span>
        <span className="text-[var(--ink)]">Review</span>
      </nav>
      <div className="mb-7">
        <p className="mb-2 mt-0 text-xs font-bold uppercase tracking-[0.1em] text-[#90650a]">
          [ Sacred Ritual Configuration ]
        </p>
        <h1 className="m-0 text-[clamp(30px,4vw,46px)] font-bold leading-tight tracking-[-1.5px]">
          Review Your Puja Booking
        </h1>
        <p className="mb-0 mt-2 max-w-[850px] text-base leading-relaxed text-[#504534]">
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
              className="mt-1 h-5 w-5 shrink-0 accent-[#90650a]"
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

function ProgressStep({ number, title, state }) {
  const active = state === "active";
  return (
    <li
      className={`flex min-h-[68px] items-center gap-3 rounded-full px-4 py-2 ${active ? "border border-[#f3ae1c] bg-white shadow-sm" : state === "complete" ? "bg-white" : "text-[#8f8983]"}`}
    >
      <span
        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold ${active ? "bg-[#f3ae1c] text-[#604500]" : state === "complete" ? "bg-[#f0ecef] text-[#90650a]" : "bg-[#f0ecef]"}`}
      >
        {number}
      </span>
      <span>
        <span
          className={`block text-xs font-bold uppercase tracking-[0.1em] ${active || state === "complete" ? "text-[#504534]" : ""}`}
        >
          {state === "active"
            ? "Active Review"
            : state === "complete"
              ? "Step 01"
              : "Pending"}
        </span>
        <strong className="text-sm sm:text-base">{title}</strong>
      </span>
    </li>
  );
}

function ReviewPanel({ icon: Icon, title, action, onEdit, children }) {
  return (
    <section className="rounded-[28px] bg-white p-5 shadow-[0_2px_5px_rgba(33,30,35,0.05)] sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#eee9ed] pb-3">
        <h2 className="m-0 flex items-center gap-2.5 text-xl font-bold sm:text-2xl">
          <Icon size={22} className="shrink-0 text-[#90650a]" />
          {title}
        </h2>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f0ecef] px-3 py-1.5 text-xs font-medium"
        >
          <Pencil size={15} />
          {action}
        </button>
      </div>
      {children}
    </section>
  );
}

function ReviewRows({ items }) {
  return (
    <div className="space-y-2.5 text-sm">
      {items.map(([label, value, gold = false]) => (
        <div key={label} className="flex items-start justify-between gap-4">
          <span className="text-[#504534]">{label}</span>
          <span
            className={`text-right ${gold ? "font-semibold text-[#90650a]" : "font-medium text-[var(--ink)]"}`}
          >
            {value}
          </span>
        </div>
      ))}
    </div>
  );
}

function ReviewValue({ label, value, strong = false }) {
  return (
    <div className="min-w-0">
      <p className="m-0 text-xs text-[#504534]">{label}</p>
      <p
        className={`m-0 break-words text-sm ${strong ? "font-semibold" : "text-[var(--ink)]"}`}
      >
        {value || "—"}
      </p>
    </div>
  );
}

function Guarantee({ icon: Icon, title, text }) {
  return (
    <div className="mb-4 flex items-start gap-3 last:mb-0">
      <Icon size={20} className="mt-0.5 shrink-0 text-[#90650a]" />
      <div>
        <h4 className="m-0 text-sm font-semibold">{title}</h4>
        <p className="mb-0 mt-1 text-xs leading-relaxed text-[#504534]">
          {text}
        </p>
      </div>
    </div>
  );
}
