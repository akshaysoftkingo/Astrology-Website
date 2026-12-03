"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleCheck } from "lucide-react";
import Field, { inputClass } from "@/components/puja/Field";
import Section from "@/components/puja/Section";
import MuhuratCard from "@/components/puja/MuhuratCard";
import ReviewBooking from "@/components/puja/ReviewBooking";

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
