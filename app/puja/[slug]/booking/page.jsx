import { notFound } from "next/navigation";
import { featuredPujas } from "@/data/puja";
import BookingPageClient from "./booking-page-client";

export default async function BookingPage({ params }) {
  const { slug } = await params;
  const puja = featuredPujas.find((item) => item.slug === slug);
  if (!puja) notFound();

  const price = Number(puja.price.replace(/[^\d]/g, "")) || 2100;
  const formattedPrice = new Intl.NumberFormat("en-IN").format(price);

  return <BookingPageClient puja={puja} price={formattedPrice} />;
}
