"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

import {
  BookOpenText,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  Compass,
  Hash,
  Heart,
  HeartPulse,
  Palette,
  PhoneCall,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { signs } from "@/data/homepage";
import { horoscopeLuckyDetails, rulingPlanets } from "@/data/horoscope";

import { zodiacIcons } from "@/components/ZodiacCard";

import { formatDate, localDateInputValue, moveDate } from "@/utils/date";

import "./horoscope.css";

function buildForecast(sign, index, period, date) {
  const timeframe = period.toLowerCase();
  const elementCopy = {
    Fire: "Your natural initiative is strong, and a measured first step can turn today's momentum into lasting progress.",
    Earth:
      "Practical planning brings the clearest results. Focus on steady progress and give important decisions room to settle.",
    Air: "Fresh conversations and flexible thinking open useful doors. Listen closely before committing to a new direction.",
    Water:
      "Trust your intuition while keeping your plans grounded. A little quiet reflection helps you find the right balance.",
  };
  return {
    dateLabel: formatDate(date, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    overview:
      sign.name === "Aries"
        ? "Today brings an intense wave of transformative energy for Aries natives. As Mars forms a powerful trine with Jupiter, your natural leadership and dynamic drive are amplified. You may encounter crucial decision points in professional spheres that require bold yet calculated moves. Trust your intuitive impulses, but remain grounded against impulsive overreactions in personal conversations. Evening hours favor peaceful retrospection and meditative alignment."
        : `${timeframe === "daily" ? "Today" : `This ${timeframe}`} brings ${elementCopy[sign.element].toLowerCase()} ${sign.name} natives. ${sign.message} Keep your priorities clear and make space for thoughtful conversations, small, consistent choices can shape a more satisfying outcome.`,
    categories: [
      {
        title: "Love & Relationships",
        status: index % 3 === 0 ? "Favourable" : "Warm connections",
        rating: index % 4 === 2 ? "4.0/5" : "4.5/5",
        icon: Heart,
        color: "rose",
        text: "Romance takes an uplifting turn today. If committed, shared ambitions bring you closer to your partner. Single Aries couldexperience an unexpected spark through professional networking or spiritual circles.",
      },
      {
        title: "Career & Business",
        status: index % 3 === 1 ? "High momentum" : "Steady progress",
        rating: index % 5 === 0 ? "4.5/5" : "4.0/5",
        icon: TrendingUp,
        color: "blue",
        text: "Your workplace performance captures senior attention. High momentum allows you to clear pending projects smoothly. Entrepreneurs will find favorable terrain in closing partnership deals during afternoon hours.",
      },
      {
        title: "Money & Finance",
        status: index % 2 === 0 ? "Moderate" : "Promising",
        rating: index % 3 === 0 ? "3.5/5" : "4.0/5",
        icon: Wallet,
        color: "green",
        text: "Financial streams remain steady, but avoid speculative ventures or sudden high-ticket acquisitions today. Focus on long-term portfolio balancing and clearing outstanding utility liabilities.",
      },
      {
        title: "Health & Wellness",
        status: index % 2 === 0 ? "Balanced" : "Restore your energy",
        rating: index % 4 === 0 ? "4.0/5" : "4.5/5",
        icon: HeartPulse,
        color: "purple",
        text: "Vitality is strong, though minor muscular tension in the upper neck may occur due to hectic pacing. Incorporate light stretching and hydration to maintain equilibrium throughout the day.",
      },
    ],
    lucky: horoscopeLuckyDetails[sign.name],
  };
}

export default function HoroscopePage() {
  const [period, setPeriod] = useState("Daily");
  const [selectedDate, setSelectedDate] = useState(null);
  const [today, setToday] = useState(null);
  const [selectedSign, setSelectedSign] = useState("Aries");
  const [copied, setCopied] = useState(false);
  const dateInputRef = useRef(null);
  const selectedIndex = signs.findIndex((sign) => sign.name === selectedSign);
  const sign = signs[selectedIndex] || signs[0];
  const ZodiacIcon = zodiacIcons[sign.name];
  const forecast = useMemo(
    () =>
      buildForecast(
        sign,
        Math.max(0, selectedIndex),
        period,
        new Date(selectedDate),
      ),
    [sign, selectedIndex, period, selectedDate],
  );

  useEffect(() => {
    const currentDate = new Date();
    setToday(currentDate);
    setSelectedDate(currentDate);
  }, []);

  const selectRelativeDate = (offset) => {
    setSelectedDate((current) => moveDate(current, offset, period));
  };

  const chooseDate = (event) => {
    const [year, month, day] = event.target.value.split("-").map(Number);
    if (year && month && day) setSelectedDate(new Date(year, month - 1, day));
  };

  const shareForecast = async () => {
    const shareText = `${sign.name} ${period.toLowerCase()} horoscope for ${forecast.dateLabel}: ${forecast.overview}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${sign.name} Horoscope`,
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // The share sheet can be dismissed without sharing.
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (!today || !selectedDate) {
    return (
      <main className="horoscope-page min-h-screen px-10 pt-[58px] pb-[72px] bg-[#fbf8fc] text-[#1d1c20] border-b border-[#d5c4ad4d]">
        <div
          className="horoscope-container horoscope-loading w-full max-w-[1440px] mx-auto min-h-[78vh]"
          aria-label="Loading horoscope"
        />
      </main>
    );
  }

  return (
    <main className="horoscope-page min-h-screen px-10 pt-[58px] pb-[72px] bg-[#fbf8fc] text-[#1d1c20] border-b border-[#d5c4ad4d]">
      <div className="horoscope-container w-full max-w-[1440px] mx-auto">
        <nav className="horoscope-breadcrumb flex items-center gap-2 mb-[25px] text-[#665b4b] text-sm" aria-label="Breadcrumb">
          <Link href="/" className="text-[#504534] no-underline">Home</Link>
          <ChevronRight size={17} className="text-[#8b795d]" />
          <strong className="text-[#1b1b1e] font-[650]">Horoscope</strong>
        </nav>

        <section className="horoscope-hero flex items-end justify-between gap-10 mb-[38px]">
          <div className="horoscope-hero-copy max-w-[780px]">
            <span className="horoscope-eyebrow inline-flex items-center gap-2 px-[14px] py-[7px] rounded-full bg-[#f2eef3] text-[#7d5800] text-xs font-[750] tracking-[0.7px] uppercase">
              <Sparkles size={17} /> Celestial Guidance
            </span>
            <h1 className="mt-[17px] mb-[10px] text-[clamp(40px,4vw,58px)] leading-[1.08] tracking-[-2px] font-bold">
              Daily Horoscope
            </h1>
            <p className="max-w-[760px] m-0 text-[#504534] text-lg leading-[1.65]">
              Discover what the movements of celestial bodies have aligned for
              your sign today. Receive expert astrological forecasts for love,
              career, finance, and wellness.
            </p>
          </div>
          <div
            className="horoscope-period-tabs flex flex-[0_0_auto] items-center p-1.5 rounded-full bg-[#eae7eb99]"
            role="tablist"
            aria-label="Horoscope period"
          >
            {["Daily", "Weekly", "Monthly"].map((item) => (
              <button
                key={item}
                className={`min-w-[93px] px-[17px] py-3 border-0 rounded-full text-sm font-[650] cursor-pointer ${period === item ? "is-selected bg-[#efae24] text-[#624400] shadow-[0_2px_4px_#9c68001c]" : "bg-transparent text-[#5a5145]"}`}
                onClick={() => setPeriod(item)}
                role="tab"
                aria-selected={period === item}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section
          className="horoscope-datebar flex items-center gap-2 min-h-[72px] mb-[45px] px-3 py-2 rounded-full bg-[#f6f2f7]"
          aria-label="Choose forecast date"
        >
          {period === "Daily" ? (
            <>
              <button onClick={() => selectRelativeDate(-1)} className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 border-0 rounded-full bg-transparent text-[#504534] text-sm font-semibold cursor-pointer hover:bg-[#ffffffaa]">
                Yesterday
              </button>
              <button
                className="horoscope-date-current inline-flex items-center justify-center gap-2 min-h-[52px] px-6 border-0 rounded-full bg-white text-[#1b1b1e] text-sm font-bold cursor-pointer"
                onClick={() => setSelectedDate(new Date())}
              >
                <i className="w-[9px] h-[9px] rounded-full bg-[#f3ae1c]" /> Today, {formatDate(today)}
              </button>
              <button onClick={() => selectRelativeDate(1)} className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 border-0 rounded-full bg-transparent text-[#504534] text-sm font-semibold cursor-pointer hover:bg-[#ffffffaa]">
                Tomorrow
              </button>
            </>
          ) : (
            <>
              <button onClick={() => selectRelativeDate(-1)} className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 border-0 rounded-full bg-transparent text-[#504534] text-sm font-semibold cursor-pointer hover:bg-[#ffffffaa]">
                <ChevronLeft size={17} /> Previous{" "}
                {period === "Weekly" ? "Week" : "Month"}
              </button>
              <button
                className="horoscope-date-current inline-flex items-center justify-center gap-2 min-h-[52px] px-6 border-0 rounded-full bg-white text-[#1b1b1e] text-sm font-bold cursor-pointer"
                onClick={() => setSelectedDate(new Date())}
              >
                <i className="w-[9px] h-[9px] rounded-full bg-[#f3ae1c]" /> Current {period === "Weekly" ? "Week" : "Month"}
              </button>
              <button onClick={() => selectRelativeDate(1)} className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 border-0 rounded-full bg-transparent text-[#504534] text-sm font-semibold cursor-pointer hover:bg-[#ffffffaa]">
                Next {period === "Weekly" ? "Week" : "Month"}{" "}
                <ChevronRight size={17} />
              </button>
            </>
          )}
          <label className="horoscope-pick-date relative inline-flex items-center justify-center gap-2 min-h-[52px] px-6 ml-auto border-0 rounded-full bg-white text-[#252327] text-sm font-semibold cursor-pointer hover:bg-[#ffffffaa]">
            <CalendarDays size={18} className="text-[#8b6200]" /> Pick Date
            <input
              ref={dateInputRef}
              type="date"
              value={localDateInputValue(selectedDate)}
              onChange={chooseDate}
              aria-label="Pick horoscope date"
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </label>
        </section>

        <section
          className="horoscope-sign-section mb-[48px]"
          aria-labelledby="horoscope-sign-heading"
        >
          <div className="horoscope-section-heading flex items-center justify-between gap-4 mb-[22px] font-semibold">
            <h2 id="horoscope-sign-heading" className="m-0 text-[28px] tracking-[-0.6px]">Select Your Zodiac Sign</h2>
            <span className="text-[#504534] text-sm">Showing all 12 celestial houses</span>
          </div>
          <div className="horoscope-sign-grid grid grid-cols-6 gap-4">
            {signs.map((item) => {
              const Icon = zodiacIcons[item.name];
              const selected = selectedSign === item.name;
              return (
                <button
                  key={item.name}
                  className={`horoscope-sign-card flex min-w-0 min-h-[188px] flex-col items-center justify-center gap-[10px] px-[10px] py-[18px] border rounded-[32px] bg-[#f6f2f7] text-[#272429] cursor-pointer transition-all duration-[180ms] hover:-translate-y-0.5 hover:bg-white ${selected ? "is-selected border-2 border-[#f3ae1c] bg-white shadow-[0_4px_9px_#38220012]" : "border-[#f6f2f799]"}`}
                  onClick={() => setSelectedSign(item.name)}
                  aria-pressed={selected}
                >
                  <span className={`horoscope-sign-icon grid w-[58px] h-[58px] place-items-center rounded-full ${selected ? "bg-[#fff1d0] text-[#946900]" : "bg-[#f0ebf1] text-[#66573c]"}`}>
                    <Icon size={28} strokeWidth={1.8} />
                  </span>
                  <strong className="text-xl leading-[1.1]">{item.name}</strong>
                  <small className="flex items-center gap-[7px] text-[#504534] text-[11px] font-semibold tracking-[0.5px] uppercase whitespace-nowrap">
                    {item.element} <i className="w-[5px] h-[5px] rounded-full bg-[#b9b0aa]" /> {rulingPlanets[item.name]}
                  </small>
                </button>
              );
            })}
          </div>
        </section>

        <article className="horoscope-reading-card mb-[38px] px-[44px] pt-[38px] pb-[42px] border border-[#f0eaf1] rounded-2xl bg-[linear-gradient(105deg,#fff_68%,#fff9ed_100%)] shadow-[0_3px_9px_#0000000d]">
          <header className="horoscope-reading-header flex items-center gap-5 pb-[30px] border-b border-[#eee7df]">
            <span className="horoscope-reading-symbol grid flex-[0_0_82px] w-[82px] h-[82px] place-items-center rounded-[22px] bg-[#f3ae1c] text-[#765300] shadow-[0_3px_8px_#53340020]">
              <ZodiacIcon size={42} />
            </span>
            <div className="horoscope-reading-title min-w-0">
              <div className="flex items-center flex-wrap gap-3">
                <h2 className="m-0 text-[clamp(24px,2.8vw,36px)] leading-[1.2] tracking-[-1px] font-bold">
                  {sign.name} {period} Horoscope
                </h2>
                <span className="horoscope-reading-date px-[13px] py-[7px] rounded-full bg-[#fff1cf] text-[#856000] text-sm font-bold whitespace-nowrap">
                  {forecast.dateLabel}
                </span>
              </div>
              <p className="flex items-center flex-wrap gap-2 mt-[7px] text-[#504534] text-base">
                Ruling Planet: <strong className="text-[#242126]">{rulingPlanets[sign.name]}</strong>
                <i className="w-px h-[17px] mx-1 bg-[#d5c8b9]" /> Element: <strong className="text-[#242126]">{sign.element}</strong>
              </p>
            </div>
            <button className="horoscope-share-button inline-flex flex-[0_0_auto] items-center justify-center gap-[9px] min-h-[48px] ml-auto px-[22px] border-0 rounded-full bg-[#f6f2f7] text-[#28252a] text-sm font-[650] cursor-pointer" onClick={shareForecast}>
              {copied ? <Check size={18} className="text-[#8b6200]" /> : <Share2 size={18} className="text-[#8b6200]" />}
              {copied ? "Copied" : "Share Horoscope"}
            </button>
          </header>
          <div className="horoscope-lucky-grid grid grid-cols-4 gap-4 mt-[27px] mb-[30px]">
            <div className="grid min-h-[105px] grid-cols-[50px_minmax(0,1fr)] grid-rows-[auto_auto] content-center items-center gap-x-3 px-[18px] py-[15px] rounded-full bg-[#f6f2f7b2]">
              <span className="grid w-[48px] h-[48px] row-span-2 place-items-center rounded-full bg-[#efae2433] text-[#8b6200]">
                <Hash size={21} color="#7D5800" />
              </span>
              <small className="text-[#6c604d] text-[11px] font-bold tracking-[0.6px] uppercase">Lucky Number</small>
              <strong className="text-base leading-[1.25]">{forecast.lucky.number}</strong>
            </div>
            <div className="grid min-h-[105px] grid-cols-[50px_minmax(0,1fr)] grid-rows-[auto_auto] content-center items-center gap-x-3 px-[18px] py-[15px] rounded-full bg-[#f6f2f7b2]">
              <span className="lucky-color-dot grid w-[48px] h-[48px] row-span-2 place-items-center rounded-full bg-[#efae2433] text-[#8b6200]" style={{ "--lucky-color": forecast.lucky.color }}>
                <Palette size={21} color="#7D5800" />
              </span>
              <small className="text-[#6c604d] text-[11px] font-bold tracking-[0.6px] uppercase">Lucky Colour</small>
              <strong className="text-base leading-[1.25]">{forecast.lucky.color}</strong>
            </div>
            <div className="grid min-h-[105px] grid-cols-[50px_minmax(0,1fr)] grid-rows-[auto_auto] content-center items-center gap-x-3 px-[18px] py-[15px] rounded-full bg-[#f6f2f7b2]">
              <span className="grid w-[48px] h-[48px] row-span-2 place-items-center rounded-full bg-[#efae2433] text-[#8b6200]">
                <Clock size={21} />
              </span>
              <small className="text-[#6c604d] text-[11px] font-bold tracking-[0.6px] uppercase">Auspicious Time</small>
              <strong className="text-base leading-[1.25]">{forecast.lucky.time}</strong>
            </div>
            <div className="grid min-h-[105px] grid-cols-[50px_minmax(0,1fr)] grid-rows-[auto_auto] content-center items-center gap-x-3 px-[18px] py-[15px] rounded-full bg-[#f6f2f7b2]">
              <span className="grid w-[48px] h-[48px] row-span-2 place-items-center rounded-full bg-[#efae2433] text-[#8b6200]">
                <Compass size={21} />
              </span>
              <small className="text-[#6c604d] text-[11px] font-bold tracking-[0.6px] uppercase">Favourable Direction</small>
              <strong className="text-base leading-[1.25]">{forecast.lucky.direction}</strong>
            </div>
          </div>
          <section className="horoscope-overview mb-7">
            <h3 className="m-0 mb-[13px] text-[22px] font-semibold">General Transit Overview</h3>
            <p className="m-0 text-[#504534] text-[17px] leading-[1.75]">{forecast.overview}</p>
          </section>
          <div className="horoscope-category-grid grid grid-cols-2 gap-4">
            {forecast.categories.map((category) => {
              const Icon = category.icon;
              return (
                <section
                  className="horoscope-category-card min-h-[200px] p-[22px] border border-[#d5c4ad33] rounded-2xl bg-[#f6f2f799]"
                  key={category.title}
                >
                  <div className="horoscope-category-heading flex items-center gap-[13px]">
                    <span
                      className={`horoscope-category-icon grid flex-[0_0_52px] w-[52px] h-[52px] place-items-center rounded-full ${category.color === "rose" ? "bg-[#fde8ee] text-[#e3265f]" : category.color === "blue" ? "bg-[#e7efff] text-[#2872eb]" : category.color === "green" ? "bg-[#e4f4ee] text-[#00966d]" : "bg-[#f2e7fb] text-[#9637d4]"}`}
                    >
                      <Icon size={25} />
                    </span>
                    <div>
                      <h3 className="text-xl font-bold">{category.title}</h3>
                      <strong className="text-[#7d5800] text-xs">{category.status}</strong>
                    </div>
                    <span className="horoscope-score inline-flex items-center gap-[5px] ml-auto px-[10px] py-[7px] rounded-full bg-white text-sm font-bold whitespace-nowrap">
                      <Star size={15} className="text-[#e99e00]" /> {category.rating}
                    </span>
                  </div>
                  <p className="mt-4 text-[#504534] text-sm leading-[1.7]">{category.text}</p>
                </section>
              );
            })}
          </div>
        </article>

        <section className="horoscope-guidance-cta flex items-center gap-5 min-h-[150px] px-[38px] py-7 border border-[#efae244d] rounded-[28px] bg-[linear-gradient(100deg,#f7f1f8,#fff9ed)]">
          <span className="grid flex-[0_0_66px] w-[66px] h-[66px] place-items-center rounded-2xl bg-[#efae24] text-[#624400]">
            <BookOpenText size={30} />
          </span>
          <div>
            <h2 className="m-0 mb-[5px] text-[32px] tracking-[-0.5px] font-bold">Need Personalised Guidance for Your Kundli?</h2>
            <p className="m-0 text-[#504534] text-base">
              Connect directly with India&apos;s top certified Vedic astrologers
              for deep 1-on-1 consultations.
            </p>
          </div>
          <Link href="/astrologers" className="inline-flex flex-[0_0_auto] items-center justify-center gap-[9px] min-h-[54px] ml-auto px-[22px] rounded-full bg-[#efae24] text-[#624400] font-bold no-underline">
            <PhoneCall size={18} /> Talk to an Astrologer{" "}
          </Link>
        </section>
      </div>
    </main>
  );
}
