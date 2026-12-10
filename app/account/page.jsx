import AccountDashboard from "@/components/account/AccountDashboard";

export const metadata = {
  title: "Account Dashboard | AstroMul",
  description: "Manage your AstroMul profile, orders, consultations, bookings, and wallet.",
};

export default function AccountPage() {
  return <AccountDashboard initialSection="My Profile" />;
}
