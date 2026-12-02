import { Suspense } from "react";
import KundliPage from "./kundli-page";

export const metadata = {
  title: "Create Your Birth Kundli | AstroMul",
  description:
    "Generate your precise Janam Kundli based on authentic Vedic calculations, Lahiri Ayanamsa, and exact ephemeris coordinates for profound life insights.",
};

async function KundliDetails({ searchParams }) {
  const params = await searchParams;
  const readParam = (key) =>
    typeof params[key] === "string" ? params[key] : "";

  return (
    <KundliPage
      initialDetails={{
        name: readParam("name"),
        gender: readParam("gender"),
        day: readParam("day"),
        month: readParam("month"),
        year: readParam("year"),
        time: readParam("time"),
        meridiem: readParam("meridiem"),
        place: readParam("place"),
      }}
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
      <KundliDetails searchParams={searchParams} />
    </Suspense>
  );
}
