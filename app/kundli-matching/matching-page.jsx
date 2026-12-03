"use client";

import { useSearchParams } from "next/navigation";
import MatchingPageContent from "../../components/kundliMatching/MatchingPageContent";
import { getPartnersFromParams } from "./matching-data";

export default function MatchingPage() {
  const searchParams = useSearchParams();
  const query = searchParams.toString();

  return (
    <MatchingPageContent
      key={query}
      initialPartners={getPartnersFromParams(searchParams)}
      showReport={searchParams.get("view") === "report"}
    />
  );
}
