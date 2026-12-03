import { Orbit } from "lucide-react";

const DASHAS = [
  { planet: "Saturn", period: "19 years", start: "2018", end: "2037", active: true },
  { planet: "Mercury", period: "17 years", start: "2037", end: "2054" },
  { planet: "Ketu", period: "7 years", start: "2054", end: "2061" },
  { planet: "Venus", period: "20 years", start: "2061", end: "2081" },
  { planet: "Sun", period: "6 years", start: "2081", end: "2087" },
  { planet: "Moon", period: "10 years", start: "2087", end: "2097" },
];

export default function DashaPanel() {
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
