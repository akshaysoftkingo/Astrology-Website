export function getBookingId(form) {
  return `PUJA-${String(form?.mobile || "84920")
    .replace(/\D/g, "")
    .slice(-5)
    .padStart(5, "0")}`;
}

export function Meta({ label, value, accent }) {
  return (
    <div className="border-l-2 border-[#e3dde4] pl-4 first:border-0 first:pl-0">
      <p className="mb-1 mt-0 text-xs font-bold uppercase tracking-wide text-[#5d5244]">
        {label}
      </p>
      <p
        className={`m-0 break-words text-base font-bold ${accent ? "text-[#896100]" : "text-[#1b1b1e]"}`}
      >
        {value}
      </p>
    </div>
  );
}

export function Fact({ label, value, note }) {
  return (
    <div className="rounded-[18px] bg-[#f7f3f7] p-4">
      <p className="mb-1 mt-0 text-xs font-semibold text-[#5d5244]">{label}</p>
      <p className="m-0 font-bold leading-snug">{value}</p>
      <p className="mb-0 mt-1 text-xs text-[#896100]">{note}</p>
    </div>
  );
}

export function Timeline({ step, title, icon: Icon, text, status, active }) {
  return (
    <article className="rounded-[22px] bg-[#f7f3f7] p-5 sm:p-6">
      <div className="mb-4 flex items-center justify-between">
        <span
          className={`rounded-full px-3 py-1 text-xs font-bold ${active ? "bg-[#f2ad1c] text-[#624600]" : "bg-[#e9e5e9] text-[#554a3b]"}`}
        >
          Step {step}
        </span>
        <Icon
          size={21}
          className={active ? "text-[#896100]" : "text-[#817765]"}
        />
      </div>
      <h3 className="mb-2 mt-0 text-xl font-bold">{title}</h3>
      <p className="min-h-24 leading-relaxed text-[#5d5244]">{text}</p>
      <p
        className={`mb-0 text-sm font-semibold ${active ? "text-[#896100]" : "text-[#665b49]"}`}
      >
        ● {status}
      </p>
    </article>
  );
}
