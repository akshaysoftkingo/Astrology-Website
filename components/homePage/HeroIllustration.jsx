import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  PhoneCall,
  ZodiacAries,
  ZodiacLeo,
  ZodiacSagittarius,
} from "lucide-react";

export default function HeroIllustration() {
  return (
    <div
      className="relative mx-auto flex w-full max-w-[480px] flex-col items-center px-5 py-2 sm:py-4 md:px-0 lg:py-0"
      aria-label="Illustration of a Vedic birth chart"
    >
      {/* Chart */}
      <div className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[360px] md:max-w-[390px] lg:max-w-[370px] xl:max-w-[440px]">
        <Image
          src="/images/birth-chart.svg"
          alt="Vedic astrology birth chart"
          width={468}
          height={468}
          className="block h-full w-full object-contain"
          priority
        />

        {/* Aries */}
        <span className="absolute -top-2 left-1/2 z-[2] flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#967013] shadow-[0_3px_10px_#43331c1a] sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs">
          <ZodiacAries size={12} /> Aries
          <i className="h-1.5 w-1.5 rounded-full bg-[#f3ae1c]" />
        </span>

        {/* Leo */}
        <span className="absolute -right-4 top-[30%] z-[2] flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#967013] shadow-[0_3px_10px_#43331c1a] sm:-right-3 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs md:-right-2">
          <ZodiacLeo size={14} />
          Leo
          <i className="h-1.5 w-1.5 rounded-full bg-[#f3ae1c]" />
        </span>

        {/* Sagittarius */}
        <span className="absolute -left-4 top-[56%] z-[2] flex items-center gap-1 whitespace-nowrap rounded-full bg-white px-2 py-0.5 text-[10px] font-bold text-[#967013] shadow-[0_3px_10px_#43331c1a] sm:-left-3 sm:gap-1.5 sm:px-3 sm:py-1 sm:text-xs">
          <ZodiacSagittarius size={12} />
          Sagittarius
          <i className="h-1.5 w-1.5 rounded-full bg-[#f3ae1c]" />
        </span>
      </div>

      <div className="relative z-[3] -mt-10 w-full max-w-[290px] self-end rounded-[17px] border border-[#eee5da] bg-white p-3.5 shadow-[0_15px_35px_#2e211d20] sm:-mt-12 sm:p-4 md:-mt-20 lg:-mr-2 xl:-mr-6">
        <div className="flex items-center gap-3">
          <div className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full border-[3px] border-white bg-gradient-to-br from-[#89613f] to-[#e0b276] font-bold text-white sm:h-14 sm:w-14">
            <Image
              src="/images/acharya.svg"
              width={500}
              height={500}
              alt="Acharya Dev"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-[#1B1B1E]">
                Acharya Dev
              </span>
              <span className="text-[#a87913]">
                <BadgeCheck size={16} />
              </span>
            </div>
            <p className="m-0 text-[11px] font-semibold text-[#71685c]">
              Vedic • 15+ Yrs Exp
            </p>
            <div className="flex items-center gap-1.5">
              <small className="text-[11px] font-bold text-[#0ba77a]">
                🟢 Online Now
              </small>
              <p className="m-0 text-[11px] font-semibold text-[#71685c]">
                ₹32/min
              </p>
            </div>
          </div>
        </div>

        <Link
          href="/astrologers"
          className="mt-3 flex items-center justify-between rounded-full bg-[#f7f3f7] px-3 py-2 text-xs text-[#211e23] no-underline transition-colors hover:bg-[#fff0d2]"
        >
          <div className="flex items-center gap-1.5">
            <PhoneCall size={13} className="text-[#71685c]" />
            <span className="font-semibold">₹32/min</span>
          </div>
          <strong className="flex items-center gap-1 text-[#90650a]">
            <span>Connect</span>
            <ArrowRight size={16} />
          </strong>
        </Link>
      </div>
    </div>
  );
}
