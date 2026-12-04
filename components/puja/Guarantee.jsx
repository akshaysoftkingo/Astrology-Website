"use client";

export default function Guarantee({ icon: Icon, title, text }) {
  return (
    <div className="mb-4 flex items-start gap-3 last:mb-0">
      <Icon size={20} className="mt-0.5 shrink-0 text-[#90650a]" />
      <div>
        <h4 className="m-0 text-sm font-semibold">{title}</h4>
        <p className="mb-0 mt-1 text-xs leading-relaxed text-[#504534]">
          {text}
        </p>
      </div>
    </div>
  );
}
