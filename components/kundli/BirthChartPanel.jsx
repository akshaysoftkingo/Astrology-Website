import { Download } from "lucide-react";
import BirthChart from "./BirthChart";

export default function BirthChartPanel({ onDownloadChart }) {
  return (
    <article className="report-panel report-full-panel birth-chart-tab min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px] min-h-[430px]">
      <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
        <div>
          <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">
            Birth Chart (D1)
          </h2>
          <p className="mt-1 mb-0 text-[#504534] text-base leading-[1.45]">
            North Indian style chart with house and planetary placements
          </p>
        </div>
        <span className="chart-style-label flex-none px-[9px] py-1 border border-[#F6F2F7] rounded-full bg-[#fdf9f2] text-[#504534] text-xs font-semibold whitespace-nowrap">
          Lagna Chart
        </span>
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
            <span className="absolute top-0 left-0 w-[31px] h-[31px] grid place-items-center rounded-full bg-[#fff1d7] text-[#9a690e] text-[10px] font-[750]">
              01
            </span>
            <h3 className="m-0 mb-[5px] text-[#544534] text-[15px]">
              Read the houses
            </h3>
            <p className="m-0 text-[#544534] text-[13px] leading-[1.65]">
              Each of the twelve houses represents a distinct area of life,
              beginning with identity and ending with liberation.
            </p>
          </div>
          <div className="relative pl-[43px]">
            <span className="absolute top-0 left-0 w-[31px] h-[31px] grid place-items-center rounded-full bg-[#fff1d7] text-[#9a690e] text-[10px] font-[750]">
              02
            </span>
            <h3 className="m-0 mb-[5px] text-[#544534] text-[15px]">
              Follow the planets
            </h3>
            <p className="m-0 text-[#544534] text-[13px] leading-[1.65]">
              Planet abbreviations show the grahas occupying each house and
              their relationship to your ascendant.
            </p>
          </div>
          <div className="relative pl-[43px]">
            <span className="absolute top-0 left-0 w-[31px] h-[31px] grid place-items-center rounded-full bg-[#fff1d7] text-[#9a690e] text-[10px] font-[750]">
              03
            </span>
            <h3 className="m-0 mb-[5px] text-[#544534] text-[15px]">
              Study the aspects
            </h3>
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
