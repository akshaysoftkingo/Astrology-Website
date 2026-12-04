import { Star } from "lucide-react";

export default function TestimonialCard({ item }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[17px] border border-[#f0ebf0] bg-white p-5 sm:p-[22px]">
      <div>
        <div
          className="flex items-center gap-0.5 text-[#f3ae1c]"
          role="img"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }, (_, index) => (
            <Star key={index} size={16} fill="currentColor" aria-hidden="true" />
          ))}
        </div>
        <blockquote className="mt-2.5 mb-5 text-sm leading-relaxed text-[#1b1b1e] sm:text-[15px]">
          “{item.quote}”
        </blockquote>
      </div>

      <div className="flex items-center gap-3 rounded-full bg-[#f7f3f7] px-3 py-2.5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#eee8e8] text-xs font-bold text-[#946b0d]">
          {item.initials}
        </span>
        <div className="min-w-0">
          <strong className="block truncate text-xs font-bold leading-snug text-[#211e23]">
            {item.name}
          </strong>
          <small className="block truncate text-[11px] font-semibold leading-snug text-[#504534]">
            {item.details}
          </small>
        </div>
      </div>
    </article>
  );
}
