"use client";

import { useState } from "react";
import { ArrowRight, CircleCheck, WandSparkles } from "lucide-react";

export default function KundliSection() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="kundli-panel" id="kundli">
      <div className="kundli-copy">
        <span className="pill">
          <span>
            <WandSparkles size={14} />
          </span>{" "}
          Parashara Vedic Engine
        </span>
        <h2 className="font-bold">Get Your Comprehensive Janam Kundli</h2>
        <p>
          Unlock deep insights into your planetary alignments, Vimshottari
          Dasha, Mangal Dosha, Sadesati status, and career prospects formulated
          through authentic Parashara Vedic calculations.
        </p>
        <div className="feature-list">
          <span>
            <CircleCheck size={100} />
            Instant Birth Chart Calculation
          </span>
          <span>
            <CircleCheck size={100} />
            Dosha &amp; Remedial Solutions
          </span>
          <span>
            <CircleCheck size={100} />
            Career &amp; Wealth Timeline
          </span>
          <span>
            <CircleCheck size={100} />
            100% Free Detailed PDF Download
          </span>
        </div>
      </div>
      <form
        className="kundli-form"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <h3 className="font-bold">
          {submitted ? "Your Kundli request is ready" : "Enter Birth Details"}
        </h3>
        <p>
          {submitted
            ? "Thanks! Your birth details have been saved for this session."
            : "Accurate time and coordinates ensure precise planetary degree placement"}
        </p>
        <label>
          Full Name
          <input required placeholder="e.g. Aryan Sharma" />
        </label>
        <div className="form-row">
          <label>
            Date of Birth
            <input required type="date" name="dateOfBirth" />
          </label>
          <label>
            Time of Birth
            <span className="time-input-wrap">
              <input
                type="time"
                name="timeOfBirth"
                required
                step="60"
                className="w-full rounded-full border border-gray-100 bg-white px-4 py-3 text-sm text-gray-800 outline-none"
              />
            </span>
          </label>
        </div>
        <label>
          Birth City / Place
          <input required placeholder="e.g. New Delhi, India" />
        </label>
        <button className="button button--gold" type="submit">
          {submitted ? "Request Submitted" : "Create Your Kundli"}
          <ArrowRight size={16} />
        </button>
      </form>
    </section>
  );
}
