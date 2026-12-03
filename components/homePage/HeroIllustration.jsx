import Image from "next/image";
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
    <div className="hero-art" aria-label="Illustration of a Vedic birth chart">
      <div className="chart-stage">
        <Image
          src="/images/birth-chart.svg"
          alt="Vedic astrology birth chart"
          width={468}
          height={468}
          className="birth-chart-image"
          priority
        />
        <span className="orbit-label orbit-label--top">
          <ZodiacAries size={12} /> Aries
          <i />
        </span>
        <span className="orbit-label orbit-label--right">
          <ZodiacLeo size={14} />
          Leo
          <i />
        </span>
        <span className="orbit-label orbit-label--bottom">
          <ZodiacSagittarius size={12} />
          Sagittarius
          <i />
        </span>
      </div>
      <div className="floating-astrologer">
        <div className="floating-profile">
          <div className="avatar avatar--three">
            <Image
              src="/images/acharya.svg"
              width={500}
              height={500}
              alt="acharya"
            />
          </div>
          <div>
            <div className="flex items-center gap-1">
              <span className="text-[#1B1B1E] font-semibold">Acharya Dev </span>
              <span className="verified">
                <BadgeCheck size={16} />
              </span>
            </div>
            <p className="font-semibold">Vedic • 15+ Yrs Exp</p>
            <div className="flex item-center">
              <small>🟢 Online Now &nbsp;</small>
              <p className="font-semibold"> ₹32/min</p>
            </div>
          </div>
        </div>
        <div className="floating-call">
          <div className="flex item-center gap-1">
            <PhoneCall size={13} className="phone-call" />
            <p className="font-semibold"> ₹32/min</p>
          </div>
          <strong className="flex item-center gap-1">
            <p>Connect</p>
            <ArrowRight size={20} />
          </strong>
        </div>
      </div>
    </div>
  );
}
