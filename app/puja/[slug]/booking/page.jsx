import { Suspense } from "react";
import { notFound } from "next/navigation";
import { featuredPujas } from "@/data/puja";
import BookingPageClient from "./booking-page-client";

export default function BookingPage({ params }) {
  return (
    <Suspense fallback={<BookingPageFallback />}>
      <BookingPageContent params={params} />
    </Suspense>
  );
}

async function BookingPageContent({ params }) {
  const { slug } = await params;
  const puja = featuredPujas.find((item) => item.slug === slug);
  if (!puja) notFound();

  const price = Number(puja.price.replace(/[^\d]/g, "")) || 2100;
  const formattedPrice = new Intl.NumberFormat("en-IN").format(price);

  return <BookingPageClient puja={puja} price={formattedPrice} />;
}

function BookingPageFallback() {
  return (
    <main
      className="mx-auto min-h-[70vh] w-full max-w-[1640px] px-[18px] pb-16 pt-6 min-[761px]:px-6 min-[761px]:pt-8 min-[1101px]:px-10 min-[1101px]:pt-12"
      aria-busy="true"
    >
      <div className="mb-6 h-4 w-64 animate-pulse rounded-full bg-[#f0ebf0]" />
      <div className="mb-8 h-16 w-80 max-w-full animate-pulse rounded-2xl bg-[#f0ebf0]" />
      <div className="h-24 animate-pulse rounded-[28px] bg-[#f0ebf0]" />
    </main>
  );
}
