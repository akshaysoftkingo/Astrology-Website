import { HOUSES } from "@/data/kundli/report";

export default function HousesPanel() {
  return (
    <section aria-labelledby="houses-tab-title">
      <header className="report-section-heading mb-[18px]">
        <h2
          id="houses-tab-title"
          className="m-0 text-xl font-[750] tracking-[-0.02em] text-[#1B1B1E]"
        >
          The Twelve Houses (Bhavas)
        </h2>
        <p className="mt-[5px] mb-0 text-sm leading-[1.5] text-[#504534]">
          Explore the life domains governed by each house, its sign, and its
          planetary lord.
        </p>
      </header>
      <div className="houses-grid grid grid-cols-4 gap-[14px]">
        {HOUSES.map((house) => (
          <article
            className="house-card flex items-center gap-[13px] p-[17px] border border-[#e9dfd1] rounded-xl bg-white"
            key={house.number}
          >
            <span className="house-number w-[39px] h-[39px] grid flex-none place-items-center rounded-full bg-[#fff1d7] text-[#94660f] text-sm font-[750]">
              {String(house.number).padStart(2, "0")}
            </span>
            <div>
              <h3 className="m-0 text-[#403428] text-sm font-bold">
                {house.title}
              </h3>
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
