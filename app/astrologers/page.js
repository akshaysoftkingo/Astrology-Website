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

export default function AstrologersPage() {
  const [query, setQuery] = useState("");
  const [activeSpecialty, setActiveSpecialty] = useState(specialties[0]);
  const [filters, setFilters] = useState({});
  const [page, setPage] = useState(1);

  const visible = useMemo(() => {
    const list = consultants.filter((person) => {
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

  const filterEntries = Object.entries(filterOptions);

  return (
    <main className="w-full border-b border-[#d5c4ad4d] bg-white text-[#211e23]">
      <div className="mx-auto w-full max-w-[1640px] px-4 pt-6 pb-10 sm:px-6 sm:pt-8 lg:px-10 lg:pt-12">
        <nav
          className="page-breadcrumb mb-5 flex flex-wrap items-center gap-1.5 text-[13px] text-[#8b7b67] sm:mb-6"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="text-[#504534]">
            Home
          </Link>
          <ChevronRight
            size={14}
            aria-hidden="true"
            className="text-[#a89d8f]"
          />
          <strong className="font-semibold text-[#1b1b1e]">
            Talk to Astrologer
          </strong>
        </nav>

        <header className="mb-6 sm:mb-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <h1 className="page-title m-0 text-3xl font-bold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[40px]">
                Talk to Astrologers
              </h1>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#ffdea966] px-3.5 py-1.5 text-xs font-[650] text-[#312200] sm:py-2 sm:text-sm">
                <i className="inline-block h-[9px] w-[9px] rounded-full bg-[#10b981]" />
                540+ Astrologers Available
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5 lg:shrink-0">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#f6f2f7] px-3.5 py-1.5 text-xs font-medium text-[#504534] sm:py-2 sm:text-sm">
                <BadgeCheck
                  size={20}
                  className="fill-[#906500] stroke-white text-[#906500]"
                />
                100% Verified Profiles
              </span>
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#f6f2f7] px-3.5 py-1.5 text-xs font-medium text-[#504534] sm:py-2 sm:text-sm">
                <LockKeyhole size={16} className="text-[#906500]" />
                Private &amp; Confidential
              </span>
            </div>
          </div>

          <p className="page-description mt-3 max-w-[1020px]">
            Connect with verified Vedic astrologers, tarot readers, and
            numerologists for instant guidance via text chat or direct audio
            call. Select an expert below to begin your consultation.
          </p>
        </header>

        <section
          className="rounded-2xl border border-[#f0ebf0] bg-white p-3.5 sm:p-5"
          aria-label="Find astrologers"
        >
          <label className="flex h-12 items-center gap-3 rounded-full bg-[#f6f2f7] px-4 text-[#8b7b67] sm:h-[50px]">
            <Search size={19} className="shrink-0" />
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search by astrologer name or expertise (e.g. Career, Kundli, Vedic)..."
              className="w-full min-w-0 border-0 bg-transparent text-[13px] text-[#211e23] outline-0 placeholder:text-[#8b7b67] sm:text-[15px]"
            />
          </label>

          <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-7">
            {filterEntries.map(([name, options], idx) => (
              <label
                className={`min-w-0 ${
                  idx === filterEntries.length - 1
                    ? "col-span-2 sm:col-span-1"
                    : ""
                }`}
                key={name}
              >
                <span className="mb-1.5 ml-1.5 block text-[11px] font-semibold uppercase tracking-[0.045em] text-[#827561]">
                  {name}
                </span>
                <div className="relative">
                  <select
                    value={filters[name] || options[0]}
                    onChange={(event) => {
                      setFilters({ ...filters, [name]: event.target.value });
                      setPage(1);
                    }}
                    className="h-[39px] w-full cursor-pointer appearance-none rounded-full border-0 bg-[#f6f2f7] pr-7 pl-3.5 text-[13px] font-medium text-[#1b1b1e] outline-0"
                  >
                    {options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <ChevronDown
                    size={16}
                    className="pointer-events-none absolute top-3 right-3 text-[#827561]"
                  />
                </div>
              </label>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#827561] sm:text-[13px]">
            <span>
              Active Filters:{" "}
              <b className="ml-1.5 rounded-full bg-[#eee9ef] px-3 py-0.5 font-semibold text-[#211e23]">
                {activeCount ? activeCount : "None"}
              </b>
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 border-0 bg-transparent font-[650] text-[#805900]"
            >
              <RefreshCcw size={15} />
              Reset all filters
            </button>
          </div>
        </section>

        <nav
          className="scrollbar-thin flex gap-2.5 overflow-x-auto pt-5 pb-3 sm:gap-3.5 sm:pt-6"
          aria-label="Astrologer specialties"
        >
          {specialties.map((item) => (
            <button
              type="button"
              key={item}
              className={`flex-none cursor-pointer rounded-full border-0 px-4 py-2 text-xs sm:px-[18px] sm:py-2.5 sm:text-sm ${
                activeSpecialty === item
                  ? "bg-[#211e23] font-semibold text-white"
                  : "bg-[#f6f2f7] font-medium text-[#504534]"
              }`}
              onClick={() => {
                setActiveSpecialty(item);
                setPage(1);
              }}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="mx-1 mt-1 mb-5 flex flex-col items-start justify-between gap-2 text-xs text-[#504534] sm:flex-row sm:items-center sm:text-sm">
          <span>
            Showing {visible.length ? (page - 1) * 8 + 1 : 0}–
            {Math.min(page * 8, visible.length)} of {visible.length} verified
            consultants
          </span>
          <strong className="inline-flex items-center gap-1.5 text-xs font-[650] text-[#906500] sm:text-[15px]">
            <Zap size={17} fill="currentColor" className="text-[#f2ae1e]" />
            Avg. Response Time: &lt; 60 seconds
          </strong>
        </div>

        {visible.length ? (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
            {visible.slice((page - 1) * 8, page * 8).map((person, index) => (
              <ConsultantCard key={`${person.name}-${index}`} person={person} />
            ))}
          </div>
        ) : (
          <div className="grid justify-items-center rounded-2xl border border-[#f0ebf0] bg-white px-5 py-12 text-center text-[#71685c]">
            <Search size={28} />
            <h2 className="mt-3 text-lg font-bold text-[#211e23]">
              No astrologers found
            </h2>
            <p className="mt-1.5 mb-4 text-sm">
              Try changing your search or filters to see more consultants.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="cursor-pointer rounded-full border-0 bg-[#f2ae1e] px-5 py-2.5 text-sm font-[650] text-[#211e23]"
            >
              Clear filters
            </button>
          </div>
        )}

        <div className="flex flex-col items-start justify-between gap-4 py-6 text-xs text-[#504534] sm:flex-row sm:items-center sm:py-7 sm:text-sm">
          <span>
            Showing {visible.length ? (page - 1) * 8 + 1 : 0}–
            {Math.min(page * 8, visible.length)} of {visible.length} astrologers
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={page === 1}
              onClick={() => setPage(Math.max(1, page - 1))}
              className="inline-flex h-9 min-w-[36px] cursor-pointer items-center gap-1 rounded-full border-0 bg-[#f6f2f7] px-3 text-xs text-[#1B1B1E] disabled:cursor-not-allowed disabled:opacity-50 sm:h-[38px] sm:text-sm"
            >
              <ChevronLeft size={15} />
              <span>Previous</span>
            </button>
            {[1, 2, 3].map((number) => (
              <button
                type="button"
                key={number}
                className={`h-9 min-w-[36px] cursor-pointer rounded-full border-0 px-3 text-xs sm:h-[38px] sm:min-w-[38px] sm:text-sm ${
                  page === number
                    ? "bg-[#f2ae1e] font-bold text-[#211e23]"
                    : "bg-[#f6f2f7] text-[#1B1B1E]"
                }`}
                onClick={() => setPage(number)}
              >
                {number}
              </button>
            ))}
            <span>…</span>
            <button
              type="button"
              onClick={() => setPage(12)}
              className="h-9 min-w-[36px] cursor-pointer rounded-full border-0 bg-[#f6f2f7] px-3 text-xs text-[#1B1B1E] sm:h-[38px] sm:min-w-[38px] sm:text-sm"
            >
              12
            </button>
            <button
              type="button"
              onClick={() => setPage(Math.min(12, page + 1))}
              className="inline-flex h-9 min-w-[36px] cursor-pointer items-center gap-1 rounded-full border-0 bg-[#f6f2f7] px-3 text-xs text-[#1B1B1E] sm:h-[38px] sm:text-sm"
            >
              <span>Next</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>

        <footer className="flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#f6f2f7] px-4 py-4 text-xs text-[#504534] sm:text-sm lg:flex-row lg:items-center">
          <span className="inline-flex items-center gap-2 text-[#1b1b1e]">
            <CircleCheck
              size={20}
              fill="currentColor"
              color="#FFFFFF"
              className="shrink-0 text-[#906500]"
            />
            All consultations are 100% confidential. Money-back guarantee if
            unsatisfied.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck size={15} className="text-[#d4c3a7]" />
              SSL 256-bit Secure
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheck
                size={18}
                fill="currentColor"
                color="#FFFFFF"
                className="text-[#906500]"
              />
              Verified Astrologers
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}
