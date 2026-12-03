"use client";

export default function Section({ letter, title, description, children }) {
  return (
    <section className="rounded-[32px] bg-white p-6 shadow-[0_2px_4px_rgba(33,30,35,0.04)] sm:p-9">
      <div className="mb-6 flex items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#ffe0aa] text-lg font-semibold text-[#90650a]">
          {letter}
        </span>
        <div>
          <h2 className="m-0 text-2xl font-bold tracking-tight">{title}</h2>
          <p className="mb-0 mt-1 text-sm text-[#665b49]">{description}</p>
        </div>
      </div>
      {children}
    </section>
  );
}
