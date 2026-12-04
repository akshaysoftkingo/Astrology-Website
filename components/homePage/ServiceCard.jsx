import Link from "next/link";
import { Clock3, Flame, Gem, Hash, Headset, Heart, Sun } from "lucide-react";

const serviceIcons = {
  headset: Headset,
  sun: Sun,
  hash: Hash,
  heart: Heart,
  flame: Flame,
  gem: Gem,
};

const toneClasses = {
  gold: "bg-[#fff0d2] text-[#9a6c08] rounded-[14px]",
  blue: "bg-[#edf1ff] text-[#68718b] rounded-full",
  coral: "bg-[#ffe1d5] text-[#a8562f] rounded-[14px]",
};

export default function ServiceCard({ service }) {
  const ServiceIcon = serviceIcons[service.icon] ?? Clock3;
  const tileClass = toneClasses[service.tone || "gold"] ?? toneClasses.gold;

  return (
    <article className="relative flex h-full flex-col rounded-[17px] border border-[#f0ebf0] bg-white p-5 sm:min-h-[238px] sm:p-6">
      {service.popular && (
        <span className="absolute top-3.5 right-3.5 rounded-full bg-[#f3ae1c] px-3 py-1 text-[11px] font-extrabold text-[#684700]">
          Most Popular
        </span>
      )}
      <div
        className={`grid h-12 w-12 shrink-0 place-items-center ${tileClass}`}
      >
        <ServiceIcon size={24} strokeWidth={1.8} aria-hidden="true" />
      </div>
      <h3 className="mt-4 mb-2 text-lg font-bold leading-snug text-[#211e23] sm:mt-5 sm:text-[21px]">
        {service.title}
      </h3>
      <p className="m-0 flex-1 text-sm leading-relaxed text-[#504534] sm:text-[15px]">
        {service.description}
      </p>
      <Link
        className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-full bg-[#f6f2f6] px-4 py-3 text-xs font-bold text-[#211e23] no-underline transition-colors hover:bg-[#efe9f0] sm:mt-6"
        href={service.href || "#"}
      >
        <span className="text-xs font-semibold">{service.meta}</span>
        <strong className="whitespace-nowrap text-xs font-bold text-[#90650a]">
          {service.cta} →
        </strong>
      </Link>
    </article>
  );
}
