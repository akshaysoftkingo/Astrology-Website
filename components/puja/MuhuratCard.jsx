"use client";

export default function MuhuratCard({
  selected,
  onClick,
  title,
  time,
  recommended = false,
}) {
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
