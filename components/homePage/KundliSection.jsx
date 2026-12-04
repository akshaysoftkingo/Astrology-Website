"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck, WandSparkles } from "lucide-react";

export default function KundliSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      className="mb-14 grid grid-cols-1 items-center gap-7 rounded-[20px] bg-white p-5 shadow-[0_8px_12px_#24172b12] sm:p-8 lg:mb-24 lg:grid-cols-12 lg:gap-10 lg:rounded-[24px] lg:p-11"
      id="kundli"
    >
      <div className="lg:col-span-7">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#fff1d4] px-3 py-1.5 text-[11px] font-bold text-[#7c5a0d]">
          <WandSparkles size={14} />
          Parashara Vedic Engine
        </span>
        <h2 className="mt-4 mb-3 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#211e23] sm:text-[30px] lg:text-[34px]">
          Get Your Comprehensive Janam Kundli
        </h2>
        <p className="m-0 max-w-[640px] text-sm leading-relaxed text-[#71685c] sm:text-base">
          Unlock deep insights into your planetary alignments, Vimshottari
          Dasha, Mangal Dosha, Sadesati status, and career prospects formulated
          through authentic Parashara Vedic calculations.
        </p>
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          <span className="flex items-center gap-2 text-xs font-bold text-[#211e23] sm:text-[13px]">
            <CircleCheck size={18} className="shrink-0 text-[#90650a]" />
            Instant Birth Chart Calculation
          </span>
          <span className="flex items-center gap-2 text-xs font-bold text-[#211e23] sm:text-[13px]">
            <CircleCheck size={18} className="shrink-0 text-[#90650a]" />
            Dosha &amp; Remedial Solutions
          </span>
          <span className="flex items-center gap-2 text-xs font-bold text-[#211e23] sm:text-[13px]">
            <CircleCheck size={18} className="shrink-0 text-[#90650a]" />
            Career &amp; Wealth Timeline
          </span>
          <span className="flex items-center gap-2 text-xs font-bold text-[#211e23] sm:text-[13px]">
            <CircleCheck size={18} className="shrink-0 text-[#90650a]" />
            100% Free Detailed PDF Download
          </span>
        </div>
      </div>

      <form
        className="grid gap-3 rounded-[20px] bg-[#f7f3f7] p-5 sm:p-6 lg:col-span-5"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <h3 className="m-0 text-lg font-bold text-[#211e23] sm:text-[19px]">
          {submitted ? "Your Kundli request is ready" : "Enter Birth Details"}
        </h3>
        <p className="m-0 text-xs leading-relaxed text-[#71685c] sm:text-sm">
          {submitted
            ? "Thanks! Your birth details have been saved for this session."
            : "Accurate time and coordinates ensure precise planetary degree placement"}
        </p>

        <label className="grid gap-1.5 text-[11px] font-bold text-[#71685c]">
          Full Name
          <input
            required
            placeholder="e.g. Aryan Sharma"
            className="min-w-0 rounded-full border border-transparent bg-white px-3.5 py-2.5 text-sm font-normal text-[#211e23] outline-none placeholder:text-[#a7adba] focus:border-[#f3ae1c]"
          />
        </label>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[11px] font-bold text-[#71685c]">
            Date of Birth
            <input
              required
              type="date"
              name="dateOfBirth"
              className="w-full min-w-0 rounded-full border border-transparent bg-white px-3.5 py-2.5 text-sm font-normal text-[#211e23] outline-none focus:border-[#f3ae1c]"
            />
          </label>
          <label className="grid gap-1.5 text-[11px] font-bold text-[#71685c]">
            Time of Birth
            <input
              type="time"
              name="timeOfBirth"
              required
              step="60"
              className="w-full min-w-0 rounded-full border border-transparent bg-white px-3.5 py-2.5 text-sm font-normal text-[#211e23] outline-none focus:border-[#f3ae1c]"
            />
          </label>
        </div>

        <label className="grid gap-1.5 text-[11px] font-bold text-[#71685c]">
          Birth City / Place
          <input
            required
            placeholder="e.g. New Delhi, India"
            className="min-w-0 rounded-full border border-transparent bg-white px-3.5 py-2.5 text-sm font-normal text-[#211e23] outline-none placeholder:text-[#a7adba] focus:border-[#f3ae1c]"
          />
        </label>

        <button
          className="mt-1 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-[#f3ae1c] px-5 py-3 text-sm font-bold text-[#604500] shadow-[0_3px_5px_#37230024] transition-opacity hover:opacity-95"
          type="submit"
        >
          {submitted ? "Request Submitted" : "Create Your Kundli"}
          <ArrowRight size={16} />
        </button>
      </form>
    </section>
  );
}
