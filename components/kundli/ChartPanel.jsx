import { Download } from "lucide-react";
import BirthChart from "./BirthChart";

export default function ChartPanel({ onDownload }) {
  return (
    <article className="report-panel chart-panel flex flex-col min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px]">
      <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
        <div>
          <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">
            Birth Chart (D1)
          </h2>
        </div>
        <span className="chart-style-label flex-none px-[9px] py-1 border border-[#F6F2F7] rounded-full bg-[#fdf9f2] text-[#504534] text-xs font-semibold whitespace-nowrap">
          North Indian Style
        </span>
      </header>
      <div className="chart-panel-body flex items-center justify-center flex-1 flex-col px-5 pt-[15px] pb-[17px]">
        <BirthChart />
        <div className="chart-house-key flex items-center justify-center flex-wrap gap-2 mt-[14px] text-[#1B1B1E] text-sm">
          <span className="inline-flex items-center px-4 py-2 font-medium leading-[1.2] whitespace-nowrap bg-[#F6F2F7] border border-[#D5C4AD4D] rounded-full">
            Kendra: 1, 4, 7, 10
          </span>
          <span className="inline-flex items-center px-4 py-2 font-medium leading-[1.2] whitespace-nowrap bg-[#F6F2F7] border border-[#D5C4AD4D] rounded-full">
            Trikona: 1, 5, 9
          </span>
          <span className="inline-flex items-center px-4 py-2 font-medium leading-[1.2] whitespace-nowrap bg-[#F6F2F7] border border-[#D5C4AD4D] rounded-full">
            Dusthana: 6, 8, 12
          </span>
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
