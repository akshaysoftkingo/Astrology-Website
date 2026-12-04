"use client";

import { Pencil } from "lucide-react";

export default function ReviewPanel({
  icon: Icon,
  title,
  action,
  onEdit,
  children,
}) {
  return (
    <section className="rounded-[28px] bg-white p-5 shadow-[0_2px_5px_rgba(33,30,35,0.05)] sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-3 border-b border-[#eee9ed] pb-3">
        <h2 className="m-0 flex items-center gap-2.5 text-xl font-bold sm:text-2xl">
          <Icon size={22} className="shrink-0 text-[#90650a]" />
          {title}
        </h2>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f0ecef] px-3 py-1.5 text-xs font-medium"
        >
          <Pencil size={15} />
          {action}
        </button>
      </div>
      {children}
    </section>
  );
}
