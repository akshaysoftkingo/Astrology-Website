"use client";

export const inputClass =
  "w-full rounded-full border-0 bg-[#f6f2f7] px-4 py-3 text-base font-normal text-[var(--ink)] outline-none transition placeholder:text-[#9aa0aa]";

export default function Field({ label, name, type = "text", ...props }) {
  return (
    <label className="grid min-w-0 gap-1.5 text-sm font-medium">
      {label} *
      <input name={name} type={type} className={inputClass} {...props} />
    </label>
  );
}
