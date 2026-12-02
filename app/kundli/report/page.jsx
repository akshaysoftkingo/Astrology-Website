import { Suspense } from "react";
import KundliReport from "./report";

export const metadata = {
  title: "Your Birth Kundli Report | AstroMul",
  description:
    "Explore your Vedic birth chart, planetary positions, house significations, and Vimshottari Dasha in one detailed Kundli report.",
};

function readParam(params, key, fallback = "") {
  const value = params[key];
  return typeof value === "string" && value.trim() ? value.trim() : fallback;
}

async function KundliReportContent({ searchParams }) {
  const params = await searchParams;
  const details = {
    name: readParam(params, "name", ""),
    gender: readParam(params, "gender", ""),
    day: readParam(params, "day", ""),
    month: readParam(params, "month", ""),
    year: readParam(params, "year", ""),
    time: readParam(params, "time", ""),
    meridiem: readParam(params, "meridiem", ""),
    place: readParam(params, "place", ""),
  };

  const editParams = new URLSearchParams({
    name: details.name,
    gender: details.gender,
    day: details.day,
    month: details.month,
    year: details.year,
    time: details.time,
    meridiem: details.meridiem,
    place: details.place,
  });

  return (
    <KundliReport
      details={details}
      editHref={`/kundli?${editParams.toString()}`}
    />
  );
}

export default function Page({ searchParams }) {
  return (
    <Suspense
      fallback={
        <main
          className="min-h-[60vh] px-8 pt-8 max-[760px]:px-[18px]"
          aria-busy="true"
        />
      }
    >
      <KundliReportContent searchParams={searchParams} />
    </Suspense>
  );
}
