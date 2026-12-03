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

export default function HousesPanel() {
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
