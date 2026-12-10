import { notFound } from "next/navigation";
import AccountDashboard from "@/components/account/AccountDashboard";

const sectionByRoute = {
  profile: "My Profile",
  orders: "My Orders",
  consultations: "My Consultations",
  "puja-bookings": "My Puja Bookings",
  kundli: "My Kundli",
  wallet: "My Wallet",
  "saved-items": "Saved Items",
  "saved-astrologers": "Saved Astrologers",
  settings: "Settings",
};

export default async function AccountSectionPage({ params }) {
  const { section } = await params;
  const initialSection = sectionByRoute[section];

  if (!initialSection) notFound();

  return <AccountDashboard initialSection={initialSection} />;
}
