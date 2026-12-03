"use client";

import { CalendarDays, Clock3, MapPin, UserRound } from "lucide-react";

export default function PartnerCard({ partner, index, onChange }) {
  const isBride = index === 0;
  const update = (field) => (event) =>
    onChange(index, { ...partner, [field]: event.target.value });

  return (
    <section
      className="min-w-0 rounded-[25px] border border-[#f0e9e9] bg-[linear-gradient(135deg,#fcf8fb,#fbf7f4)] p-5 max-[900px]:p-[17px] max-[650px]:rounded-[20px] max-[650px]:px-[15px] max-[650px]:py-[17px]"
      aria-labelledby={`partner-heading-${index}`}
    >
      <div className="mb-[19px] flex items-center gap-[10px]">
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
            isBride
              ? "border-[#f5d6e5] bg-[#fff1f7] text-[#bf5485]"
              : "border-[#d7e2fb] bg-[#eff4ff] text-[#5681db]"
          }`}
          aria-hidden="true"
        >
          <UserRound size={16} />
        </span>
        <div className="min-w-0">
          <h3
            id={`partner-heading-${index}`}
            className="m-0 text-[16px] font-bold leading-[1.35] text-[#29262b]"
          >
            {partner.role}
          </h3>
          <p className="mt-0.5 mb-0 text-[12px] leading-[1.4] text-[#82786e]">
            {partner.description}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full border border-[#eee9e4] bg-white px-2 py-1 text-[12px] font-semibold text-[#5c5550]">
          Person {index + 1}
        </span>
      </div>

      <div className="min-w-0">
        <label
          htmlFor={`partner-name-${index}`}
          className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
        >
          Full Name
        </label>
        <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
          <UserRound size={15} aria-hidden="true" className="shrink-0" />
          <input
            id={`partner-name-${index}`}
            name={`partner-${index}-name`}
            autoComplete="name"
            value={partner.name}
            onChange={update("name")}
            placeholder="Enter full name"
            className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none placeholder:text-[#a69b90]"
            required
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 max-[390px]:grid-cols-1">
        <div className="min-w-0">
          <label
            htmlFor={`partner-date-${index}`}
            className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
          >
            Date of Birth
          </label>
          <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
            <CalendarDays size={15} aria-hidden="true" className="shrink-0" />
            <input
              id={`partner-date-${index}`}
              name={`partner-${index}-date`}
              type="date"
              value={partner.date}
              onChange={update("date")}
              className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none"
              required
            />
          </div>
        </div>
        <div className="min-w-0">
          <label
            htmlFor={`partner-time-${index}`}
            className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
          >
            Time of Birth
          </label>
          <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
            <Clock3 size={15} aria-hidden="true" className="shrink-0" />
            <input
              id={`partner-time-${index}`}
              name={`partner-${index}-time`}
              type="time"
              value={partner.time}
              onChange={update("time")}
              className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none"
              required
            />
          </div>
        </div>
      </div>

      <div className="mt-3 min-w-0">
        <label
          htmlFor={`partner-place-${index}`}
          className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
        >
          Place of Birth
        </label>
        <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
          <MapPin size={15} aria-hidden="true" className="shrink-0" />
          <input
            id={`partner-place-${index}`}
            name={`partner-${index}-place`}
            autoComplete="address-level2"
            value={partner.place}
            onChange={update("place")}
            placeholder="City, State, Country"
            className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none placeholder:text-[#a69b90]"
            required
          />
          <MapPin
            className="shrink-0 text-[#18a77e]"
            size={15}
            aria-hidden="true"
          />
        </div>
        <p className="mt-1.5 mb-0 flex items-start gap-1.5 text-[12px] leading-[1.4] text-[#7a7064]">
          <span
            className="mt-1 h-[5px] w-[5px] shrink-0 rounded-full bg-[#13aa78]"
            aria-hidden="true"
          />
          Location coordinates are needed for precise chart calculations.
        </p>
      </div>
    </section>
  );
}
