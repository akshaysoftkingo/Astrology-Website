"use client";

export default function ProgressStep({ number, title, state }) {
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
