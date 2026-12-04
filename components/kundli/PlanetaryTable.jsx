import { PLANETS } from "@/data/kundli/report";

const DIGNITY_STYLES = {
  own: "text-[#7D5800]",
  friendly: "text-[#3f7951]",
  neutral: "text-[#766982]",
  debilitated: "text-[#EF4444]",
};

export default function PlanetaryTable() {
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
                  className={`planet-status text-base font-medium ${
                    planet.status === "Retrograde"
                      ? "is-retrograde text-[#D97706]"
                      : "text-[#059669]"
                  }`}
                >
                  {planet.status}
                </span>
              </td>
              <td>{planet.sign}</td>
              <td>{planet.house}</td>
              <td className="planet-degree text-[#6f5c43] tabular-nums">
                {planet.degree}
              </td>
              <td>{planet.nakshatra}</td>
              <td>
                <span
                  className={`report-dignity-badge report-dignity-${planet.tone} inline-block px-[7px] py-[3px] rounded-full leading-[1.2] whitespace-nowrap text-sm font-medium ${DIGNITY_STYLES[planet.tone]}`}
                >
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
