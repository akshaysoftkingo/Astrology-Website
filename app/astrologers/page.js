"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import {
  BadgeCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleCheck,
  LockKeyhole,
  RefreshCcw,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";

import {
  directoryAstrologers as consultants,
  directorySpecialties as specialties,
  directoryFilterOptions as filterOptions,
} from "@/data/astrologers/directory";
import ConsultantCard from "../../components/astrologers/ConsultantCard";

import "./astrologers.css";

export default function AstrologersPage() {
  const [query, setQuery] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState(specialties[0]);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  const visible = useMemo(() => {
    let list = consultants.filter((person) => {
      const searchMatches =
        `${person.name} ${person.specialty} ${person.languages}`
          .toLowerCase()
          .includes(query.toLowerCase());
      const spec = activeSpecialty.toLowerCase();
      const categoryMatches =
        activeSpecialty === specialties[0] ||
        (spec.includes("love")
          ? /relationship|tarot/i.test(person.specialty)
          : spec.includes("career")
            ? /career|wealth/i.test(person.specialty)
            : spec.includes("vedic")
              ? /vedic|kundli|vastu/i.test(person.specialty)
              : spec.includes("tarot")
                ? /tarot/i.test(person.specialty)
                : person.specialty.toLowerCase().includes(spec.split(" ")[0]));
      const f = filters;
      return (
        searchMatches &&
        categoryMatches &&
        (!f.Language ||
          f.Language === "All Languages" ||
          person.languages.includes(f.Language)) &&
        (!f.Experience ||
          f.Experience === "All Experience" ||
          person.experience >= Number.parseInt(f.Experience)) &&
        (!f.Rating ||
          f.Rating === "All Ratings" ||
          person.rating >= Number.parseFloat(f.Rating)) &&
        (!f.Availability ||
          f.Availability === "All Status" ||
          person.online === (f.Availability === "Online")) &&
        (!f.Expertise ||
          f.Expertise === "All Specialties" ||
          person.specialty.toLowerCase().includes(f.Expertise.toLowerCase())) &&
        (!f.Type ||
          f.Type === "All Types" ||
          person.specialty.toLowerCase().includes(f.Type.toLowerCase()))
      );
    });
    if (filters["Sort By"] === "Top Rated")
      list.sort((a, b) => b.rating - a.rating);
    if (filters["Sort By"] === "Most Experienced")
      list.sort((a, b) => b.experience - a.experience);
    if (filters["Sort By"] === "Price: Low to High")
      list.sort((a, b) => a.rate - b.rate);
    return list;
  }, [query, activeSpecialty, filters]);

  const activeCount =
    Object.entries(filters).filter(
      ([key, value]) => value && value !== filterOptions[key]?.[0],
    ).length +
    (query ? 1 : 0) +
    (activeSpecialty !== specialties[0] ? 1 : 0);
  const resetFilters = () => {
    setFilters({});
    setQuery("");
    setActiveSpecialty(specialties[0]);
    setPage(1);
  };

  return (
    <main className="directory-page w-full m-0 px-[max(40px,calc((100vw-1560px)/2))] max-[1100px]:px-6 max-[760px]:px-[18px] pt-12 max-[1100px]:pt-8 max-[760px]:pt-6 pb-[42px] bg-white text-[#211e23] border-b border-[#d5c4ad4d]">
      <nav
        className="page-breadcrumb directory-breadcrumb flex items-center gap-[5px] mb-6 text-[#8b7b67] text-[13px]"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="text-[#504534]">
          Home
        </Link>
        <ChevronRight size={14} aria-hidden="true" className="text-[#a89d8f]" />
        <strong className="text-[#1b1b1e] font-semibold">
          Talk to Astrologer
        </strong>
      </nav>
      <header className="directory-heading relative mb-[30px]">
        <div className="directory-title-line flex items-center gap-4 flex-wrap">
          <h1 className="page-title m-0 text-[40px] leading-[1.12] tracking-[-2px] font-bold">
            Talk to Astrologers
          </h1>
          <span className="available-count inline-flex items-center gap-[9px] rounded-full bg-[#ffdea966] px-[14px] py-2 text-[#312200] text-sm font-[650] whitespace-nowrap">
            <i className="inline-block w-[9px] h-[9px] rounded-full bg-[#10b981]" />
            540+ Astrologers Available
          </span>
        </div>
        <div className="trust-pills absolute right-0 top-1 flex gap-[10px]">
          <span className="inline-flex items-center gap-[9px] rounded-full bg-[#f6f2f7] px-[14px] py-2 text-[#504534] text-sm font-medium whitespace-nowrap">
            <BadgeCheck
              size={22}
              className="trust-verified-badge text-[#906500] fill-[#906500] stroke-white"
            />
            100% Verified Profiles
          </span>
          <span className="inline-flex items-center gap-[9px] rounded-full bg-[#f6f2f7] px-[14px] py-2 text-[#504534] text-sm font-medium whitespace-nowrap">
            <LockKeyhole size={17} className="text-[#906500]" />
            Private &amp; Confidential
          </span>
        </div>
        <p className="page-description max-w-[1020px] mt-[13px]">
          Connect with verified Vedic astrologers, tarot readers, and
          numerologists for instant guidance via text chat or direct audio call.
          Select an expert below to begin your consultation.
        </p>
      </header>

      <section
        className="directory-filters p-5 bg-white"
        aria-label="Find astrologers"
      >
        <label className="directory-search flex items-center gap-[13px] h-[50px] px-[17px] rounded-full bg-[#f6f2f7] text-[#8b7b67]">
          <Search size={19} />
          <input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search by astrologer name or expertise (e.g. Career, Kundli, Vedic)..."
            className="min-w-0 w-full border-0 outline-0 bg-transparent text-[#211e23] text-[15px] placeholder:text-[#8b7b67]"
          />
        </label>
        <div className="directory-filter-grid grid grid-cols-7 gap-[10px] mt-4">
          {Object.entries(filterOptions).map(([name, options]) => (
            <label className="directory-select min-w-0" key={name}>
              <span className="block mb-[5px] ml-[5px] text-[#827561] text-[11px] font-semibold tracking-[0.045em] uppercase">
                {name}
              </span>
              <div className="relative">
                <select
                  value={filters[name] || options[0]}
                  onChange={(event) => {
                    setFilters({ ...filters, [name]: event.target.value });
                    setPage(1);
                  }}
                  className="w-full h-[39px] appearance-none border-0 outline-0 rounded-full bg-[#f6f2f7] px-[13px] pr-[29px] text-[#1b1b1e] text-[13px] cursor-pointer font-medium"
                >
                  {options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
                <ChevronDown
                  size={16}
                  className="absolute top-3 right-[11px] text-[#827561] pointer-events-none"
                />
              </div>
            </label>
          ))}
        </div>
        <div className="filter-summary flex items-center justify-between gap-3 mt-[17px] text-[#827561] text-[13px]">
          <span>
            Active Filters:{" "}
            <b className="ml-[7px] rounded-[30px] px-3 py-[3px] bg-[#eee9ef] text-[#211e23] font-semibold">
              {activeCount ? activeCount : "None"}
            </b>
          </span>
          <button
            onClick={resetFilters}
            className="inline-flex items-center gap-[5px] border-0 bg-transparent text-[#805900] font-[650] cursor-pointer"
          >
            <RefreshCcw size={16} />
            Reset all filters
          </button>
        </div>
      </section>

      <nav
        className="specialty-tabs flex gap-[14px] overflow-x-auto py-6 pb-3 scrollbar-thin"
        aria-label="Astrologer specialties"
      >
        {specialties.map((item) => (
          <button
            key={item}
            className={`flex-none border-0 rounded-full px-[18px] py-[10px] text-sm cursor-pointer ${activeSpecialty === item ? "bg-[#211e23] text-white font-semibold selected" : "bg-[#f6f2f7] text-[#504534] font-medium"}`}
            onClick={() => {
              setActiveSpecialty(item);
              setPage(1);
            }}
          >
            {item}
          </button>
        ))}
      </nav>
      <div className="directory-results flex items-center justify-between gap-3 mx-1 mb-[19px] mt-[2px] text-[#504534] text-sm">
        <span>
          Showing {visible.length ? (page - 1) * 8 + 1 : 0}–
          {Math.min(page * 8, visible.length)} of {visible.length} verified
          consultants
        </span>
        <strong className="inline-flex items-center gap-[6px] text-[#906500] text-[15px] font-[650]">
          <Zap size={17} fill="currentColor" className="text-[#f2ae1e]" />
          Avg. Response Time: &lt; 60 seconds
        </strong>
      </div>
      {visible.length ? (
        <div className="directory-grid grid grid-cols-4 gap-4">
          {visible.slice((page - 1) * 8, page * 8).map((person, index) => (
            <ConsultantCard key={`${person.name}-${index}`} person={person} />
          ))}
        </div>
      ) : (
        <div className="directory-empty grid justify-items-center px-5 py-[50px] border border-[#f0ebf0] bg-white text-[#71685c] text-center">
          <Search size={28} />
          <h2 className="mt-3 text-[#211e23]">No astrologers found</h2>
          <p className="mt-[5px] mb-[15px]">
            Try changing your search or filters to see more consultants.
          </p>
          <button
            onClick={resetFilters}
            className="border-0 rounded-[99px] bg-[#f2ae1e] px-[17px] py-[9px] font-[650] cursor-pointer"
          >
            Clear filters
          </button>
        </div>
      )}
      <div className="directory-pagination flex items-center justify-between gap-[18px] px-0 py-[29px] text-[#504534] text-sm">
        <span>
          Showing {visible.length ? (page - 1) * 8 + 1 : 0}–
          {Math.min(page * 8, visible.length)} of {visible.length} astrologers
        </span>
        <div className="flex items-center gap-[6px]">
          <button
            disabled={page === 1}
            onClick={() => setPage(Math.max(1, page - 1))}
            className="min-w-[38px] h-[38px] border-0 rounded-full bg-[#f6f2f7] px-[13px] py-0 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <div className="flex items-center gap-1 text-[#1B1B1E]">
              <ChevronLeft size={15} className="mt-1" />
              <p>Previous</p>
            </div>
          </button>
          {[1, 2, 3].map((number) => (
            <button
              key={number}
              className={`min-w-[38px] h-[38px] border-0 rounded-full bg-[#f6f2f7] px-[13px] py-0 cursor-pointer ${page === number ? "bg-[#f2ae1e] font-bold current" : ""}`}
              onClick={() => setPage(number)}
            >
              {number}
            </button>
          ))}
          <span>…</span>
          <button
            onClick={() => setPage(12)}
            className="min-w-[38px] h-[38px] border-0 rounded-full bg-[#f6f2f7] px-[13px] py-0 cursor-pointer"
          >
            12
          </button>
          <button
            onClick={() => setPage(Math.min(12, page + 1))}
            className="min-w-[38px] h-[38px] border-0 rounded-full bg-[#f6f2f7] px-[13px] py-0 cursor-pointer"
          >
            <div className="flex items-center gap-1 text-[#1B1B1E]">
              <p>Next</p>
              <ChevronRight size={15} className="mt-1" />
            </div>
          </button>
        </div>
      </div>
      <footer className="directory-assurance flex items-center justify-between gap-[18px] px-[18px] py-4 bg-[#f6f2f7] text-[#504534]">
        <span className="inline-flex items-center gap-2 text-[#1b1b1e]">
          <CircleCheck
            size={22}
            fill="currentColor"
            color="#FFFFFF"
            className="text-[#906500]"
          />
          All consultations are 100% confidential. Money-back guarantee if
          unsatisfied.
        </span>
        <span className="inline-flex items-center gap-2">
          <div className="flex items-center gap-1">
            <ShieldCheck
              size={15}
              className="item-shield text-[#d4c3a7] mt-1"
            />
            <p>SSL 256-bit Secure</p>
          </div>
          <div className="flex items-center">
            <BadgeCheck
              size={19}
              fill="currentColor"
              color="#FFFFFF"
              className="item-verified text-[#906500] mt-[3px]"
            />
            <p>Verified Astrologers</p>
          </div>
        </span>
      </footer>
    </main>
  );
}
