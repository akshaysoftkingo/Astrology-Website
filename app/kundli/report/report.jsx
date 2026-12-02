"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Download,
  DraftingCompass,
  Moon,
  Orbit,
  Pencil,
  Star,
  Sun,
  TrendingUp,
  Triangle,
} from "lucide-react";

import "./report.css";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const TABS = [
  "Overview",
  "Birth Chart",
  "Planetary Positions",
  "Houses & Bhavas",
  "Dasha",
];

const PLANETS = [
  {
    name: "Sun",
    sanskrit: "Surya",
    status: "Direct",
    sign: "Leo",
    house: "1",
    degree: "8° 24′",
    nakshatra: "Purva Phalguni",
    dignity: "Own Sign",
    tone: "own",
  },
  {
    name: "Moon",
    sanskrit: "Chandra",
    status: "Direct",
    sign: "Pisces",
    house: "8",
    degree: "6° 12′",
    nakshatra: "Revati",
    dignity: "Neutral",
    tone: "neutral",
  },
  {
    name: "Mars",
    sanskrit: "Mangal",
    status: "Direct",
    sign: "Taurus",
    house: "10",
    degree: "22° 40′",
    nakshatra: "Rohini",
    dignity: "Friendly",
    tone: "friendly",
  },
  {
    name: "Mercury",
    sanskrit: "Budh",
    status: "Retrograde",
    sign: "Leo",
    house: "1",
    degree: "2° 06′",
    nakshatra: "Magha",
    dignity: "Neutral",
    tone: "neutral",
  },
  {
    name: "Jupiter",
    sanskrit: "Guru",
    status: "Direct",
    sign: "Scorpio",
    house: "4",
    degree: "5° 18′",
    nakshatra: "Anuradha",
    dignity: "Friendly",
    tone: "friendly",
  },
  {
    name: "Venus",
    sanskrit: "Shukra",
    status: "Direct",
    sign: "Virgo",
    house: "2",
    degree: "2° 50′",
    nakshatra: "Uttara Phalguni",
    dignity: "Debilitated",
    tone: "debilitated",
  },
  {
    name: "Saturn",
    sanskrit: "Shani",
    status: "Direct",
    sign: "Aries",
    house: "9",
    degree: "8° 10′",
    nakshatra: "Krittika",
    dignity: "Debilitated",
    tone: "debilitated",
  },
  {
    name: "Rahu",
    sanskrit: "",
    status: "Retrograde",
    sign: "Libra",
    house: "3",
    degree: "10° 30′",
    nakshatra: "Chitra",
    dignity: "Yogakara",
    tone: "own",
  },
  {
    name: "Ketu",
    sanskrit: "",
    status: "Retrograde",
    sign: "Aries",
    house: "9",
    degree: "10° 30′",
    nakshatra: "Ashwini",
    dignity: "Neutral",
    tone: "neutral",
  },
];

const HOUSES = [
  { number: 1, title: "Self & Personality", sign: "Leo", lord: "Sun" },
  { number: 2, title: "Wealth & Speech", sign: "Virgo", lord: "Mercury" },
  { number: 3, title: "Courage & Siblings", sign: "Libra", lord: "Venus" },
  { number: 4, title: "Home & Happiness", sign: "Scorpio", lord: "Mars" },
  { number: 5, title: "Creativity & Children", sign: "Pisces", lord: "Jupiter" },
  { number: 6, title: "Health & Service", sign: "Taurus", lord: "Venus" },
  { number: 7, title: "Partnerships", sign: "Aries", lord: "Mars" },
  { number: 8, title: "Longevity & Occult", sign: "Pisces", lord: "Jupiter" },
  { number: 9, title: "Fortune & Dharma", sign: "Aries", lord: "Mars" },
  { number: 10, title: "Career & Status", sign: "Taurus", lord: "Venus" },
  { number: 11, title: "Gains & Network", sign: "Gemini", lord: "Mercury" },
  { number: 12, title: "Liberation & Expenses", sign: "Cancer", lord: "Moon" },
];

const DASHAS = [
  { planet: "Saturn", period: "19 years", start: "2018", end: "2037", active: true },
  { planet: "Mercury", period: "17 years", start: "2037", end: "2054" },
  { planet: "Ketu", period: "7 years", start: "2054", end: "2061" },
  { planet: "Venus", period: "20 years", start: "2061", end: "2081" },
  { planet: "Sun", period: "6 years", start: "2081", end: "2087" },
  { planet: "Moon", period: "10 years", start: "2087", end: "2097" },
];

function getBirthDate(details) {
  const monthIndex = Number.parseInt(details.month, 10) - 1;
  const month = MONTHS[monthIndex] || details.month;
  return `${details.day} ${month} ${details.year}`;
}

function BirthChart() {
  return (
    <div className="report-birth-chart-wrapper flex justify-center bg-[#F6F2F780] px-6 py-4 border border-[#D5C4AD4D] rounded-[48px]">
      <Image
        src="/images/kundli-chart.svg"
        alt="North Indian style D-1 birth chart"
        width={420}
        height={420}
        className="report-birth-chart w-full h-auto block"
        priority
      />
    </div>
  );
}

const DIGNITY_STYLES = {
  own: "text-[#7D5800]",
  friendly: "text-[#3f7951]",
  neutral: "text-[#766982]",
  debilitated: "text-[#EF4444]",
};

function PlanetaryTable() {
  return (
    <div className="report-table-scroll w-full overflow-x-auto">
      <table className="kundli-report-planets-table">
        <thead>
          <tr>
            <th>Planet</th>
            <th>Status</th>
            <th>Sign (Rashi)</th>
            <th>House</th>
            <th>Degree</th>
            <th>Nakshatra</th>
            <th>Dignity</th>
          </tr>
        </thead>
        <tbody>
          {PLANETS.map((planet) => (
            <tr key={planet.name}>
              <td>
                <strong>{planet.name}</strong>
                {planet.sanskrit && <small>({planet.sanskrit})</small>}
              </td>
              <td>
                <span
                  className={`planet-status text-base font-medium ${planet.status === "Retrograde" ? "is-retrograde text-[#D97706]" : "text-[#059669]"
                    }`}
                >
                  {planet.status}
                </span>
              </td>
              <td>{planet.sign}</td>
              <td>{planet.house}</td>
              <td className="planet-degree text-[#6f5c43] tabular-nums">{planet.degree}</td>
              <td>{planet.nakshatra}</td>
              <td>
                <span className={`report-dignity-badge report-dignity-${planet.tone} inline-block px-[7px] py-[3px] rounded-full leading-[1.2] whitespace-nowrap text-sm font-medium ${DIGNITY_STYLES[planet.tone]}`}>
                  {planet.dignity}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ChartPanel({ onDownload }) {
  return (
    <article className="report-panel chart-panel flex flex-col min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px]">
      <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
        <div>
          <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">Birth Chart (D1)</h2>
        </div>
        <span className="chart-style-label flex-none px-[9px] py-1 border border-[#F6F2F7] rounded-full bg-[#fdf9f2] text-[#504534] text-xs font-semibold whitespace-nowrap">North Indian Style</span>
      </header>
      <div className="chart-panel-body flex items-center justify-center flex-1 flex-col px-5 pt-[15px] pb-[17px]">
        <BirthChart />
        <div className="chart-house-key flex items-center justify-center flex-wrap gap-2 mt-[14px] text-[#1B1B1E] text-sm">
          <span className="inline-flex items-center px-4 py-2 font-medium leading-[1.2] whitespace-nowrap bg-[#F6F2F7] border border-[#D5C4AD4D] rounded-full">Kendra: 1, 4, 7, 10</span>
          <span className="inline-flex items-center px-4 py-2 font-medium leading-[1.2] whitespace-nowrap bg-[#F6F2F7] border border-[#D5C4AD4D] rounded-full">Trikona: 1, 5, 9</span>
          <span className="inline-flex items-center px-4 py-2 font-medium leading-[1.2] whitespace-nowrap bg-[#F6F2F7] border border-[#D5C4AD4D] rounded-full">Dusthana: 6, 8, 12</span>
        </div>
        <button
          type="button"
          className="chart-download-button inline-flex items-center justify-center self-center gap-[6px] mt-[13px] px-[90px] py-[7px] border border-[#eadcc5] rounded-full bg-[#F6F2F7] text-[#1B1B1E] text-base font-normal whitespace-nowrap cursor-pointer transition-[border-color,background] duration-150"
          onClick={onDownload}
        >
          <Download size={14} />
          Download Chart as Image / PDF
        </button>
      </div>
    </article>
  );
}

function OverviewPanel({ onDownloadChart }) {
  const highlights = [
    {
      title: "Ascendant / Lagna",
      icon: Sun,
      value: "Leo (Simha)",
      detail: "Degree: 16° 24′ • Lord: Sun",
    },
    {
      title: "Moon Sign",
      icon: Moon,
      value: "Pisces (Meena)",
      detail: "Sign Lord: Jupiter • Element: Water",
    },
    {
      title: "Birth Nakshatra",
      icon: Star,
      value: "Revati",
      detail: "Lord: Mercury • Gana: Deva",
    },
    {
      title: "Current Mahadasha",
      icon: Orbit,
      value: "Saturn (Shani)",
      detail: "Antardasha: Rahu • Until Oct 2028",
    },
  ];

  return (
    <>
      <section className="kundli-report-highlights grid grid-cols-4 gap-4 mt-[25px]" aria-label="Kundli highlights">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <article className="kundli-report-highlight-card relative flex flex-col gap-[10px] px-6 pt-[22px] pb-[26px] overflow-hidden bg-white border border-[#f3ece0] rounded-[32px] shadow-[0_4px_16px_rgba(73,53,29,0.04)]" key={item.title}>
              <div className="highlight-card-head relative z-[1] flex items-center gap-[14px]">
                <span className="highlight-icon flex-none grid place-items-center w-[39px] h-[39px] text-[#a66e0a] bg-[#fff1d7] rounded-[10px]">
                  <Icon size={18} />
                </span>
                <h2 className="m-0 text-[15px] font-normal leading-[1.3] tracking-[0.08em] uppercase text-[#504534]">{item.title}</h2>
              </div>
              <strong className="relative z-[1] mt-[6px] text-lg font-bold text-[#1b1b1e]">{item.value}</strong>
              <p className="relative z-[1] m-0 text-[15px] leading-[1.5] text-[#504534]">{item.detail}</p>
            </article>
          );
        })}
      </section>

      <section className="kundli-report-analysis-grid grid grid-cols-[0.82fr_1.45fr] gap-[19px] items-stretch mt-[19px]">
        <ChartPanel onDownload={onDownloadChart} />
        <article className="report-panel planets-panel min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px]">
          <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
            <div>
              <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">Planetary Positions (Graha Sthiti)</h2>
              <p className="mt-1 mb-0 text-[#504534] text-base leading-[1.45]">Accurate celestial coordinates at the exact moment of birth</p>
            </div>
          </header>
          <PlanetaryTable />
        </article>
      </section>

      <section className="kundli-synthesis mt-[29px]" aria-labelledby="synthesis-title">
        <header>
          <h2 id="synthesis-title" className="m-0 text-xl font-[750] tracking-[-0.02em] text-[#1B1B1E]">Pillars of Life &amp; Astrological Synthesis</h2>
          <p className="mt-[5px] mb-0 text-sm leading-[1.5] text-[#504534]">
            Dive into foundational house groups and active planetary periods
            shaping your destiny.
          </p>
        </header>
        <div className="synthesis-grid grid grid-cols-3 gap-7 mt-4">
          <article className="synthesis-card flex flex-col gap-4 px-8 pt-[30px] pb-7 bg-white border border-white rounded-[32px] shadow-[0_4px_16px_#0000000D]">
            <span className="synthesis-icon inline-flex items-center justify-center w-12 h-12 text-[#7a4f00] bg-[#fdecd0] rounded-full">
              <DraftingCompass size={22} />
            </span>
            <h3 className="text-xl font-bold leading-[1.3] text-[#1B1B1E]">Kendra Houses (1, 4, 7, 10)</h3>
            <p className="text-base leading-[1.65] text-[#504534]">
              The four pillars of your chart representing self, home, partnerships,
              and career. Planets placed here exert maximum influence over your
              earthly manifestation and public standing.
            </p>
            <div className="strength-row flex items-center justify-between gap-3 pt-5 w-full flex-1 border-t border-[#D5C4AD33]">
              <span className="text-sm text-[#504534]">Strength Index</span>
              <strong className="text-[#7D5800]">High (84%)</strong>
            </div>
          </article>

          <article className="synthesis-card flex flex-col gap-4 px-8 pt-[30px] pb-7 bg-white border border-white rounded-[32px] shadow-[0_4px_16px_#0000000D]">
            <span className="synthesis-icon inline-flex items-center justify-center w-12 h-12 text-[#7a4f00] bg-[#fdecd0] rounded-full">
              <Triangle size={22} />
            </span>
            <h3 className="text-xl font-bold leading-[1.3] text-[#1B1B1E]">Trikona Houses (1, 5, 9)</h3>
            <p className="text-base leading-[1.65] text-[#504534]">
              The auspicious trine houses governing fortune, past-life merits,
              higher learning, and divine grace. These houses form powerful
              Rajayogas when linked with Kendras.
            </p>
            <div className="strength-row flex items-center justify-between gap-3 pt-5 w-full flex-1 border-t border-[#D5C4AD33]">
              <span className="text-sm text-[#504534]">Strength Index</span>
              <strong className="text-[#7D5800]">Optimal (91%)</strong>
            </div>
          </article>

          <article className="synthesis-card flex flex-col gap-4 px-8 pt-[30px] pb-7 bg-white border border-white rounded-[32px] shadow-[0_4px_16px_#0000000D]">
            <span className="synthesis-icon inline-flex items-center justify-center w-12 h-12 text-[#7a4f00] bg-[#fdecd0] rounded-full">
              <TrendingUp size={22} />
            </span>
            <h3 className="text-xl font-bold leading-[1.3] text-[#1B1B1E]">Vimshottari Dasha System</h3>
            <p className="text-base leading-[1.65] text-[#504534]">
              Your life is currently governed by the Saturn Mahadasha combined with
              Rahu Antardasha. Focus on discipline, structured career expansion,
              and mindful patience during this phase.
            </p>
            <div className="strength-row flex items-center justify-between gap-3 pt-5 w-full flex-1 border-t border-[#D5C4AD33]">
              <span className="text-sm text-[#504534]">Active Phase</span>
              <strong className="text-[#7D5800]">Saturn / Rahu</strong>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

function BirthChartPanel({ onDownloadChart }) {
  return (
    <article className="report-panel report-full-panel birth-chart-tab min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px] min-h-[430px]">
      <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
        <div>
          <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">Birth Chart (D1)</h2>
          <p className="mt-1 mb-0 text-[#504534] text-base leading-[1.45]">North Indian style chart with house and planetary placements</p>
        </div>
        <span className="chart-style-label flex-none px-[9px] py-1 border border-[#F6F2F7] rounded-full bg-[#fdf9f2] text-[#504534] text-xs font-semibold whitespace-nowrap">Lagna Chart</span>
      </header>

      <div className="birth-chart-tab-body grid grid-cols-[minmax(280px,0.75fr)_1fr] gap-9 items-center p-7">
        <div className="birth-chart-column flex flex-col items-stretch min-w-0">
          <BirthChart />
          <button
            type="button"
            className="chart-download-button inline-flex items-center justify-center self-center gap-[6px] mt-[13px] px-[90px] py-[7px] border border-[#eadcc5] rounded-full bg-[#F6F2F7] text-[#1B1B1E] text-base font-normal whitespace-nowrap cursor-pointer transition-[border-color,background] duration-150"
            onClick={onDownloadChart}
          >
            <Download size={14} />
            Download Chart as Image / PDF
          </button>
        </div>

        <div className="birth-chart-notes grid gap-[18px]">
          <div className="relative pl-[43px]">
            <span className="absolute top-0 left-0 w-[31px] h-[31px] grid place-items-center rounded-full bg-[#fff1d7] text-[#9a690e] text-[10px] font-[750]">01</span>
            <h3 className="m-0 mb-[5px] text-[#544534] text-[15px]">Read the houses</h3>
            <p className="m-0 text-[#544534] text-[13px] leading-[1.65]">
              Each of the twelve houses represents a distinct area of life,
              beginning with identity and ending with liberation.
            </p>
          </div>
          <div className="relative pl-[43px]">
            <span className="absolute top-0 left-0 w-[31px] h-[31px] grid place-items-center rounded-full bg-[#fff1d7] text-[#9a690e] text-[10px] font-[750]">02</span>
            <h3 className="m-0 mb-[5px] text-[#544534] text-[15px]">Follow the planets</h3>
            <p className="m-0 text-[#544534] text-[13px] leading-[1.65]">
              Planet abbreviations show the grahas occupying each house and
              their relationship to your ascendant.
            </p>
          </div>
          <div className="relative pl-[43px]">
            <span className="absolute top-0 left-0 w-[31px] h-[31px] grid place-items-center rounded-full bg-[#fff1d7] text-[#9a690e] text-[10px] font-[750]">03</span>
            <h3 className="m-0 mb-[5px] text-[#544534] text-[15px]">Study the aspects</h3>
            <p className="m-0 text-[#544534] text-[13px] leading-[1.65]">
              House lords, conjunctions, and planetary dignity reveal how
              different life themes interact.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function PlanetsPanel() {
  return (
    <article className="report-panel report-full-panel min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px] min-h-[430px]">
      <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
        <div>
          <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">Planetary Positions (Graha Sthiti)</h2>
          <p className="mt-1 mb-0 text-[#504534] text-base leading-[1.45]">
            Sidereal zodiac positions, house placement, nakshatras, and dignity
          </p>
        </div>
        <span className="chart-style-label flex-none px-[9px] py-1 border border-[#F6F2F7] rounded-full bg-[#fdf9f2] text-[#504534] text-xs font-semibold whitespace-nowrap">Lahiri Ayanamsa</span>
      </header>
      <PlanetaryTable />
    </article>
  );
}

function HousesPanel() {
  return (
    <section aria-labelledby="houses-tab-title">
      <header className="report-section-heading mb-[18px]">
        <h2 id="houses-tab-title" className="m-0 text-xl font-[750] tracking-[-0.02em] text-[#1B1B1E]">The Twelve Houses (Bhavas)</h2>
        <p className="mt-[5px] mb-0 text-sm leading-[1.5] text-[#504534]">
          Explore the life domains governed by each house, its sign, and its
          planetary lord.
        </p>
      </header>
      <div className="houses-grid grid grid-cols-4 gap-[14px]">
        {HOUSES.map((house) => (
          <article className="house-card flex items-center gap-[13px] p-[17px] border border-[#e9dfd1] rounded-xl bg-white" key={house.number}>
            <span className="house-number w-[39px] h-[39px] grid flex-none place-items-center rounded-full bg-[#fff1d7] text-[#94660f] text-sm font-[750]">{String(house.number).padStart(2, "0")}</span>
            <div>
              <h3 className="m-0 text-[#403428] text-sm font-bold">{house.title}</h3>
              <p className="flex flex-wrap gap-x-3 gap-y-1 mt-[5px] mb-0 text-[#928270] text-xs">
                <span>Sign: {house.sign}</span>
                <span>Lord: {house.lord}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function DashaPanel() {
  return (
    <section className="dasha-panel" aria-labelledby="dasha-tab-title">
      <header className="report-section-heading mb-[18px]">
        <h2 id="dasha-tab-title" className="m-0 text-xl font-[750] tracking-[-0.02em] text-[#1B1B1E]">Vimshottari Dasha Timeline</h2>
        <p className="mt-[5px] mb-0 text-sm leading-[1.5] text-[#504534]">
          Planetary periods that shape the major chapters and turning points of
          your life.
        </p>
      </header>
      <article className="active-dasha-card flex items-center gap-[17px] mb-[18px] px-[22px] py-[22px] border border-[#ead5a8] rounded-[14px] bg-[linear-gradient(120deg,#fff8e9,#fffdf8)]">
        <span className="active-dasha-icon w-[50px] h-[50px] grid flex-none place-items-center rounded-[13px] bg-[#fce8bb] text-[#9b690e]">
          <Orbit size={26} />
        </span>
        <div className="flex-1">
          <span className="text-[#a17933] text-[9px] font-[750] tracking-[0.6px] uppercase">Currently Active</span>
          <h3 className="mt-[3px] mb-[5px] text-[#4a3821] text-[17px]">Saturn Mahadasha · Rahu Antardasha</h3>
          <p className="m-0 text-[#8d795d] text-xs leading-[1.55]">
            A period for discipline, long-term foundations, career restructuring,
            and measured personal growth.
          </p>
        </div>
        <strong className="flex-none px-[11px] py-[7px] rounded-full bg-white text-[#926918] text-xs">Until Oct 2028</strong>
      </article>
      <article className="report-panel report-full-panel min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px] min-h-[430px]">
        <div className="report-table-scroll w-full overflow-x-auto">
          <table className="kundli-report-dasha-table">
            <thead>
              <tr>
                <th>Mahadasha Lord</th>
                <th>Period</th>
                <th>Start Year</th>
                <th>End Year</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {DASHAS.map((dasha) => (
                <tr key={dasha.planet} className={dasha.active ? "is-active" : ""}>
                  <td>
                    <strong>{dasha.planet}</strong>
                  </td>
                  <td>{dasha.period}</td>
                  <td>{dasha.start}</td>
                  <td>{dasha.end}</td>
                  <td>
                    {dasha.active ? (
                      <span className="active-period-badge inline-block px-[9px] py-[3px] rounded-full bg-[#e9f5eb] text-[#3d7b50] text-xs font-bold">Active</span>
                    ) : (
                      <span className="period-status text-[#958673] text-xs">
                        {Number(dasha.end) < 2026 ? "Completed" : "Upcoming"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}

export default function KundliReport({ details, editHref }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const fileStem = (details.name || "kundli")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const handlePrintReport = () => {
    setActiveTab("Overview");
    window.setTimeout(() => window.print(), 0);
  };

  const handleDownloadChart = () => {
    const link = document.createElement("a");
    link.href = "/images/kundli-chart.svg";
    link.download = `${fileStem || "kundli"}-d1-chart.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const renderActivePanel = () => {
    switch (activeTab) {
      case "Birth Chart":
        return (
          <BirthChartPanel
            onDownloadChart={handleDownloadChart}
          />
        );
      case "Planetary Positions":
        return <PlanetsPanel />;
      case "Houses & Bhavas":
        return <HousesPanel />;
      case "Dasha":
        return <DashaPanel />;
      default:
        return (
          <OverviewPanel
            onDownloadChart={handleDownloadChart}
          />
        );
    }
  };

  return (
    <main className="kundli-report-page min-h-screen px-8 pt-7 pb-[72px] bg-[#fbf8fc] text-[#211e23] border-b border-[#d5c4ad4d]">
      <div className="kundli-report-container w-[min(100%,1428px)] mx-auto">
        <nav className="kundli-report-breadcrumb flex items-center flex-wrap gap-2 mb-[25px] text-[#8a7f71] text-xs" aria-label="Breadcrumb">
          <Link href="/" className="text-[#504534]">Home</Link>
          <span>/</span>
          <Link href="/kundli" className="text-[#504534]">Kundli</Link>
          <span>/</span>
          <Link href="/kundli" className="text-[#504534]">Create Kundli</Link>
          <span>/</span>
          <strong className="text-[#1B1B1E] font-semibold">Kundli Result</strong>
        </nav>

        <header className="kundli-report-heading flex items-center justify-between gap-4 px-9 py-8 bg-[#F6F2F7] rounded-[32px] mb-6">
          <div className="kundli-report-heading-text min-w-0">
            <div className="kundli-title-row flex items-center flex-wrap gap-3">
              <h1 className="m-0 text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#1B1B1E]">Your Birth Kundli</h1>
              <span className="kundli-system-badge inline-flex items-center px-[14px] py-[5px] text-sm font-medium text-[#7D5800] bg-[#EFAE2433] rounded-full">Vedic System</span>
            </div>
            <p className="max-w-[400px] mt-2 mb-0 text-base leading-[1.5] text-[#504534]">
              Detailed astrological blueprint based on your exact time and
              planetary coordinates.
            </p>
          </div>

          <div className="kundli-report-actions flex items-center gap-3 flex-none">
            <Link
              href={editHref}
              className="report-action-button report-action-secondary inline-flex items-center gap-2 px-5 py-3 text-[15px] font-medium rounded-full cursor-pointer no-underline bg-white border border-[#D5C4AD99] text-[#1B1B1E] transition-all duration-150 hover:border-[#c9b38d] hover:bg-[#fffaf1]"
            >
              <Pencil size={15} />
              Edit Birth Details
            </Link>
            <button
              type="button"
              className="report-action-button report-action-primary inline-flex items-center gap-2 px-5 py-3 text-[15px] font-semibold rounded-full cursor-pointer bg-[#EFAE24] border-0 text-[#604500] shadow-[0_3px_8px_#8b620c17] transition-all duration-150 hover:bg-[#efad1d]"
              onClick={handlePrintReport}
            >
              <Download size={16} />
              Download Kundli PDF
            </button>
          </div>
        </header>

        <aside
          className="mb-6 rounded-2xl border border-[#f0d7a5] bg-[#fff8e9] px-4 py-3 text-[13px] leading-[1.5] text-[#6f5318]"
          role="note"
        >
          <strong>Illustrative preview:</strong> The birth chart, planetary
          placements, houses, and Dasha periods below are sample design data,
          not calculations generated from these birth details.
        </aside>

        <section className="kundli-report-particulars grid grid-cols-6 gap-0 mt-5 rounded-3xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden" aria-label="Birth particulars">
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">FULL NAME</span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">{details.name}</strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">BIRTH DATE & TIME</span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">{getBirthDate(details)} • {details.time} {details.meridiem}</strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">PLACE OF BIRTH</span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">{details.place}</strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">LAGNA (ASCENDANT)</span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">Leo (Simha)</strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">MOON SIGN</span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">Pisces (Meena)</strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">NAKSHATRA</span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">Revati (Pada 2)</strong>
          </div>
        </section>

        <div
          className="kundli-report-tabs flex items-center gap-6 mt-8 overflow-x-auto border-b border-[#e8e4e0] pb-0"
          role="tablist"
          aria-label="Kundli report sections"
        >
          {TABS.map((tab) => {
            const tabId = tab.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`${tabId}-tab`}
                aria-controls={`${tabId}-panel`}
                aria-selected={selected}
                className={`flex-none px-4 py-2 border-0 text-sm font-medium cursor-pointer transition-colors duration-150 relative ${selected ? "is-active bg-[#EFAE24] text-[#624400] font-semibold rounded-[23px] mb-2" : "bg-transparent text-[#8a7f71] hover:text-[#5e4b31] mb-2"}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div
          className="kundli-report-tab-panel pt-5"
          role="tabpanel"
          id={`${activeTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-panel`}
          aria-labelledby={`${activeTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-tab`}
        >
          {renderActivePanel()}
        </div>
      </div>
    </main>
  );
}
