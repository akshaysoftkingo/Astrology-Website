import {
  ZodiacAquarius,
  ZodiacAries,
  ZodiacCancer,
  ZodiacCapricorn,
  ZodiacGemini,
  ZodiacLeo,
  ZodiacLibra,
  ZodiacPisces,
  ZodiacSagittarius,
  ZodiacScorpio,
  Star,
  ZodiacTaurus,
  ZodiacVirgo,
} from "lucide-react";

export const zodiacIcons = {
  Aries: ZodiacAries,
  Taurus: ZodiacTaurus,
  Gemini: ZodiacGemini,
  Cancer: ZodiacCancer,
  Leo: ZodiacLeo,
  Virgo: ZodiacVirgo,
  Libra: ZodiacLibra,
  Scorpio: ZodiacScorpio,
  Sagittarius: ZodiacSagittarius,
  Capricorn: ZodiacCapricorn,
  Aquarius: ZodiacAquarius,
  Pisces: ZodiacPisces,
};

export default function ZodiacCard({ sign }) {
  const isFire = sign.element.toLowerCase() === "fire";
  const ZodiacIcon = zodiacIcons[sign.name];

  return (
    <article className="flex h-full min-h-[135px] flex-col justify-between rounded-2xl bg-white p-3.5 transition-shadow hover:shadow-sm sm:min-h-[143px] sm:p-4">
      <div>
        <div className="flex items-center justify-between font-bold">
          <span className="leading-none text-[#90650a]">
            <ZodiacIcon size={22} strokeWidth={1.8} />
          </span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
              isFire
                ? "bg-[#fff0e9] text-[#a35537]"
                : "bg-[#f0f2fa] text-[#7d8090]"
            }`}
          >
            {sign.element}
          </span>
        </div>
        <h3 className="mt-3 mb-0 text-base font-bold text-[#1B1B1E] sm:text-lg">
          {sign.name}
        </h3>
        <small className="text-[11px] font-semibold text-[#71685c]">
          {sign.dates}
        </small>
      </div>

      <strong
        className={`mt-3 flex items-center gap-1 text-[11px] tracking-[0.1px] ${
          sign.lucky ? "text-[#0ba77a]" : "text-[#90650a]"
        }`}
      >
        <Star
          size={12}
          fill="currentColor"
          strokeWidth={1.5}
          aria-hidden="true"
          className="shrink-0"
        />
        <span className="truncate">{sign.message}</span>
      </strong>
    </article>
  );
}
