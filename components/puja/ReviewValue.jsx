"use client";

export default function ReviewValue({ label, value, strong = false }) {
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
