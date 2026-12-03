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
