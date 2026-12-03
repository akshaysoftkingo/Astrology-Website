import Image from "next/image";

export default function BirthChart() {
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
