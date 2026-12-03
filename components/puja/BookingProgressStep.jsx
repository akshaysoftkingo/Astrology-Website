export default function BookingProgressStep({ number, title, state }) {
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
