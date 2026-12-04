import PlanetaryTable from "./PlanetaryTable";

export default function PlanetsPanel() {
  return (
    <article className="report-panel report-full-panel min-w-0 overflow-hidden border border-white rounded-[32px] bg-white shadow-[0_4px_16px_#49351d04] p-[15px] min-h-[430px]">
      <header className="report-panel-header flex items-start justify-between gap-x-2.5 gap-y-2 p-2.5">
        <div>
          <h2 className="m-0 text-[#332a21] text-base font-bold leading-[1.35]">
            Planetary Positions (Graha Sthiti)
          </h2>
          <p className="mt-1 mb-0 text-[#504534] text-base leading-[1.45]">
            Sidereal zodiac positions, house placement, nakshatras, and dignity
          </p>
        </div>
        <span className="chart-style-label flex-none px-[9px] py-1 border border-[#F6F2F7] rounded-full bg-[#fdf9f2] text-[#504534] text-xs font-semibold whitespace-nowrap">
          Lahiri Ayanamsa
        </span>
      </header>
      <PlanetaryTable />
    </article>
  );
}
