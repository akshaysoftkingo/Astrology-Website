"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUp, Bell, BookOpen, Bookmark, CalendarDays, ChevronLeft,
  ChevronRight, Clock3, Download, FileText, Headset, Heart, HelpCircle, LogOut,
  Languages, LockKeyhole, MessageSquare, Pencil, Phone, PersonStanding, PlusCircle,
  Search, Settings, ShieldCheck, ShoppingBag, Trash2, TrendingUp, Truck, UserRound,
  WalletCards,
} from "lucide-react";
import { addItemToCart } from "@/data/store/cart";
import { signOutDemo } from "@/data/store/auth";
import { setStoreWalletBalance, useStoreWalletBalance } from "@/data/store/wallet";

const menuItems = [
  { label: "My Profile", icon: UserRound },
  { label: "My Orders", icon: ShoppingBag, count: "12" },
  { label: "My Consultations", icon: Headset, count: "8" },
  { label: "My Puja Bookings", icon: PersonStanding, count: "4" },
  { label: "My Kundli", icon: BookOpen },
  { label: "My Wallet", icon: WalletCards, badge: "₹2,500" },
  { label: "Saved Items", icon: Bookmark },
  { label: "Saved Astrologers", icon: Heart, count: "4" },
  { label: "Settings", icon: Settings },
];

const accountSectionRoutes = {
  "My Profile": "profile",
  "My Orders": "orders",
  "My Consultations": "consultations",
  "My Puja Bookings": "puja-bookings",
  "My Kundli": "kundli",
  "My Wallet": "wallet",
  "Saved Items": "saved-items",
  "Saved Astrologers": "saved-astrologers",
  Settings: "settings",
};

const accountBreadcrumbLabels = {
  "My Profile": "Profile",
  "My Orders": "Orders",
  "My Consultations": "Consultations",
  "My Puja Bookings": "Puja Bookings",
  "My Kundli": "Kundli",
  "My Wallet": "Wallet",
  "Saved Items": "Saved Items",
  "Saved Astrologers": "Saved Astrologers",
  Settings: "Settings",
};

const orders = [
  { title: "Natural 5 Mukhi Rudraksha", number: "ORD-4512", date: "22 Feb 2026", price: "₹1,250", status: "Delivered", image: "/images/feature-p1.svg" },
  { title: "Brass Shree Yantra", number: "ORD-4510", date: "14 Feb 2026", price: "₹2,100", status: "Shipped", image: "/images/feature-p4.svg" },
];

const consultations = [
  { name: "Pt. Radheshyam Shastri", type: "Audio Call", date: "20 Feb 2026", duration: "15 mins", image: "/images/astrologer-1.svg" },
  { name: "Acharya Meenakshi", type: "Live Chat", date: "10 Feb 2026", duration: "25 mins", image: "/images/astrologer-2.svg" },
];

const profileDetails = [
  ["FULL NAME", "Rahul Sharma"], ["EMAIL ADDRESS", "rahul.sharma@example.com"],
  ["MOBILE NUMBER", "+91 98765 43210"], ["DATE OF BIRTH", "15 August 1996"],
  ["GENDER", "Male"], ["CITY OF RESIDENCE", "New Delhi, India"],
];

function SectionHeading({ title, description, action }) {
  return <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#eee8e2] pb-5"><div><h2 className="m-0 text-xl font-bold tracking-[-0.03em] text-[#211e23] sm:text-2xl">{title}</h2><p className="mb-0 mt-1 text-sm leading-6 text-[#625644]">{description}</p></div>{action}</div>;
}

function StatCard({ icon: Icon, label, value, tint }) {
  const colors = { gold: "bg-[#fbe9bc] text-[#805900]", blue: "bg-[#dce3ff] text-[#59627f]", peach: "bg-[#ffe1d5] text-[#98502c]", amber: "bg-[#f2ae1e] text-[#6f4c00]" };
  return <section className="rounded-[24px] bg-white p-4 shadow-[0_5px_18px_rgba(39,27,44,0.045)] sm:p-5"><span className={`mb-3 grid h-10 w-10 place-items-center rounded-full ${colors[tint]}`}><Icon size={19} /></span><p className="mb-1 text-xs text-[#625644] sm:text-sm">{label}</p><p className={`m-0 truncate text-2xl font-bold tracking-[-0.035em] ${tint === "amber" ? "text-[#805900]" : "text-[#211e23]"}`}>{value}</p></section>;
}

function OrderRow({ order }) {
  return <div className="flex flex-wrap items-center gap-3 rounded-[22px] bg-[#f7f3f8] p-3 sm:gap-4 sm:px-4"><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white"><Image src={order.image} alt="" fill sizes="56px" className="object-cover" /></div><div className="min-w-[140px] flex-1"><p className="mb-0.5 font-semibold text-[#211e23]">{order.title}</p><p className="m-0 text-xs text-[#625644] sm:text-sm">Order #{order.number} · Placed on {order.date}</p></div><div className="ml-auto text-right"><p className="mb-1 font-bold text-[#211e23] sm:text-lg">{order.price}</p><span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${order.status === "Delivered" ? "bg-[#dff2e9] text-[#07845e]" : "bg-[#f8e8c7] text-[#805900]"}`}>{order.status}</span></div></div>;
}

function ConsultationRow({ consultation }) {
  return <div className="flex flex-wrap items-center gap-3 rounded-[22px] bg-[#f7f3f8] p-3 sm:gap-4 sm:px-4"><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white"><Image src={consultation.image} alt="" fill sizes="56px" className="object-cover" /></div><div className="min-w-[150px] flex-1"><div className="flex flex-wrap items-center gap-2"><p className="m-0 font-semibold text-[#211e23]">{consultation.name}</p><span className="rounded-full bg-[#f8e8c7] px-2 py-0.5 text-[11px] font-semibold text-[#805900]">{consultation.type}</span></div><p className="mb-0 mt-1 text-xs text-[#625644] sm:text-sm">{consultation.date} · Duration: {consultation.duration}</p></div><span className="rounded-full bg-[#dff2e9] px-3 py-1 text-xs font-semibold text-[#07845e]">Completed</span><Link href="/astrologers" className="rounded-full border border-[#e9e2d8] bg-white px-3 py-1.5 text-xs font-semibold text-[#211e23] no-underline hover:border-[#f2ae1e]">Consult Again</Link></div>;
}

function ActivityCard({ title, description, href, children }) {
  return <section className="rounded-[28px] bg-white p-5 shadow-[0_5px_18px_rgba(39,27,44,0.045)] sm:p-7 lg:p-8"><SectionHeading title={title} description={description} action={<Link href={href} className="inline-flex items-center gap-1 text-sm font-semibold text-[#805900] no-underline hover:text-[#4e3560]">View All <ArrowRight size={16} /></Link>} /><div className="space-y-3">{children}</div></section>;
}

function OtherSection({ active }) {
  const content = {
    "My Orders": ["Your Orders", "Track your spiritual store purchases and delivery updates."],
    "My Consultations": ["Your Consultations", "Review previous sessions and connect with an astrologer again."],
    "My Puja Bookings": ["Your Puja Bookings", "Manage your upcoming and completed puja services."],
    "My Kundli": ["Your Kundli Reports", "Access your saved birth chart and astrology reports."],
    "My Wallet": ["Your AstroMul Wallet", "Your available balance is ₹2,500."],
    "Saved Items": ["Saved Items", "Items you bookmarked for your spiritual journey."],
    Settings: ["Account Settings", "Manage your account preferences and notifications."],
  };
  const [title, description] = content[active];
  return <section className="min-h-72 rounded-[28px] bg-white p-5 shadow-[0_5px_18px_rgba(39,27,44,0.045)] sm:p-8"><SectionHeading title={title} description={description} />{active === "My Orders" ? <div className="space-y-3">{orders.map((item) => <OrderRow key={item.number} order={item} />)}</div> : active === "My Consultations" ? <div className="space-y-3">{consultations.map((item) => <ConsultationRow key={item.name} consultation={item} />)}</div> : <div className="grid min-h-40 place-items-center rounded-2xl bg-[#fbf8fc] p-6 text-center"><div><p className="mb-1 font-semibold text-[#211e23]">Your {active.toLowerCase()} will appear here</p><p className="m-0 text-sm text-[#71685c]">This demo dashboard is ready to connect to your account data.</p></div></div>}</section>;
}

export default function AccountDashboard({ initialSection = "My Profile" }) {
  const router = useRouter();
  const pathname = usePathname();
  const walletBalance = useStoreWalletBalance();
  const [active, setActive] = useState(initialSection);
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    setActive(initialSection);
    setEditing(false);
    setNotice("");
  }, [initialSection]);

  function navigateToSection(section) {
    const route = accountSectionRoutes[section];
    if (!route) return;
    setActive(section);
    setEditing(false);
    setNotice("");
    router.push(`/account/${route}`);
  }

  function logout() {
    signOutDemo();
    router.push("/login");
  }

  function saveProfile(event) {
    event.preventDefault();
    setEditing(false);
    setNotice("Your profile changes have been saved for this demo.");
  }

  const editButton = <button type="button" onClick={() => { setEditing((value) => !value); setNotice(""); }} className="inline-flex items-center gap-2 rounded-full bg-[#f2ae1e] px-4 py-2 text-sm font-semibold text-[#493400] transition hover:bg-[#e8a514]"><Pencil size={15} />{editing ? "Cancel" : "Edit Profile"}</button>;

  return (
    <main className="min-h-screen bg-[#fbf8fc] px-4 py-6 sm:px-6 sm:py-7 lg:px-10 lg:py-8">
      <div className="mx-auto w-full max-w-[1560px]">
        <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#625644] sm:text-sm"><Link href="/" className="text-inherit no-underline hover:text-[#805900]">Home</Link><span aria-hidden="true">›</span>{pathname === "/account" ? <span aria-current="page" className="font-semibold text-[#211e23]">Account</span> : <><Link href="/account" className="text-inherit no-underline hover:text-[#805900]">Account</Link><span aria-hidden="true">›</span><span aria-current="page" className="font-semibold text-[#211e23]">{accountBreadcrumbLabels[active]}</span></>}</nav>
        <header className="mb-5 sm:mb-6"><p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#90650a]">Your AstroMul account</p><h1 className="m-0 text-3xl font-bold tracking-[-0.045em] text-[#211e23] sm:text-4xl">Account Dashboard</h1><p className="mb-0 mt-1.5 text-sm text-[#625644] sm:text-base">Manage your personal information, spiritual consultations, and spiritual store orders.</p></header>

        <div className="mb-4 grid gap-4 xl:grid-cols-[minmax(330px,1.9fr)_repeat(4,minmax(130px,0.9fr))]">
          <section className="rounded-[24px] bg-gradient-to-br from-white via-white to-[#fff9eb] p-4 shadow-[0_5px_18px_rgba(39,27,44,0.055)] sm:p-5"><div className="flex items-center gap-3"><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-md"><Image src="/images/astrologer-4.svg" alt="Rahul Sharma" fill sizes="56px" className="object-cover" /></div><div className="min-w-0"><h2 className="mb-0.5 text-lg font-bold tracking-[-0.03em] text-[#211e23]">Rahul Sharma</h2><p className="m-0 truncate text-xs text-[#625644] sm:text-sm">rahul.sharma@example.com</p><p className="mb-0 mt-0.5 text-xs text-[#625644] sm:text-sm">+91 98765 43210</p></div></div><div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#eee8e2] pt-3 text-xs sm:text-sm"><span className="font-medium text-[#625644]">Member since Jan 2024</span><button onClick={() => setEditing(true)} className="inline-flex items-center gap-1.5 font-semibold text-[#805900] hover:text-[#4e3560]"><Pencil size={14} /> Edit Profile</button></div></section>
          <StatCard icon={ShoppingBag} label="Total Orders" value="12" tint="gold" /><StatCard icon={Headset} label="Consultations" value="8" tint="blue" /><StatCard icon={PersonStanding} label="Puja Bookings" value="4" tint="peach" /><StatCard icon={WalletCards} label="Wallet Balance" value={`₹${walletBalance.toLocaleString("en-IN")}`} tint="amber" />
        </div>

        <div className="grid items-start gap-4 lg:grid-cols-[280px_minmax(0,1fr)] xl:grid-cols-[310px_minmax(0,1fr)]">
          <aside className="rounded-[24px] bg-white p-2 shadow-[0_5px_18px_rgba(39,27,44,0.055)] lg:sticky lg:top-24"><nav aria-label="Account sections" className="grid grid-cols-2 gap-1 sm:grid-cols-4 lg:grid-cols-1">{menuItems.map(({ label, icon: Icon, count, badge }) => <button key={label} type="button" onClick={() => navigateToSection(label)} aria-current={active === label ? "page" : undefined} className={`flex min-h-10 items-center gap-2.5 rounded-full px-3 py-2 text-left text-xs font-semibold transition sm:text-sm lg:px-3 ${active === label ? "bg-[#f2ae1e] text-[#493400] shadow-[0_5px_14px_rgba(242,174,30,0.22)]" : "text-[#514736] hover:bg-[#f8f4f8]"}`}><Icon size={17} className="shrink-0" /><span className="min-w-0 flex-1">{label}</span>{count && <span className={`hidden min-w-7 rounded-full px-1.5 py-0.5 text-center text-[10px] sm:inline-block ${active === label ? "bg-white/50" : "bg-[#f2eff2]"}`}>{count}</span>}{badge && <span className="hidden rounded-full bg-[#fff0cd] px-1.5 py-0.5 text-[10px] font-bold text-[#805900] sm:inline-block">₹{walletBalance.toLocaleString("en-IN")}</span>}</button>)}</nav><div className="mt-1.5 border-t border-[#eee8e2] pt-1.5"><button onClick={logout} className="flex min-h-10 w-full items-center gap-2.5 rounded-full px-3 py-2 text-sm font-bold text-[#bd2424] transition hover:bg-red-50"><LogOut size={17} />Logout</button></div></aside>

          <div className="min-w-0 space-y-4">
            {active === "My Orders" ? <MyOrdersPage embedded onNavigate={navigateToSection} onLogout={logout} /> : active === "My Consultations" ? <MyConsultationsPage embedded onNavigate={navigateToSection} onLogout={logout} /> : active === "Saved Items" ? <SavedItemsPage key={active} /> : active === "Saved Astrologers" ? <SavedItemsPage key={active} astrologersOnly /> : active === "My Wallet" ? <WalletTransactionsPage /> : active === "My Puja Bookings" ? <PujaBookingsPage /> : active === "My Kundli" ? <KundliReportsPage /> : active === "Settings" ? <AccountSettingsPage /> : active === "My Profile" ? <>
              <section className="rounded-[28px] bg-white p-5 shadow-[0_5px_18px_rgba(39,27,44,0.045)] sm:p-7 lg:p-8"><SectionHeading title="Personal Information" description="Your registered details for astrological calculations and deliveries." action={editButton} />{notice && <p role="status" className="mb-5 rounded-xl bg-[#effaf4] px-4 py-3 text-sm text-[#176344]">{notice}</p>}{editing ? <form onSubmit={saveProfile} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{profileDetails.map(([label, value]) => <label key={label} className="text-xs font-semibold text-[#625644]">{label}<input defaultValue={value} className="mt-1.5 h-11 w-full rounded-xl border border-[#e9e2ee] px-3 text-sm text-[#211e23] outline-none focus:border-[#c99720] focus:ring-4 focus:ring-[#f2ae1e]/15" /></label>)}<button type="submit" className="w-fit rounded-full bg-[#f2ae1e] px-5 py-2.5 text-sm font-bold text-[#493400]">Save changes</button></form> : <div className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">{profileDetails.map(([label, value]) => <div key={label}><p className="mb-1 text-[11px] font-semibold tracking-wide text-[#625644]">{label}</p><p className="m-0 break-words text-base font-semibold text-[#211e23] sm:text-lg">{value}</p></div>)}</div>}</section>
              <ActivityCard title="Recent Orders" description="Your latest spiritual merchandise and gemstone purchases." href="/store">{orders.map((order) => <OrderRow key={order.number} order={order} />)}</ActivityCard>
              <ActivityCard title="Recent Consultations" description="Your previous audio and chat sessions with certified Vedic astrologers." href="/astrologers">{consultations.map((consultation) => <ConsultationRow key={consultation.name} consultation={consultation} />)}</ActivityCard>
            </> : <OtherSection active={active} />}
          </div>
        </div>

        <footer className="mt-10 flex flex-col gap-4 border-t border-[#e9e2d8] pt-6 text-sm text-[#514736] md:flex-row md:items-center md:justify-between"><div className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#fff0d3] text-[#805900]"><HelpCircle size={23} /></span><p className="m-0"><strong className="block text-[#211e23]">Need assistance with your account?</strong>Our support team can help with bookings and astrology reports.</p></div><div className="flex flex-wrap gap-x-4 gap-y-2 md:justify-end"><Link href="/" className="text-inherit no-underline hover:text-[#805900]">Help &amp; Support</Link><Link href="/" className="text-inherit no-underline hover:text-[#805900]">Privacy Policy</Link><Link href="/" className="text-inherit no-underline hover:text-[#805900]">Terms &amp; Conditions</Link></div></footer>
      </div>
    </main>
  );
}

const orderTemplates = [
  { title: "Natural 5 Mukhi Rudraksha Mala", detail: "108+1 Beads · Certified Lab Tested", price: "₹1,250", image: "/images/feature-p1.svg", status: "Delivered", placed: "Oct 24, 2026", delivery: "Delivered on Oct 28, 2026" },
  { title: "Heavy Brass Shree Yantra", detail: "6×6 Inches · Energized & Blessed", price: "₹2,100", image: "/images/feature-p4.svg", status: "Shipped", placed: "Nov 02, 2026", delivery: "Tomorrow by 6:00 PM" },
  { title: "Original Himalayan Sphatik Mala", detail: "Natural Quartz · 8mm Beads", price: "₹1,650", image: "/images/recommend-p2.svg", status: "Delivered", placed: "Sep 15, 2026", delivery: "Delivered on Sep 19, 2026" },
  { title: "Natural Blue Sapphire (Neelam)", detail: "4.25 Carat · Gemological Certificate Included", price: "₹14,500", image: "/images/remedies-1.svg", status: "Delivered", placed: "Aug 10, 2026", delivery: "Delivered on Aug 14, 2026" },
  { title: "Kuber Yantra in Pure Copper", detail: "3×3 Inches · Vedic Wealth Energization", price: "₹850", image: "/images/remedies-3.svg", status: "Delivered", placed: "Jul 22, 2026", delivery: "Delivered on Jul 26, 2026" },
];

const orderStatuses = ["Delivered", "Shipped", "Delivered", "Delivered", "Delivered", "Processing", "Cancelled"];
const allDemoOrders = Array.from({ length: 18 }, (_, index) => {
  const template = orderTemplates[index % orderTemplates.length];
  const orderNumber = 4512 - index * 3;
  return { ...template, id: `ORD-${orderNumber}`, placed: index < orderTemplates.length ? template.placed : `${["Jun", "May", "Apr", "Mar"][index % 4]} ${String(18 - index).padStart(2, "0")}, 2026`, status: orderStatuses[index % orderStatuses.length] };
});

const orderPageLinks = [
  { label: "Profile Overview", icon: UserRound, target: "My Profile" },
  { label: "My Orders", icon: ShoppingBag, target: "My Orders" },
  { label: "Consultation History", icon: Clock3, target: "My Consultations" },
  { label: "Puja Bookings", icon: CalendarDays, target: "My Puja Bookings" },
  { label: "Saved Astrologers", icon: Heart, target: "Saved Astrologers" },
  { label: "Wallet & Transactions", icon: WalletCards, target: "My Wallet" },
  { label: "Account Settings", icon: Settings, target: "Settings" },
];

function MyOrdersPage({ onNavigate, onLogout, embedded = false }) {
  const PageWrapper = embedded ? "div" : "main";
  const [filter, setFilter] = useState("All Orders");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [expandedOrder, setExpandedOrder] = useState("");
  const [notice, setNotice] = useState("");
  const pageSize = 5;
  const filters = ["All Orders", "Processing", "Shipped", "Delivered", "Cancelled"];
  const visibleOrders = allDemoOrders.filter((order) => {
    const matchesFilter = filter === "All Orders" || order.status === filter;
    const matchesSearch = `${order.id} ${order.title}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesFilter && matchesSearch;
  });
  const pageCount = Math.max(1, Math.ceil(visibleOrders.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageOrders = visibleOrders.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const firstItem = visibleOrders.length ? (currentPage - 1) * pageSize + 1 : 0;
  const lastItem = Math.min(currentPage * pageSize, visibleOrders.length);

  function downloadInvoice(order) {
    const invoice = `AstroMul invoice\nOrder: ${order.id}\nItem: ${order.title}\nAmount: ${order.price}\nStatus: ${order.status}`;
    const blob = new Blob([invoice], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invoice-${order.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <PageWrapper className={embedded ? "min-h-0 bg-transparent p-0" : "min-h-screen bg-[#fbf8fc] px-4 pb-12 pt-14 sm:px-6 lg:px-10 lg:pt-16"}>
      <div className={embedded ? "w-full" : "mx-auto w-full max-w-[1560px]"}>
        {!embedded && <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-sm text-[#625644]"><Link href="/" className="text-inherit no-underline hover:text-[#805900]">Home</Link><span aria-hidden="true">/</span><button onClick={() => onNavigate("My Profile")} className="text-[#625644] hover:text-[#805900]">My Account</button><span aria-hidden="true">/</span><span aria-current="page" className="font-semibold text-[#211e23]">My Orders</span></nav>}
        <div className={embedded ? "block" : "grid items-start gap-7 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-10"}>
          {!embedded && <aside className="overflow-hidden rounded-[28px] bg-[#f6f2f7] p-5 sm:p-7">
            <div className="flex items-center gap-4 border-b border-[#e7dfe8] pb-6"><div className="grid h-[76px] w-[76px] shrink-0 place-items-center rounded-full bg-[#f7e3b9] text-3xl font-bold text-[#805900]">AM</div><div><h2 className="mb-1 text-xl font-bold tracking-[-0.03em] text-[#211e23]">Aarav Malhotra</h2><p className="m-0 text-sm text-[#625644]">+91 98765 43210</p></div></div>
            <nav aria-label="My account" className="mt-5 space-y-1">{orderPageLinks.map(({ label, icon: Icon, target }) => <button key={label} onClick={() => onNavigate(target)} aria-current={label === "My Orders" ? "page" : undefined} className={`flex min-h-12 w-full items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm font-semibold transition ${label === "My Orders" ? "bg-[#f2ae1e] text-[#493400] shadow-[0_5px_14px_rgba(242,174,30,0.2)]" : "text-[#514736] hover:bg-white/70"}`}><Icon size={20} /><span>{label}</span></button>)}</nav>
            <div className="mt-4 border-t border-[#e7dfe8] pt-3"><button onClick={onLogout} className="flex min-h-12 w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-bold text-[#bd2424] hover:bg-white/70"><LogOut size={20} />Sign Out</button></div>
          </aside>}

          <section className="min-w-0">
            <div className="mb-4 rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5">
            <header className="mb-4 border-b border-[#eee8e2] pb-4"><h1 className="mb-1 text-3xl font-bold tracking-[-0.045em] text-[#211e23] sm:text-4xl">My Orders</h1><p className="m-0 text-sm leading-6 text-[#625644] sm:text-base">Track, manage, and view history of all your spiritual merchandise, gemstones, and store purchases.</p></header>

            <div className="flex flex-col gap-3 rounded-[22px] bg-[#f6f2f7] p-2.5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter orders">{filters.map((item) => <button key={item} role="tab" aria-selected={filter === item} onClick={() => { setFilter(item); setPage(1); setNotice(""); }} className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition sm:px-4 sm:text-xs ${filter === item ? "bg-[#f2ae1e] text-[#493400] shadow-sm" : "bg-white/60 text-[#514736] hover:bg-white"}`}>{item}</button>)}</div>
              <label className="flex h-11 w-full items-center gap-3 rounded-full border border-[#e9e2d8] bg-white px-4 text-[#625644] xl:max-w-[390px]"><Search size={19} className="shrink-0" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search Order ID or Item..." aria-label="Search orders" className="min-w-0 flex-1 bg-transparent text-sm text-[#211e23] outline-none placeholder:text-[#9a929c]" /></label>
            </div>
            </div>

            {notice && <p role="status" className="mb-4 rounded-xl border border-[#f0dfb4] bg-[#fff9e9] px-4 py-3 text-sm text-[#6e5112]">{notice}</p>}
            <div className="space-y-3">{pageOrders.map((order) => <article key={order.id} className="rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-b border-[#eee8e2] pb-3"><strong className="text-sm text-[#211e23]">#{order.id}</strong><span className="text-xs text-[#625644] sm:text-sm">Placed on {order.placed}</span><span className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold ${order.status === "Delivered" ? "bg-[#d8f6e9] text-[#087455]" : order.status === "Shipped" ? "bg-[#f8e8c7] text-[#805900]" : order.status === "Cancelled" ? "bg-[#fde5e5] text-[#a52929]" : "bg-[#e3e7ff] text-[#525d8a]"}`}><span className="h-1.5 w-1.5 rounded-full bg-current" />{order.status}</span></div>
              <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center"><div className="relative h-[68px] w-[68px] shrink-0 overflow-hidden rounded-full bg-[#f7f3f8]"><Image src={order.image} alt={order.title} fill sizes="68px" className="object-cover" /></div><div className="min-w-0 flex-1"><h2 className="mb-0.5 text-base font-semibold tracking-[-0.02em] text-[#211e23] sm:text-lg">{order.title}</h2><p className="mb-0.5 text-xs text-[#625644] sm:text-sm">{order.detail}</p><p className="m-0 text-sm font-bold text-[#805900]">{order.price}</p></div><div className="text-xs sm:min-w-[180px] sm:text-right sm:text-sm"><p className="mb-0.5 text-[#625644]">{order.status === "Delivered" ? "Delivery status" : "Expected Delivery"}</p><p className="m-0 font-semibold text-[#211e23]">{order.delivery}</p></div></div>
              <div className="flex flex-wrap justify-end gap-1.5 border-t border-[#eee8e2] pt-3"><button onClick={() => downloadInvoice(order)} className="inline-flex items-center gap-1.5 rounded-full bg-[#f3eff4] px-3 py-2 text-[11px] font-semibold text-[#211e23] transition hover:bg-[#ebe5ed] sm:text-xs"><FileText size={14} />Download Invoice</button><button onClick={() => setNotice(`Order ${order.id} is ${order.status.toLowerCase()}. ${order.delivery}.`)} className="inline-flex items-center gap-1.5 rounded-full bg-[#f3eff4] px-3 py-2 text-[11px] font-semibold text-[#211e23] transition hover:bg-[#ebe5ed] sm:text-xs"><Truck size={14} />Track Order</button><button onClick={() => setExpandedOrder(expandedOrder === order.id ? "" : order.id)} aria-expanded={expandedOrder === order.id} className="rounded-full bg-[#f2ae1e] px-4 py-2 text-[11px] font-semibold text-[#493400] transition hover:bg-[#e8a514] sm:min-w-[120px] sm:text-xs">{expandedOrder === order.id ? "Hide Details" : "View Details"}</button></div>
              {expandedOrder === order.id && <div className="mt-4 grid gap-3 rounded-2xl bg-[#fbf8fc] p-4 text-sm sm:grid-cols-3"><div><span className="block text-xs text-[#71685c]">Order number</span><strong>{order.id}</strong></div><div><span className="block text-xs text-[#71685c]">Payment</span><strong>Paid · UPI</strong></div><div><span className="block text-xs text-[#71685c]">Delivery address</span><strong>New Delhi, India</strong></div></div>}
            </article>)}
              {!pageOrders.length && <div className="rounded-[28px] bg-white px-6 py-16 text-center shadow-sm"><Search size={24} className="mx-auto mb-3 text-[#9a929c]" /><p className="mb-1 font-semibold text-[#211e23]">No orders found</p><p className="m-0 text-sm text-[#71685c]">Try a different search or order status.</p></div>}
            </div>

            <div className="mt-7 flex flex-col items-center justify-between gap-4 text-sm text-[#625644] sm:flex-row"><p className="m-0">Showing <strong className="text-[#211e23]">{firstItem}–{lastItem}</strong> of <strong className="text-[#211e23]">{visibleOrders.length}</strong> orders</p><div className="flex items-center gap-1.5"><button aria-label="Previous page" disabled={currentPage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="grid h-10 w-10 place-items-center rounded-full bg-[#f1edf2] text-[#514736] disabled:opacity-40"><ChevronLeft size={18} /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} aria-current={currentPage === number ? "page" : undefined} onClick={() => setPage(number)} className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold ${currentPage === number ? "bg-[#f2ae1e] text-[#493400]" : "bg-[#f1edf2] text-[#211e23] hover:bg-[#e8e1e9]"}`}>{number}</button>)}<button aria-label="Next page" disabled={currentPage >= pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="grid h-10 w-10 place-items-center rounded-full bg-[#f1edf2] text-[#514736] disabled:opacity-40"><ChevronRight size={18} /></button></div></div>
          </section>
        </div>
      </div>
    </PageWrapper>
  );
}

const consultationTemplates = [
  { id: "SCH-79300", status: "Upcoming / Scheduled", name: "Shrimati Sunita", specialty: "Numerology Expert & Name Correction Specialist", date: "Tomorrow at 4:30 PM", channel: "Audio Call", price: "₹900", rate: "30 mins audio slot", image: "/images/astrologer-5.svg", action: "Join Call" },
  { id: "CALL-91042", status: "Completed", name: "Pt. Radheshyam Shastri", specialty: "Senior Vedic Astrologer & Horoscope Analyst", date: "Feb 20, 2026, 06:15 PM", channel: "Audio Call", price: "₹525", rate: "₹35/min · 15 mins", image: "/images/astrologer-1.svg", action: "View Summary & Notes" },
  { id: "CHAT-88401", status: "Completed", name: "Acharya Meenakshi", specialty: "Tarot & Relationship Guide", date: "Feb 10, 2026, 08:30 PM", channel: "Live Chat", price: "₹1,000", rate: "₹40/min · 25 mins", image: "/images/astrologer-2.svg", action: "View Transcript" },
  { id: "CALL-85209", status: "Completed", name: "Dr. Arvind Shastri", specialty: "Career & Wealth Expert", date: "Jan 28, 2026, 04:00 PM", channel: "Audio Call", price: "₹1,000", rate: "₹50/min · 20 mins", image: "/images/astrologer-3.svg", action: "View Summary" },
  { id: "CALL-84018", status: "Completed", name: "Yogacharya Rahul", specialty: "Vedic Astrology & Spiritual Wellness", date: "Jan 14, 2026, 07:00 PM", channel: "Audio Call", price: "₹700", rate: "₹35/min · 20 mins", image: "/images/astrologer-4.svg", action: "View Summary" },
  { id: "SCH-78116", status: "Upcoming / Scheduled", name: "Acharya Meenakshi", specialty: "Tarot & Relationship Guide", date: "Friday at 11:00 AM", channel: "Live Chat", price: "₹800", rate: "20 mins chat slot", image: "/images/astrologer-2.svg", action: "Join Chat" },
  { id: "CALL-82102", status: "Cancelled", name: "Pt. Radheshyam Shastri", specialty: "Senior Vedic Astrologer & Horoscope Analyst", date: "Jan 04, 2026, 05:30 PM", channel: "Audio Call", price: "₹0", rate: "Cancelled before the session", image: "/images/astrologer-1.svg", action: "Book Again" },
  { id: "CHAT-80964", status: "Completed", name: "Shri Sunita", specialty: "Numerology & Name Correction", date: "Dec 22, 2025, 01:30 PM", channel: "Live Chat", price: "₹600", rate: "₹40/min · 15 mins", image: "/images/astrologer-5.svg", action: "View Transcript" },
  { id: "CALL-79240", status: "Completed", name: "Dr. Arvind Shastri", specialty: "Career & Wealth Expert", date: "Dec 12, 2025, 06:00 PM", channel: "Audio Call", price: "₹750", rate: "₹50/min · 15 mins", image: "/images/astrologer-3.svg", action: "View Summary" },
  { id: "CHAT-77631", status: "Cancelled", name: "Acharya Meenakshi", specialty: "Tarot & Relationship Guide", date: "Nov 30, 2025, 08:00 PM", channel: "Live Chat", price: "₹0", rate: "Cancelled by customer", image: "/images/astrologer-2.svg", action: "Book Again" },
  { id: "CALL-76522", status: "Completed", name: "Yogacharya Rahul", specialty: "Vedic Astrology & Spiritual Wellness", date: "Nov 18, 2025, 03:15 PM", channel: "Audio Call", price: "₹1,050", rate: "₹35/min · 30 mins", image: "/images/astrologer-4.svg", action: "View Summary" },
  { id: "CALL-75209", status: "Completed", name: "Pt. Radheshyam Shastri", specialty: "Senior Vedic Astrologer & Horoscope Analyst", date: "Nov 02, 2025, 04:30 PM", channel: "Audio Call", price: "₹700", rate: "₹35/min · 20 mins", image: "/images/astrologer-1.svg", action: "View Summary" },
];

const consultationNavItems = [
  { label: "Profile & Details", icon: UserRound, target: "My Profile" },
  { label: "My Kundlis", icon: CalendarDays, target: "My Kundli" },
  { label: "Consultation History", icon: Headset, target: "My Consultations" },
  { label: "My Orders & Puja", icon: ShoppingBag, target: "My Orders" },
  { label: "Wallet Transactions", icon: WalletCards, target: "My Wallet" },
];

function MyConsultationsPage({ onNavigate, onLogout, embedded = false }) {
  const PageWrapper = embedded ? "div" : "main";
  const [filter, setFilter] = useState("All Consultations");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [expandedId, setExpandedId] = useState("");
  const [notice, setNotice] = useState("");
  const filters = ["All Consultations", "Active / Upcoming", "Completed", "Cancelled"];
  const pageSize = 5;
  const visibleConsultations = consultationTemplates.filter((consultation) => {
    const matchesFilter = filter === "All Consultations"
      || (filter === "Active / Upcoming" ? consultation.status === "Upcoming / Scheduled" : consultation.status === filter);
    const matchesSearch = `${consultation.id} ${consultation.name} ${consultation.specialty}`.toLowerCase().includes(query.trim().toLowerCase());
    return matchesFilter && matchesSearch;
  });
  const pageCount = Math.max(1, Math.ceil(visibleConsultations.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageItems = visibleConsultations.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const firstItem = visibleConsultations.length ? (currentPage - 1) * pageSize + 1 : 0;
  const lastItem = Math.min(currentPage * pageSize, visibleConsultations.length);

  function handleAction(consultation) {
    if (consultation.action.startsWith("View")) {
      setExpandedId(expandedId === consultation.id ? "" : consultation.id);
      return;
    }
    if (consultation.action === "Book Again") {
      window.location.assign("/astrologers");
      return;
    }
    setNotice(`${consultation.action} for ${consultation.name} will be available when live booking is connected.`);
  }

  return (
    <PageWrapper className={embedded ? "min-h-0 bg-transparent p-0" : "min-h-screen bg-[#fbf8fc] px-4 pb-12 pt-14 sm:px-6 lg:px-10 lg:pt-16"}>
      <div className={embedded ? "w-full" : "mx-auto w-full max-w-[1560px]"}>
        {!embedded && <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-sm text-[#625644]"><Link href="/" className="text-inherit no-underline hover:text-[#805900]">Home</Link><span aria-hidden="true">›</span><button onClick={() => onNavigate("My Profile")} className="text-[#625644] hover:text-[#805900]">My Account</button><span aria-hidden="true">›</span><span aria-current="page" className="font-semibold text-[#211e23]">Consultations</span></nav>}

        <div className={embedded ? "block" : "grid items-start gap-7 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-10"}>
          {!embedded && <aside className="space-y-5">
            <section className="rounded-[28px] bg-white p-5 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-7"><div className="flex items-center gap-4"><div className="relative h-[76px] w-[76px] shrink-0 overflow-hidden rounded-full bg-[#f6f2f7]"><Image src="/images/astrologer-4.svg" alt="Rahul Sharma" fill sizes="76px" className="object-cover" /></div><div><h2 className="mb-1 text-xl font-bold tracking-[-0.03em] text-[#211e23]">Rahul Sharma</h2><p className="m-0 text-sm text-[#625644]">+91 98765 43210</p></div></div><div className="mt-6 flex items-center justify-between border-t border-[#eee8e2] pt-4 text-sm"><span className="text-[#625644]">Wallet Balance</span><strong className="text-base text-[#805900]">₹1,250.00</strong></div></section>
            <nav aria-label="My account" className="rounded-[28px] bg-white p-2.5 shadow-[0_4px_14px_rgba(39,27,44,0.045)]">{consultationNavItems.map(({ label, icon: Icon, target }) => <button key={label} onClick={() => onNavigate(target)} aria-current={label === "Consultation History" ? "page" : undefined} className={`flex min-h-12 w-full items-center gap-3 rounded-full px-4 py-2.5 text-left text-sm font-medium transition ${label === "Consultation History" ? "bg-[#f2ae1e] text-[#493400] shadow-[0_5px_14px_rgba(242,174,30,0.2)]" : "text-[#514736] hover:bg-[#f8f4f8]"}`}><Icon size={20} /><span>{label}</span></button>)}<div className="mt-2 border-t border-[#eee8e2] pt-2"><button onClick={onLogout} className="flex min-h-12 w-full items-center gap-3 rounded-full px-4 py-2.5 text-sm font-medium text-[#bd2424] hover:bg-red-50"><LogOut size={20} />Logout</button></div></nav>
          </aside>}

          <section className="min-w-0">
            <div className="mb-4 rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5">
              <header className="border-b border-[#eee8e2] pb-3"><h1 className="mb-1 text-3xl font-bold tracking-[-0.045em] text-[#211e23] sm:text-4xl">My Consultations</h1><p className="m-0 text-sm leading-6 text-[#625644] sm:text-base">Track, manage, and view history of all your audio and chat consultations with certified Vedic astrologers.</p></header>
              <div className="flex flex-col gap-3 pt-4 xl:flex-row xl:items-center xl:justify-between"><div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter consultations">{filters.map((item) => <button key={item} role="tab" aria-selected={filter === item} onClick={() => { setFilter(item); setPage(1); setNotice(""); }} className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition sm:px-4 sm:text-xs ${filter === item ? "bg-[#805900] text-white shadow-sm" : "bg-[#f6f2f7] text-[#514736] hover:bg-[#eee8f0]"}`}>{item}</button>)}</div><label className="flex h-10 w-full items-center gap-3 rounded-full bg-[#f6f2f7] px-4 text-[#71685c] xl:max-w-[340px]"><Search size={18} className="shrink-0" /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder="Search astrologer or ID..." aria-label="Search consultations" className="min-w-0 flex-1 bg-transparent text-xs text-[#211e23] outline-none placeholder:text-[#9a929c]" /></label></div>
            </div>

            {notice && <p role="status" className="mb-4 rounded-xl border border-[#f0dfb4] bg-[#fff9e9] px-4 py-3 text-sm text-[#6e5112]">{notice}</p>}
            <div className="space-y-5">{pageItems.map((consultation) => {
              const upcoming = consultation.status === "Upcoming / Scheduled";
              const cancelled = consultation.status === "Cancelled";
              const Icon = consultation.channel === "Live Chat" ? MessageSquare : Phone;
              return <article key={consultation.id} className={`rounded-[24px] border-l-4 bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5 ${upcoming ? "border-l-[#805900]" : "border-l-transparent"}`}>
                <div className="flex flex-wrap items-start gap-2"><div className="flex flex-wrap items-center gap-2"><strong className={`rounded-full px-2.5 py-1 text-xs font-semibold ${upcoming ? "bg-[#fff0ce] text-[#805900]" : "bg-[#f1edf2] text-[#211e23]"}`}>#{consultation.id}</strong><span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${upcoming ? "bg-[#f2ae1e] text-[#493400]" : cancelled ? "bg-[#fde5e5] text-[#a52929]" : "bg-[#f1edf2] text-[#514736]"}`}><span className={`h-1.5 w-1.5 rounded-full ${upcoming ? "bg-[#805900]" : cancelled ? "bg-[#bd2424]" : "bg-[#0ba77a]"}`} />{consultation.status}</span></div><div className="ml-auto text-right"><p className="mb-0 text-lg font-bold text-[#211e23]">{consultation.price}</p><p className="m-0 text-[11px] text-[#625644] sm:text-xs">{consultation.rate}</p></div></div>
                <div className="my-3 flex flex-col gap-3 sm:flex-row sm:items-center"><div className="relative h-[60px] w-[60px] shrink-0 overflow-hidden rounded-full bg-[#f6f2f7]"><Image src={consultation.image} alt={consultation.name} fill sizes="60px" className="object-cover" /></div><div className="min-w-0"><h2 className="mb-0.5 text-base font-bold text-[#211e23] sm:text-lg">{consultation.name}</h2><p className="mb-1.5 text-xs text-[#625644] sm:text-sm">{consultation.specialty}</p><div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#625644] sm:text-sm"><span className="inline-flex items-center gap-1.5"><CalendarDays size={14} className="text-[#805900]" />{consultation.date}</span><span className="inline-flex items-center gap-1.5"><Icon size={14} className="text-[#805900]" />{consultation.channel}</span></div></div></div>
                <div className="flex flex-wrap justify-end gap-2 border-t border-[#eee8e2] pt-3">{upcoming && <button onClick={() => setNotice(`Rescheduling for ${consultation.name} will be available when live booking is connected.`)} className="rounded-full border border-[#e9e2d8] bg-white px-4 py-2 text-xs font-semibold text-[#211e23] hover:border-[#c9b79a]">Reschedule</button>}{!upcoming && !cancelled && <button onClick={() => setExpandedId(expandedId === consultation.id ? "" : consultation.id)} aria-expanded={expandedId === consultation.id} className="rounded-full border border-[#e9e2d8] bg-white px-4 py-2 text-xs font-semibold text-[#211e23] hover:border-[#c9b79a]">{expandedId === consultation.id ? "Hide Notes" : consultation.action}</button>}<button onClick={() => upcoming ? handleAction(consultation) : window.location.assign("/astrologers")} className="inline-flex items-center gap-2 rounded-full bg-[#f2ae1e] px-4 py-2 text-xs font-semibold text-[#493400] shadow-[0_5px_14px_rgba(242,174,30,0.2)] hover:bg-[#e8a514]">{upcoming ? <Phone size={14} /> : null}{upcoming ? consultation.action : "Consult Again"}</button></div>
                {expandedId === consultation.id && <div className="mt-4 rounded-2xl bg-[#fbf8fc] p-4 text-sm leading-6 text-[#514736]"><strong className="text-[#211e23]">Session summary</strong><p className="mb-0 mt-1">Your astrologer discussed current planetary influences, answered your questions, and shared practical guidance for the weeks ahead. Session notes are sample content for this demo.</p></div>}
              </article>;
            })}{!pageItems.length && <div className="rounded-[28px] bg-white px-6 py-16 text-center shadow-sm"><Search size={24} className="mx-auto mb-3 text-[#9a929c]" /><p className="mb-1 font-semibold text-[#211e23]">No consultations found</p><p className="m-0 text-sm text-[#71685c]">Try a different search or session status.</p></div>}</div>

            <div className="mt-6 flex flex-col items-center justify-between gap-4 rounded-[24px] bg-white p-4 text-sm text-[#625644] shadow-[0_4px_14px_rgba(39,27,44,0.04)] sm:flex-row"><p className="m-0">Showing <strong className="text-[#211e23]">{firstItem}–{lastItem}</strong> of <strong className="text-[#211e23]">{visibleConsultations.length}</strong> consultations</p><div className="flex items-center gap-1.5"><button aria-label="Previous page" disabled={currentPage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="grid h-10 w-10 place-items-center rounded-full bg-[#f1edf2] disabled:opacity-40"><ChevronLeft size={18} /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} aria-current={currentPage === number ? "page" : undefined} onClick={() => setPage(number)} className={`grid h-10 w-10 place-items-center rounded-full text-sm font-semibold ${currentPage === number ? "bg-[#805900] text-white" : "bg-[#f1edf2] text-[#211e23] hover:bg-[#e8e1e9]"}`}>{number}</button>)}<button aria-label="Next page" disabled={currentPage >= pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="grid h-10 w-10 place-items-center rounded-full bg-[#f1edf2] disabled:opacity-40"><ChevronRight size={18} /></button></div></div>
          </section>
        </div>
      </div>
    </PageWrapper>
  );
}

const savedItemTemplates = [
  { id: "save-sapphire", kind: "product", label: "Gemstones", title: "Natural Blue Sapphire (Neelam)", detail: "Certified 4.25 Carat Ceylon Blue Sapphire", price: "₹14,500", image: "/images/remedies-1.svg", available: "In Stock", href: "/store/gemstones", categorySlug: "gemstones", variant: "4.25 Carat", badgeText: "Certified Lab Tested" },
  { id: "save-radheshyam", kind: "astrologer", label: "Vedic Astrologer", title: "Pt. Radheshyam Shastri", detail: "Vedic, Nadi, Prashna · 18 Yrs Exp", price: "₹35/min", image: "/images/astrologer-1.svg", available: "Online Now", href: "/astrologers/pt-radheshyam" },
  { id: "save-puja-jaap", kind: "puja", label: "Spiritual Ritual", title: "Maha Mrityunjaya Jaap", detail: "Performed at Kashi Vishwanath Temple", price: "₹2,100", image: "/images/temple-1.svg", available: "Next Slot: Tomorrow, 6:00 AM", href: "/puja" },
  { id: "save-rudraksha", kind: "product", label: "Rudraksha", title: "Original 5 Mukhi Rudraksha", detail: "Lab Certified Premium Java Bead", price: "₹1,250", image: "/images/feature-p1.svg", available: "In Stock", href: "/store/rudraksha", categorySlug: "rudraksha", variant: "Single Bead", badgeText: "Lab Verified" },
  { id: "save-sphatik", kind: "product", label: "Spiritual Accessories", title: "Original Himalayan Sphatik Mala", detail: "Natural Quartz · 8mm Beads", price: "₹1,650", image: "/images/recommend-p2.svg", available: "In Stock", href: "/store/rudraksha", categorySlug: "rudraksha", variant: "Standard", badgeText: "Natural Quartz" },
  { id: "save-yantra", kind: "product", label: "Yantras", title: "Pure Copper Shree Yantra", detail: "3×3 inch · Energized and blessed", price: "₹850", image: "/images/remedies-3.svg", available: "In Stock", href: "/store/yantras", categorySlug: "yantras", variant: "3×3 inch", badgeText: "Energized" },
  { id: "save-emerald", kind: "product", label: "Gemstones", title: "Natural Emerald (Panna)", detail: "Certified 3.50 Ratti gemstone", price: "₹9,800", image: "/images/remedies-4.svg", available: "In Stock", href: "/store/gemstones", categorySlug: "gemstones", variant: "3.50 Ratti", badgeText: "Certified Lab Tested" },
  { id: "save-meenakshi", kind: "astrologer", label: "Tarot Astrologer", title: "Acharya Meenakshi", detail: "Tarot, Relationships · 12 Yrs Exp", price: "₹40/min", image: "/images/astrologer-2.svg", available: "Online Now", href: "/astrologers/acharya-meenakshi" },
  { id: "save-arvind", kind: "astrologer", label: "Vedic Astrologer", title: "Dr. Arvind Shastri", detail: "Career, Wealth · 15 Yrs Exp", price: "₹50/min", image: "/images/astrologer-3.svg", available: "Available Today", href: "/astrologers/dr-arvind-shastri" },
  { id: "save-sunita", kind: "astrologer", label: "Numerology Expert", title: "Shrimati Sunita Devi", detail: "Numerology, Name Correction · 11 Yrs Exp", price: "₹30/min", image: "/images/astrologer-5.svg", available: "Online Now", href: "/astrologers/shrimati-sunita-devi" },
  { id: "save-puja-graha", kind: "puja", label: "Spiritual Ritual", title: "Navagraha Shanti Puja", detail: "Personalized Vedic graha shanti ritual", price: "₹3,500", image: "/images/temple-2.svg", available: "Next Slot: Sunday, 8:00 AM", href: "/puja" },
  { id: "save-gem-ring", kind: "product", label: "Gemstone Jewellery", title: "Blue Sapphire Silver Ring", detail: "Natural Neelam · Sterling Silver", price: "₹16,200", image: "/images/shop-categories-5.svg", available: "In Stock", href: "/store/gemstone-jewellery", categorySlug: "gemstone-jewellery", variant: "Standard", badgeText: "Natural Gemstone" },
];

function SavedItemsPage({ astrologersOnly = false }) {
  const [items, setItems] = useState(savedItemTemplates);
  const [category, setCategory] = useState(astrologersOnly ? "Astrologers" : "All Saved");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [notice, setNotice] = useState("");
  const pageSize = 4;
  const categories = [
    { label: "All Saved", matches: () => true },
    { label: "Products & Gemstones", matches: (item) => item.kind === "product" },
    { label: "Astrologers", matches: (item) => item.kind === "astrologer" },
    { label: "Pujas", matches: (item) => item.kind === "puja" },
  ];
  const filteredItems = items.filter((item) => (astrologersOnly ? item.kind === "astrologer" : category === "All Saved" || categories.find((tab) => tab.label === category)?.matches(item)))
    .filter((item) => `${item.title} ${item.label} ${item.detail}`.toLowerCase().includes(query.trim().toLowerCase()));
  const pageCount = Math.max(1, Math.ceil(filteredItems.length / pageSize));
  const currentPage = Math.min(page, pageCount);
  const pageItems = filteredItems.slice((currentPage - 1) * pageSize, currentPage * pageSize);
  const productCount = items.filter((item) => item.kind === "product").length;
  const astrologerCount = items.filter((item) => item.kind === "astrologer").length;
  const pujaCount = items.filter((item) => item.kind === "puja").length;

  function moveToCart(item) {
    addItemToCart({ title: item.title, categorySlug: item.categorySlug, image: item.image, price: item.price, variant: item.variant, badgeText: item.badgeText });
    setItems((saved) => saved.filter((candidate) => candidate.id !== item.id));
    setNotice(`${item.title} was added to your store cart.`);
  }

  return <div className="space-y-4">
    <section className="flex flex-col gap-5 rounded-[24px] bg-white p-5 shadow-[0_5px_18px_rgba(39,27,44,0.045)] sm:flex-row sm:items-center sm:justify-between sm:p-6"><div><h2 className="mb-1 text-2xl font-bold tracking-[-0.035em] text-[#211e23]">{astrologersOnly ? "Saved Astrologers" : "Saved Items"}</h2><p className="m-0 max-w-3xl text-sm leading-6 text-[#625644]">{astrologersOnly ? "Your preferred astrologers, ready whenever you need guidance." : "Manage your bookmarked products, spiritual items, preferred astrologers, and upcoming pujas."}</p></div><label className="flex h-11 w-full shrink-0 items-center gap-3 rounded-full bg-[#f6f2f7] px-4 text-[#71685c] sm:max-w-[300px]"><Search size={18} /><input value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} placeholder={astrologersOnly ? "Search astrologers..." : "Search saved items..."} aria-label={astrologersOnly ? "Search saved astrologers" : "Search saved items"} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#9a929c]" /></label></section>
    {!astrologersOnly && <div className="flex flex-wrap gap-2" role="tablist" aria-label="Saved item categories">{categories.map((tab) => { const count = tab.label === "All Saved" ? items.length : tab.label === "Products & Gemstones" ? productCount : tab.label === "Astrologers" ? astrologerCount : pujaCount; return <button key={tab.label} role="tab" aria-selected={category === tab.label} onClick={() => { setCategory(tab.label); setPage(1); setNotice(""); }} className={`rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm ${category === tab.label ? "bg-[#211e23] text-white" : "bg-white text-[#514736] hover:bg-[#f6f2f7]"}`}>{tab.label} ({count})</button>; })}</div>}
    {notice && <p role="status" className="rounded-xl border border-[#cde8dc] bg-[#f0fbf5] px-4 py-3 text-sm text-[#176344]">{notice}</p>}
    <div className="grid gap-4 xl:grid-cols-2">{pageItems.map((item) => <article key={item.id} className="flex min-w-0 flex-col rounded-[24px] bg-white p-4 shadow-[0_5px_18px_rgba(39,27,44,0.045)] sm:p-5"><div className="flex min-w-0 flex-1 gap-4"><div className={`relative h-[88px] w-[88px] shrink-0 overflow-hidden ${item.kind === "astrologer" ? "rounded-full" : "rounded-[20px]"} bg-[#f6f2f7]`}><Image src={item.image} alt={item.title} fill sizes="88px" className="object-cover" /></div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${item.kind === "astrologer" ? "bg-[#fbe9bc] text-[#805900]" : item.kind === "puja" ? "bg-[#ffe1d5] text-[#98502c]" : "bg-[#e8ebff] text-[#515a80]"}`}>{item.label}</span><button onClick={() => setItems((saved) => saved.filter((candidate) => candidate.id !== item.id))} aria-label={`Remove ${item.title} from saved items`} className="-mr-1 -mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full text-[#514736] transition hover:bg-[#f6f2f7] hover:text-[#bd2424]"><Heart size={19} fill="currentColor" /></button></div><h3 className="mb-1 mt-2 text-base font-bold leading-snug text-[#211e23] sm:text-lg">{item.title}</h3><p className="m-0 text-xs leading-5 text-[#625644] sm:text-sm">{item.detail}</p></div></div><div className="mt-4 flex flex-wrap items-center justify-between gap-3"><span className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ${item.available.startsWith("In Stock") || item.available === "Online Now" ? "bg-[#e5f8ef] text-[#07845e]" : "bg-[#fff0cd] text-[#805900]"}`}><span className="mr-1">●</span>{item.available}</span><strong className="ml-auto text-xl font-bold text-[#211e23]">{item.price}</strong></div><div className="mt-4 flex gap-2 border-t border-[#eee8e2] pt-3">{item.kind === "product" ? <button onClick={() => moveToCart(item)} className="flex min-w-0 flex-1 items-center justify-center rounded-full bg-[#f2ae1e] px-3 py-2.5 text-center text-xs font-bold text-[#493400] transition hover:bg-[#e8a514] sm:text-sm">Move to Cart</button> : <Link href={item.href} className="flex min-w-0 flex-1 items-center justify-center rounded-full bg-[#f2ae1e] px-3 py-2.5 text-center text-xs font-bold text-[#493400] no-underline transition hover:bg-[#e8a514] sm:text-sm">{item.kind === "puja" ? "Book Now" : "Consult Now"}</Link>}<button onClick={() => setItems((saved) => saved.filter((candidate) => candidate.id !== item.id))} className="rounded-full bg-[#f1edf2] px-4 py-2.5 text-xs font-semibold text-[#211e23] hover:bg-[#e8e1e9] sm:text-sm">Remove</button></div></article>)}</div>
    {!pageItems.length && <div className="rounded-[24px] bg-white px-6 py-12 text-center text-sm text-[#71685c]">{astrologersOnly ? "No saved astrologers match your search." : "No saved items match your search."}</div>}
    <div className="flex flex-col items-center justify-between gap-3 rounded-[22px] bg-white p-3 text-sm text-[#625644] sm:flex-row sm:px-5"><p className="m-0">Showing <strong className="text-[#211e23]">{filteredItems.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filteredItems.length)}</strong> of <strong className="text-[#211e23]">{filteredItems.length}</strong> {astrologersOnly ? "saved astrologers" : "saved items"}</p><div className="flex items-center gap-1"><button aria-label="Previous page" disabled={currentPage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="grid h-9 w-9 place-items-center rounded-full bg-[#f1edf2] disabled:opacity-40"><ChevronLeft size={17} /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} onClick={() => setPage(number)} aria-current={currentPage === number ? "page" : undefined} className={`grid h-9 w-9 place-items-center rounded-full text-xs font-semibold ${currentPage === number ? "bg-[#f2ae1e] text-[#493400]" : "bg-[#f1edf2] text-[#211e23]"}`}>{number}</button>)}<button aria-label="Next page" disabled={currentPage === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="grid h-9 w-9 place-items-center rounded-full bg-[#f1edf2] disabled:opacity-40"><ChevronRight size={17} /></button></div></div>
  </div>;
}

const transactionTemplates = [
  { id: "TXN-9042", type: "Credit (+)", state: "Success", title: "Wallet Recharge (UPI - Google Pay)", date: "Feb 22, 2026, 02:30 PM", amount: "+ ₹1,000", balance: "₹2,500", credit: true },
  { id: "TXN-8991", type: "Debit (-)", state: "Completed", title: "Audio Call Consultation (Pt. Radheshyam Shastri)", date: "Feb 20, 2026, 06:15 PM", amount: "- ₹900", balance: "₹1,500" },
  { id: "TXN-8850", type: "Debit (-)", state: "Completed", title: "Store Purchase (Natural 5 Mukhi Rudraksha)", date: "Feb 18, 2026, 11:10 AM", amount: "- ₹1,250", balance: "₹2,400" },
  { id: "TXN-8610", type: "Debit (-)", state: "Completed", title: "Puja Booking Dakshina (Maha Mrityunjaya Jaap)", date: "Feb 05, 2026, 10:00 AM", amount: "- ₹2,100", balance: "₹1,550" },
  { id: "TXN-8544", type: "Credit (+)", state: "Refunded", title: "Order Refund (Gemstone Purchase)", date: "Jan 29, 2026, 04:20 PM", amount: "+ ₹750", balance: "₹3,650", credit: true },
];

const allTransactions = Array.from({ length: 24 }, (_, index) => {
  const transaction = transactionTemplates[index % transactionTemplates.length];
  return { ...transaction, id: `TXN-${9042 - index * 37}`, date: index < 5 ? transaction.date : `${["Jan", "Dec", "Nov", "Oct"][index % 4]} ${String(24 - index).padStart(2, "0")}, 2025, 11:30 AM` };
});

function WalletTransactionsPage() {
  const balance = useStoreWalletBalance();
  const [transactions, setTransactions] = useState(allTransactions);
  const [page, setPage] = useState(1);
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState(1000);
  const [notice, setNotice] = useState("");
  const pageSize = 5;
  const pageCount = Math.ceil(transactions.length / pageSize);
  const pageTransactions = transactions.slice((page - 1) * pageSize, page * pageSize);

  function rechargeWallet(event) {
    event.preventDefault();
    const amount = Number(rechargeAmount);
    if (!amount || amount < 100) return;
    const nextBalance = balance + amount;
    const transaction = {
      id: `TXN-${Math.floor(1000 + Math.random() * 9000)}`,
      type: "Credit (+)", state: "Success", title: "Wallet Recharge (Demo Payment)",
      date: "Just now", amount: `+ ₹${amount.toLocaleString("en-IN")}`,
      balance: `₹${nextBalance.toLocaleString("en-IN")}`, credit: true,
    };
    setStoreWalletBalance(nextBalance);
    setTransactions((current) => [transaction, ...current]);
    setPage(1);
    setRechargeOpen(false);
    setNotice(`₹${amount.toLocaleString("en-IN")} demo credit added to your wallet.`);
  }

  function downloadReceipt(transaction) {
    const content = `AstroMul Wallet Receipt\nTransaction: ${transaction.id}\nDescription: ${transaction.title}\nAmount: ${transaction.amount}\nStatus: ${transaction.state}\nDate: ${transaction.date}`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `receipt-${transaction.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return <div className="space-y-4">
    <section className="space-y-4 rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5">
    <header className="border-b border-[#eee8e2] pb-4"><h2 className="mb-1 text-2xl font-bold tracking-[-0.035em] text-[#211e23] sm:text-3xl">My Wallet &amp; Transactions</h2><p className="m-0 text-sm text-[#625644]">Manage your wallet balance, view transaction history, and check refund credits.</p></header>
    <div className="rounded-[20px] bg-gradient-to-br from-white via-[#fffdf9] to-[#ffedca] p-4 sm:p-5"><div className="flex flex-wrap items-center justify-between gap-5"><div><p className="mb-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#625644]">Current Wallet Balance</p><div className="flex flex-wrap items-baseline gap-3"><strong className="text-4xl font-bold tracking-[-0.05em] text-[#211e23] sm:text-5xl">₹{balance.toLocaleString("en-IN")}</strong><span className="inline-flex items-center gap-1 text-sm font-semibold text-[#0b9c71]"><TrendingUp size={16} />Active</span></div></div><button onClick={() => setRechargeOpen(true)} className="inline-flex items-center gap-2 rounded-full bg-[#f2ae1e] px-5 py-3 text-sm font-bold text-[#493400] shadow-[0_5px_14px_rgba(242,174,30,0.2)] hover:bg-[#e8a514]"><PlusCircle size={19} />Recharge Wallet</button></div><div className="mt-4 flex items-start gap-2 border-t border-[#e9e2d8] pt-3 text-xs leading-5 text-[#625644] sm:text-sm"><ShieldCheck size={17} className="mt-0.5 shrink-0 text-[#805900]" /><p className="m-0">Wallet balance can be used for consultations, puja bookings, and store purchases.</p></div></div>
    </section>
    {notice && <p role="status" className="rounded-xl border border-[#cde8dc] bg-[#f0fbf5] px-4 py-3 text-sm text-[#176344]">{notice}</p>}
    <section className="rounded-[24px] bg-white p-4 shadow-[0_5px_18px_rgba(39,27,44,0.045)] sm:p-5"><div className="mb-4 flex flex-wrap items-end justify-between gap-2"><div><h3 className="m-0 text-lg font-bold text-[#211e23]">Transaction History</h3><p className="mb-0 mt-1 text-xs text-[#71685c]">Your recent wallet activity</p></div><span className="text-xs text-[#71685c]">{transactions.length} transactions</span></div><div className="space-y-2.5">{pageTransactions.map((transaction) => <article key={`${transaction.id}-${transaction.title}`} className="flex flex-wrap items-center gap-3 rounded-[20px] bg-[#faf7fb] p-3 sm:gap-4 sm:px-4 sm:py-3.5"><span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${transaction.credit ? "bg-[#e2f6ee] text-[#07845e]" : "bg-[#fff0d3] text-[#805900]"}`}>{transaction.credit ? <ArrowDown size={20} /> : <ArrowUp size={20} />}</span><div className="min-w-0 flex-1"><div className="mb-1 flex flex-wrap items-center gap-1.5"><span className="text-[11px] font-bold tracking-wide text-[#514736]">#{transaction.id}</span><span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${transaction.credit ? "bg-[#dff2e9] text-[#07845e]" : "bg-[#e3e7ff] text-[#525d8a]"}`}>{transaction.type}</span><span className="rounded-full bg-[#f1edf2] px-2 py-0.5 text-[10px] font-semibold text-[#514736]">{transaction.state}</span></div><h4 className="mb-0.5 text-sm font-semibold leading-snug text-[#211e23]">{transaction.title}</h4><p className="m-0 text-[11px] text-[#71685c]">{transaction.date}</p></div><div className="ml-auto min-w-[105px] text-right"><strong className={`block text-base ${transaction.credit ? "text-[#07966b]" : "text-[#211e23]"}`}>{transaction.amount}</strong><span className="text-[10px] text-[#71685c]">Balance: {transaction.balance}</span></div><button onClick={() => downloadReceipt(transaction)} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#211e23] shadow-sm hover:bg-[#f1edf2]"><Download size={14} />Receipt</button></article>)}</div><div className="mt-4 flex flex-col items-center justify-between gap-3 border-t border-[#eee8e2] pt-4 text-xs text-[#625644] sm:flex-row"><p className="m-0">Showing {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, transactions.length)} of {transactions.length} transactions</p><div className="flex items-center gap-1">{Array.from({ length: pageCount }, (_, index) => index + 1).slice(0, 5).map((number) => <button key={number} onClick={() => setPage(number)} aria-current={page === number ? "page" : undefined} className={`grid h-8 w-8 place-items-center rounded-full text-xs font-semibold ${page === number ? "bg-[#f2ae1e] text-[#493400]" : "bg-[#f1edf2] text-[#211e23]"}`}>{number}</button>)}</div></div></section>
    {rechargeOpen && <div className="fixed inset-0 z-[70] grid place-items-center bg-[#211e23]/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setRechargeOpen(false); }}><form role="dialog" aria-modal="true" aria-labelledby="wallet-recharge-title" onSubmit={rechargeWallet} className="w-full max-w-md rounded-[24px] bg-white p-5 shadow-2xl sm:p-6"><div className="mb-4 flex items-start justify-between"><div><h3 id="wallet-recharge-title" className="m-0 text-xl font-bold text-[#211e23]">Recharge your wallet</h3><p className="mb-0 mt-1 text-sm text-[#71685c]">Choose a demo amount to add.</p></div><button type="button" onClick={() => setRechargeOpen(false)} aria-label="Close" className="rounded-full bg-[#f6f2f7] px-3 py-1 text-sm">×</button></div><div className="mb-4 grid grid-cols-3 gap-2">{[500, 1000, 2000].map((amount) => <button key={amount} type="button" onClick={() => setRechargeAmount(amount)} className={`rounded-xl border px-3 py-2.5 text-sm font-semibold ${rechargeAmount === amount ? "border-[#f2ae1e] bg-[#fff8e8] text-[#805900]" : "border-[#e9e2ee] text-[#514736]"}`}>₹{amount.toLocaleString("en-IN")}</button>)}</div><label className="block text-xs font-semibold text-[#514736]">Amount (₹)<input type="number" min="100" step="100" value={rechargeAmount} onChange={(event) => setRechargeAmount(event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-[#e9e2ee] px-3 text-sm outline-none focus:border-[#c99720]" /></label><button type="submit" className="mt-5 w-full rounded-full bg-[#f2ae1e] px-5 py-3 text-sm font-bold text-[#493400]">Continue with demo recharge</button><p className="mb-0 mt-3 text-center text-[11px] text-[#8b7b67]">Demo only. No payment will be processed.</p></form></div>}
  </div>;
}

const samplePujaBookings = [
  { id: "PUJ-24018", name: "Maha Mrityunjaya Jaap", temple: "Kashi Vishwanath Temple, Varanasi", date: "Tomorrow, 6:00 AM", mode: "Sankalp on your behalf", amount: "₹2,100", status: "Upcoming", image: "/images/temple-1.svg" },
  { id: "PUJ-23872", name: "Satyanarayan Puja", temple: "Performed at home by a verified priest", date: "18 Feb 2026", mode: "Home puja", amount: "₹1,500", status: "Completed", image: "/images/temple-2.svg" },
  { id: "PUJ-23541", name: "Navagraha Shanti Puja", temple: "Trimbakeshwar Temple, Nashik", date: "05 Jan 2026", mode: "Sankalp on your behalf", amount: "₹3,500", status: "Completed", image: "/images/temple-3.svg" },
  { id: "PUJ-23109", name: "Ganesh Puja", temple: "Online guided puja", date: "12 Dec 2025", mode: "Live video session", amount: "₹900", status: "Cancelled", image: "/images/temple-1.svg" },
];

function PujaBookingsPage() {
  const [filter, setFilter] = useState("All Bookings");
  const [query, setQuery] = useState("");
  const filters = ["All Bookings", "Upcoming", "Completed", "Cancelled"];
  const filtered = samplePujaBookings.filter((booking) => (filter === "All Bookings" || booking.status === filter) && `${booking.id} ${booking.name} ${booking.temple}`.toLowerCase().includes(query.toLowerCase()));
  const statusClass = { Upcoming: "bg-[#fff0cd] text-[#805900]", Completed: "bg-[#dff2e9] text-[#07845e]", Cancelled: "bg-[#fce8e8] text-[#b42323]" };

  return <div className="space-y-4">
    <section className="rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5">
      <header className="border-b border-[#eee8e2] pb-4"><h2 className="mb-1 text-2xl font-bold tracking-[-0.035em] text-[#211e23] sm:text-3xl">My Puja Bookings</h2><p className="m-0 text-sm text-[#625644]">Track your rituals, booking details, and upcoming puja schedules.</p></header>
      <div className="mt-4 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap gap-1.5" aria-label="Filter puja bookings">{filters.map((item) => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-full px-4 py-2 text-xs font-semibold transition ${filter === item ? "bg-[#805900] text-white" : "bg-[#f6f2f7] text-[#514736] hover:bg-[#eee8f0]"}`}>{item}</button>)}</div>
        <label className="flex h-10 w-full items-center gap-2 rounded-full bg-[#f6f2f7] px-3 text-[#71685c] xl:max-w-[270px]"><Search size={16} /><span className="sr-only">Search puja bookings</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search puja or booking ID..." className="min-w-0 flex-1 bg-transparent text-xs text-[#211e23] outline-none placeholder:text-[#96909a]" /></label>
      </div>
    </section>
    <section className="space-y-3" aria-label="Puja booking list">{filtered.length ? filtered.map((booking) => <article key={booking.id} className={`rounded-[24px] border-l-4 bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5 ${booking.status === "Upcoming" ? "border-[#805900]" : "border-transparent"}`}>
      <div className="flex flex-wrap items-center gap-2"><span className="rounded-full bg-[#fff0cd] px-3 py-1 text-xs font-bold text-[#805900]">#{booking.id}</span><span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusClass[booking.status]}`}>{booking.status}</span><span className="ml-auto text-sm font-bold text-[#211e23]">{booking.amount}</span></div>
      <div className="mt-4 flex flex-wrap items-center gap-3"><div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-2xl bg-[#f7f3f8]"><Image src={booking.image} alt="" fill sizes="56px" className="object-cover" /></div><div className="min-w-[180px] flex-1"><h3 className="m-0 text-base font-bold text-[#211e23]">{booking.name}</h3><p className="mb-1 mt-0.5 text-xs text-[#625644]">{booking.temple}</p><div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#625644]"><span className="inline-flex items-center gap-1"><CalendarDays size={13} className="text-[#805900]" />{booking.date}</span><span>{booking.mode}</span></div></div></div>
      <div className="mt-4 flex flex-wrap justify-end gap-2 border-t border-[#eee8e2] pt-3">{booking.status === "Upcoming" && <><button type="button" onClick={() => window.alert(`Rescheduling for ${booking.id} is available through support in this demo.`)} className="rounded-full border border-[#e9e2d8] bg-white px-4 py-2 text-xs font-semibold text-[#211e23] hover:border-[#d6aa48]">Reschedule</button><button type="button" onClick={() => window.alert(`Your ${booking.name} details are ready.`)} className="rounded-full bg-[#f2ae1e] px-4 py-2 text-xs font-bold text-[#493400] hover:bg-[#e8a514]">View Booking</button></>}{booking.status === "Completed" && <button type="button" onClick={() => window.alert(`Receipt for ${booking.id} is available in this demo.`)} className="inline-flex items-center gap-1.5 rounded-full bg-[#f6f2f7] px-4 py-2 text-xs font-semibold text-[#211e23]"><Download size={14} />Download Receipt</button>}</div>
    </article>) : <div className="rounded-[24px] bg-white p-10 text-center text-sm text-[#625644]">No puja bookings match your search.</div>}</section>
    <p className="m-0 rounded-2xl bg-[#f6f2f7] px-4 py-3 text-xs text-[#625644]">Showing {filtered.length} of {samplePujaBookings.length} sample bookings</p>
  </div>;
}

const sampleKundliReports = [
  { id: "KND-10084", title: "Janam Kundli Report", subject: "Rahul Sharma", details: "Birth chart, planetary positions, and house analysis", created: "22 Feb 2026", format: "36-page report", image: "/images/astrologer-4.svg" },
  { id: "KND-10031", title: "Kundli Matching Report", subject: "Rahul Sharma & Priya Sharma", details: "Guna Milan, Manglik analysis, and compatibility insights", created: "14 Jan 2026", format: "18-page report", image: "/images/astrologer-2.svg" },
  { id: "KND-09872", title: "Career & Finance Reading", subject: "Rahul Sharma", details: "Career outlook, wealth yogas, and upcoming transits", created: "08 Dec 2025", format: "12-page report", image: "/images/astrologer-1.svg" },
];

function KundliReportsPage() {
  const [notice, setNotice] = useState("");
  function downloadReport(report) {
    const content = `AstroMul — ${report.title}\nReport ID: ${report.id}\nPrepared for: ${report.subject}\nCreated: ${report.created}\n\n${report.details}\n\nSample report for dashboard preview.`;
    const url = URL.createObjectURL(new Blob([content], { type: "text/plain;charset=utf-8" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${report.id.toLowerCase()}-report.txt`;
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Sample report downloaded as a text file.");
  }
  return <div className="space-y-4">
    <section className="rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5"><header className="flex flex-wrap items-end justify-between gap-3 border-b border-[#eee8e2] pb-4"><div><h2 className="mb-1 text-2xl font-bold tracking-[-0.035em] text-[#211e23] sm:text-3xl">My Kundli Reports</h2><p className="m-0 text-sm text-[#625644]">View and download your saved birth charts and astrology reports.</p></div><span className="rounded-full bg-[#fff0cd] px-3 py-1.5 text-xs font-semibold text-[#805900]">{sampleKundliReports.length} reports</span></header></section>
    {notice && <p role="status" className="rounded-xl bg-[#effaf4] px-4 py-3 text-sm text-[#176344]">{notice}</p>}
    <div className="grid gap-3 xl:grid-cols-2">{sampleKundliReports.map((report) => <article key={report.id} className="rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5"><div className="flex gap-3"><div className="relative grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-2xl bg-[#fff0cd]"><Image src={report.image} alt="" fill sizes="48px" className="object-cover opacity-25" /><BookOpen size={21} className="relative z-10 text-[#805900]" /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="m-0 text-base font-bold text-[#211e23]">{report.title}</h3><span className="rounded-full bg-[#dff2e9] px-2.5 py-1 text-[10px] font-semibold text-[#07845e]">Ready</span></div><p className="mb-1 mt-1 text-xs text-[#625644]">For {report.subject}</p><p className="m-0 text-xs leading-5 text-[#71685c]">{report.details}</p></div></div><div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#eee8e2] pt-3 text-xs text-[#625644]"><span>{report.id} · {report.created} · {report.format}</span><button type="button" onClick={() => downloadReport(report)} className="inline-flex items-center gap-1.5 rounded-full bg-[#f2ae1e] px-4 py-2 font-bold text-[#493400] hover:bg-[#e8a514]"><Download size={14} />Download Report</button></div></article>)}</div>
    <p className="m-0 rounded-2xl bg-[#f6f2f7] px-4 py-3 text-xs text-[#625644]">Sample Kundli records are shown for preview. Download creates a sample text summary.</p>
  </div>;
}

const defaultAccountPreferences = { push: true, sms: true, reminders: true, twoFactor: false, language: "English" };

function PreferenceToggle({ title, description, checked, onChange }) {
  return <div className="flex items-center justify-between gap-4 rounded-[18px] bg-[#f7f3f8] px-4 py-4 sm:px-5"><div className="min-w-0"><h4 className="m-0 text-sm font-semibold text-[#211e23]">{title}</h4><p className="mb-0 mt-0.5 text-xs leading-5 text-[#625644]">{description}</p></div><button type="button" role="switch" aria-checked={checked} aria-label={title} onClick={() => onChange(!checked)} className={`relative h-7 w-12 shrink-0 rounded-full transition ${checked ? "bg-[#805900]" : "bg-[#dedbe0]"}`}><span className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-all ${checked ? "left-6" : "left-1"}`} /></button></div>;
}

function SettingsGroup({ icon: Icon, title, description, children }) {
  return <section className="rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5"><header className="mb-4 flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#fff0cd] text-[#805900]"><Icon size={19} /></span><div><h3 className="m-0 text-lg font-bold text-[#211e23]">{title}</h3><p className="mb-0 mt-0.5 text-xs text-[#625644]">{description}</p></div></header><div className="space-y-2.5">{children}</div></section>;
}

function AccountSettingsPage() {
  const [preferences, setPreferences] = useState(defaultAccountPreferences);
  const [savedPreferences, setSavedPreferences] = useState(defaultAccountPreferences);
  const [notice, setNotice] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem("astromul-account-preferences");
      if (stored) {
        const parsed = { ...defaultAccountPreferences, ...JSON.parse(stored) };
        setPreferences(parsed);
        setSavedPreferences(parsed);
      }
    } catch {
      // Preferences remain usable with defaults if browser storage is unavailable.
    }
  }, []);

  function updatePreference(key, value) {
    setPreferences((current) => ({ ...current, [key]: value }));
    setNotice("");
  }
  function saveSettings() {
    try { window.localStorage.setItem("astromul-account-preferences", JSON.stringify(preferences)); } catch { /* Keep the current session settings even if storage is unavailable. */ }
    setSavedPreferences(preferences);
    setNotice("Your preferences have been saved.");
  }
  function cancelSettings() {
    setPreferences(savedPreferences);
    setNotice("");
  }

  return <div className="space-y-4">
    <section className="rounded-[24px] bg-white p-4 shadow-[0_4px_14px_rgba(39,27,44,0.045)] sm:p-5"><h2 className="mb-1 text-2xl font-bold tracking-[-0.035em] text-[#211e23] sm:text-3xl">Settings &amp; Preferences</h2><p className="m-0 text-sm text-[#625644]">Manage your account preferences, notifications, security, and language settings.</p></section>
    <SettingsGroup icon={Bell} title="Notification Preferences" description="Choose how you want to receive updates and alerts">
      <PreferenceToggle title="Push Notifications" description="Receive instant alerts for live astrologer availability and chat requests." checked={preferences.push} onChange={(value) => updatePreference("push", value)} />
      <PreferenceToggle title="SMS Updates" description="Get order confirmations, appointment reminders, and wallet receipts via SMS." checked={preferences.sms} onChange={(value) => updatePreference("sms", value)} />
      <PreferenceToggle title="Astrologer Reminders" description="Weekly planetary transits, festival puja schedules, and booking alerts." checked={preferences.reminders} onChange={(value) => updatePreference("reminders", value)} />
    </SettingsGroup>
    <SettingsGroup icon={ShieldCheck} title="Security & Privacy" description="Protect your account access and personal consultation records">
      <PreferenceToggle title="Two-Factor Authentication (2FA)" description="Send a secure OTP to your phone number during new logins." checked={preferences.twoFactor} onChange={(value) => updatePreference("twoFactor", value)} />
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-[18px] bg-[#fff8f8] px-4 py-4 sm:px-5"><div><h4 className="m-0 text-sm font-semibold text-[#a20c17]">Delete Account</h4><p className="mb-0 mt-0.5 text-xs text-[#625644]">Permanently remove your account, wallet balance, and data from AstroMul.</p></div><button type="button" onClick={() => setConfirmDelete(true)} className="inline-flex items-center gap-2 rounded-full bg-[#bd2025] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#a20c17]"><Trash2 size={14} />Delete Account</button></div>
    </SettingsGroup>
    <SettingsGroup icon={Languages} title="Language & Region" description="Choose the language used for account messages and notifications">
      <label className="block text-xs font-semibold text-[#514736]">Preferred language<select value={preferences.language} onChange={(event) => updatePreference("language", event.target.value)} className="mt-1.5 h-11 w-full rounded-xl border border-[#e9e2ee] bg-white px-3 text-sm text-[#211e23] outline-none focus:border-[#c99720] sm:max-w-sm"><option>English</option><option>हिन्दी</option><option>বাংলা</option><option>தமிழ்</option></select></label>
    </SettingsGroup>
    <SettingsGroup icon={HelpCircle} title="Support &amp; About" description="Policies, legal details, and help center">
      <div className="grid gap-2 sm:grid-cols-3">{["Help & Support", "Terms of Service", "Privacy Policy"].map((label) => <button key={label} type="button" onClick={() => setNotice(`${label} information is available through AstroMul support.`)} className="flex items-center justify-between rounded-[16px] bg-[#f7f3f8] px-4 py-3 text-left text-sm font-semibold text-[#211e23] hover:bg-[#f1ebf2]">{label}<ArrowRight size={17} className="text-[#625644]" /></button>)}</div>
    </SettingsGroup>
    {notice && <p role="status" className="rounded-xl bg-[#effaf4] px-4 py-3 text-sm text-[#176344]">{notice}</p>}
    <div className="flex flex-wrap justify-end gap-2"><button type="button" onClick={cancelSettings} className="rounded-full bg-[#eeeaf0] px-5 py-2.5 text-sm font-semibold text-[#211e23] hover:bg-[#e5dfe7]">Cancel</button><button type="button" onClick={saveSettings} className="rounded-full bg-[#f2ae1e] px-6 py-2.5 text-sm font-bold text-[#493400] shadow-[0_5px_14px_rgba(242,174,30,0.2)] hover:bg-[#e8a514]">Save Changes</button></div>
    {confirmDelete && <div className="fixed inset-0 z-[70] grid place-items-center bg-[#211e23]/45 p-4" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setConfirmDelete(false); }}><section role="dialog" aria-modal="true" aria-labelledby="delete-account-title" className="w-full max-w-md rounded-[24px] bg-white p-5 shadow-2xl sm:p-6"><h3 id="delete-account-title" className="m-0 text-lg font-bold text-[#211e23]">Account deletion is unavailable in this demo</h3><p className="mb-0 mt-2 text-sm leading-6 text-[#625644]">No account or data has been removed. Contact support if you need help with account access.</p><div className="mt-5 flex justify-end"><button type="button" onClick={() => setConfirmDelete(false)} className="rounded-full bg-[#f2ae1e] px-5 py-2.5 text-sm font-bold text-[#493400]">Got it</button></div></section></div>}
  </div>;
}
