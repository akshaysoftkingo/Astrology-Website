import { Suspense } from "react";
import MatchingReport from "./report";
import { buildMatchingQuery, getPartnersFromParams } from "../matching-data";

export const metadata = {
  title: "Kundli Compatibility Report | AstroMul",
  description:
    "Review Vedic Kundli compatibility, Ashta Koota, Guna Milan, and Manglik Dosha insights for two birth profiles.",
};

export default function Page({ searchParams }) {
  return (
    <Suspense
      fallback={
        <main
          className="min-h-[60vh] px-8 pt-7 max-[760px]:px-[18px]"
          aria-busy="true"
        />
      }
    >
      <ReportContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ReportContent({ searchParams }) {
  const params = await searchParams;
  const partners = getPartnersFromParams(params);
  const editParams = buildMatchingQuery(partners);

  return (
    <MatchingReport
      partners={partners}
      editHref={`/kundli-matching?${editParams}`}
      matchAnotherHref="/kundli-matching"
    />
  );
}
