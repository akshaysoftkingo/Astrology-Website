import { Suspense } from "react";
import MatchingPage from "./matching-page";

export const metadata = {
  title: "Kundli Matching for Marriage | AstroMul",
  description:
    "Compare two birth charts with Vedic Kundli matching, Ashta Koota, Guna Milan, and Manglik Dosha insights.",
};

export default function Page() {
  return (
    <Suspense
      fallback={
        <main
          className="min-h-[60vh] px-8 pt-7 max-[760px]:px-[18px]"
          aria-busy="true"
        />
      }
    >
      <MatchingPage />
    </Suspense>
  );
}
