import {
  DraftingCompass,
  Moon,
  Orbit,
  Star,
  Sun,
  Triangle,
  TrendingUp,
} from "lucide-react";
import ChartPanel from "./ChartPanel";
import PlanetaryTable from "./PlanetaryTable";

export default function OverviewPanel({ onDownloadChart }) {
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
      <section
        className="kundli-report-highlights grid grid-cols-4 gap-4 mt-[25px]"
        aria-label="Kundli highlights"
      >
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <article
              className="kundli-report-highlight-card relative flex flex-col gap-[10px] px-6 pt-[22px] pb-[26px] overflow-hidden bg-white border border-[#f3ece0] rounded-[32px] shadow-[0_4px_16px_rgba(73,53,29,0.04)]"
              key={item.title}
            >
              <div className="highlight-card-head relative z-[1] flex items-center gap-[14px]">
                <span className="highlight-icon flex-none grid place-items-center w-[39px] h-[39px] text-[#a66e0a] bg-[#fff1d7] rounded-[10px]">
                  <Icon size={18} />
                </span>
                <h2 className="m-0 text-[15px] font-normal leading-[1.3] tracking-[0.08em] uppercase text-[#504534]">
                  {item.title}
                </h2>
              </div>
              <strong className="relative z-[1] mt-[6px] text-lg font-bold text-[#1b1b1e]">
                {item.value}
              </strong>
              <p className="relative z-[1] m-0 text-[15px] leading-[1.5] text-[#504534]">
                {item.detail}
              </p>
            </article>
          );
        })}
      </section>

      <section className="kundli-report-analysis-grid grid grid-cols-[0.82fr_1.45fr] gap-[19px] items-stretch mt-[19px]">
        <ChartPanel onDownload={onDownloadChart} />
        <article className="report-panel planets-panel min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px]">
          <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
            <div>
              <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">
                Planetary Positions (Graha Sthiti)
              </h2>
              <p className="mt-1 mb-0 text-[#504534] text-base leading-[1.45]">
                Accurate celestial coordinates at the exact moment of birth
              </p>
            </div>
          </header>
          <PlanetaryTable />
        </article>
      </section>

      <section
        className="kundli-synthesis mt-[29px]"
        aria-labelledby="synthesis-title"
      >
        <header>
          <h2
            id="synthesis-title"
            className="m-0 text-xl font-[750] tracking-[-0.02em] text-[#1B1B1E]"
          >
            Pillars of Life &amp; Astrological Synthesis
          </h2>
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
            <h3 className="text-xl font-bold leading-[1.3] text-[#1B1B1E]">
              Kendra Houses (1, 4, 7, 10)
            </h3>
            <p className="text-base leading-[1.65] text-[#504534]">
              The four pillars of your chart representing self, home,
              partnerships, and career. Planets placed here exert maximum
              influence over your earthly manifestation and public standing.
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
            <h3 className="text-xl font-bold leading-[1.3] text-[#1B1B1E]">
              Trikona Houses (1, 5, 9)
            </h3>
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
            <h3 className="text-xl font-bold leading-[1.3] text-[#1B1B1E]">
              Vimshottari Dasha System
            </h3>
            <p className="text-base leading-[1.65] text-[#504534]">
              Your life is currently governed by the Saturn Mahadasha combined
              with Rahu Antardasha. Focus on discipline, structured career
              expansion, and mindful patience during this phase.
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
