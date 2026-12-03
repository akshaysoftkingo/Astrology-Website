"use client";

export default function ReviewRows({ items }) {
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
