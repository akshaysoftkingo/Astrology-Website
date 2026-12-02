"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Award,
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  Clock3,
  Grid3X3,
  Heart,
  Info,
  MapPin,
  Orbit,
  RotateCcw,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import MatchingReport from "./report/report";
import {
  buildMatchingQuery,
  getPartnersFromParams,
  initialPartners,
} from "./matching-data";

const matchingBenefits = [
  {
    icon: Grid3X3,
    title: "Ashta Koota",
    description:
      "Dimension breakdown covering Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi evaluations.",
  },
  {
    icon: Award,
    title: "36 Guna Score",
    description:
      "Compatibility threshold analysis. Scores above 18 are auspicious, while 28+ points indicate an exceptionally harmonious bond.",
  },
  {
    icon: ShieldCheck,
    title: "Manglik Dosha Check",
    description:
      "Deep Kuja Dosha analysis based on Mars placement in houses 1, 4, 7, 8, and 12, along with cancellation rules.",
  },
  {
    icon: Orbit,
    title: "Graha Maitri & Dasha",
    description:
      "Planetary friendship alliances and temporal Dasha synchronization for long-term emotional and financial stability.",
  },
];

function PartnerCard({ partner, index, onChange }) {
  const isBride = index === 0;
  const update = (field) => (event) =>
    onChange(index, { ...partner, [field]: event.target.value });

  return (
    <section
      className="min-w-0 rounded-[25px] border border-[#f0e9e9] bg-[linear-gradient(135deg,#fcf8fb,#fbf7f4)] p-5 max-[900px]:p-[17px] max-[650px]:rounded-[20px] max-[650px]:px-[15px] max-[650px]:py-[17px]"
      aria-labelledby={`partner-heading-${index}`}
    >
      <div className="mb-[19px] flex items-center gap-[10px]">
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${
            isBride
              ? "border-[#f5d6e5] bg-[#fff1f7] text-[#bf5485]"
              : "border-[#d7e2fb] bg-[#eff4ff] text-[#5681db]"
          }`}
          aria-hidden="true"
        >
          <UserRound size={16} />
        </span>
        <div className="min-w-0">
          <h3
            id={`partner-heading-${index}`}
            className="m-0 text-[16px] font-bold leading-[1.35] text-[#29262b]"
          >
            {partner.role}
          </h3>
          <p className="mt-0.5 mb-0 text-[12px] leading-[1.4] text-[#82786e]">
            {partner.description}
          </p>
        </div>
        <span className="ml-auto shrink-0 rounded-full border border-[#eee9e4] bg-white px-2 py-1 text-[12px] font-semibold text-[#5c5550]">
          Person {index + 1}
        </span>
      </div>

      <div className="min-w-0">
        <label
          htmlFor={`partner-name-${index}`}
          className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
        >
          Full Name
        </label>
        <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
          <UserRound size={15} aria-hidden="true" className="shrink-0" />
          <input
            id={`partner-name-${index}`}
            name={`partner-${index}-name`}
            autoComplete="name"
            value={partner.name}
            onChange={update("name")}
            placeholder="Enter full name"
            className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none placeholder:text-[#a69b90]"
            required
          />
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 max-[390px]:grid-cols-1">
        <div className="min-w-0">
          <label
            htmlFor={`partner-date-${index}`}
            className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
          >
            Date of Birth
          </label>
          <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
            <CalendarDays size={15} aria-hidden="true" className="shrink-0" />
            <input
              id={`partner-date-${index}`}
              name={`partner-${index}-date`}
              type="date"
              value={partner.date}
              onChange={update("date")}
              className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none"
              required
            />
          </div>
        </div>
        <div className="min-w-0">
          <label
            htmlFor={`partner-time-${index}`}
            className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
          >
            Time of Birth
          </label>
          <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
            <Clock3 size={15} aria-hidden="true" className="shrink-0" />
            <input
              id={`partner-time-${index}`}
              name={`partner-${index}-time`}
              type="time"
              value={partner.time}
              onChange={update("time")}
              className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none"
              required
            />
          </div>
        </div>
      </div>

      <div className="mt-3 min-w-0">
        <label
          htmlFor={`partner-place-${index}`}
          className="mb-[5px] block text-[13px] font-bold text-[#534a3f]"
        >
          Place of Birth
        </label>
        <div className="flex h-[39px] items-center gap-2 rounded-full border border-[#ece4dd] bg-white px-[10px] text-[#8d7e6a] transition-[border-color,box-shadow] duration-150 focus-within:border-[#d4a63f] focus-within:shadow-[0_0_0_3px_rgba(243,174,28,0.12)]">
          <MapPin size={15} aria-hidden="true" className="shrink-0" />
          <input
            id={`partner-place-${index}`}
            name={`partner-${index}-place`}
            autoComplete="address-level2"
            value={partner.place}
            onChange={update("place")}
            placeholder="City, State, Country"
            className="h-full w-full min-w-0 border-0 bg-transparent p-0 text-[13px] text-[#342f2b] outline-none placeholder:text-[#a69b90]"
            required
          />
          <MapPin
            className="shrink-0 text-[#18a77e]"
            size={15}
            aria-hidden="true"
          />
        </div>
        <p className="mt-1.5 mb-0 flex items-start gap-1.5 text-[12px] leading-[1.4] text-[#7a7064]">
          <span
            className="mt-1 h-[5px] w-[5px] shrink-0 rounded-full bg-[#13aa78]"
            aria-hidden="true"
          />
          Location coordinates are needed for precise chart calculations.
        </p>
      </div>
    </section>
  );
}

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

function MatchingPageContent({ initialPartners: partnerDetails, showReport }) {
  const router = useRouter();
  const [partners, setPartners] = useState(() => partnerDetails);

  function updatePartner(index, updatedPartner) {
    setPartners((current) =>
      current.map((partner, partnerIndex) =>
        partnerIndex === index ? updatedPartner : partner,
      ),
    );
  }

  function resetForm() {
    setPartners(initialPartners);
    router.push("/kundli-matching");
  }

  function handleSubmit(event) {
    event.preventDefault();
    router.push(`/kundli-matching/report?${buildMatchingQuery(partners)}`);
  }

  if (showReport) {
    return (
      <MatchingReport
        partners={partners}
        editHref={`/kundli-matching?${buildMatchingQuery(partners)}`}
        matchAnotherHref="/kundli-matching"
      />
    );
  }

  return (
    <main className="px-8 pt-7 pb-[76px] text-[#211e23] max-[1100px]:px-6 max-[760px]:px-[18px] max-[650px]:pt-[23px] max-[650px]:pb-[52px]">
      <div className="mx-auto w-full max-w-[1440px]">
        <nav
          className="mb-[22px] flex items-center gap-[7px] text-[13px] text-[#8a8175] max-[650px]:mb-[19px]"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="text-inherit no-underline hover:text-[#8a610b]"
          >
            Home
          </Link>
          <ChevronRight size={13} aria-hidden="true" />
          <span aria-current="page">Kundli Matching</span>
        </nav>

        <header className="mb-8 flex items-end justify-between gap-7 max-[650px]:mb-[23px] max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-[13px]">
          <div className="max-w-[680px]">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f3d9a3] bg-[#fff5df] px-[10px] py-[5px] text-[11px] font-extrabold tracking-[0.045em] text-[#8a600b] uppercase">
              <Heart size={12} aria-hidden="true" />
              Vedic Compatibility Guide
            </span>
            <h1 className="mt-3 mb-[5px] text-[clamp(29px,4vw,40px)] leading-[1.12] font-[750] tracking-[-1.5px] text-[#211e23] max-[650px]:text-[32px] max-[650px]:tracking-[-1.15px]">
              Kundli Matching for Marriage
            </h1>
            <p className="m-0 max-w-[680px] text-[16px] leading-[1.65] text-[#71685c] max-[650px]:text-[14px]">
              Analyze the sacred Ashta Koota compatibility, Guna Milan scores,
              and Manglik Dosha alignment for a harmonious lifelong union based
              on authentic Vedic ephemeris calculations.
            </p>
          </div>
          <span className="mb-[5px] inline-flex shrink-0 items-center gap-[7px] rounded-full border border-[#e8e2d9] bg-white px-3 py-2 text-[12px] font-semibold text-[#57482e] max-[650px]:mb-0">
            <BadgeCheck
              size={14}
              className="text-[#b27808]"
              aria-hidden="true"
            />
            Lahiri Ayanamsha
          </span>
        </header>

        <form
          className="rounded-[28px] border border-[#eee8e2] bg-white px-8 pt-7 pb-6 shadow-[0_16px_44px_rgba(48,36,16,0.07)] max-[650px]:rounded-[22px] max-[650px]:px-4 max-[650px]:pt-[21px] max-[650px]:pb-[17px]"
          onSubmit={handleSubmit}
        >
          <div className="flex items-center justify-between gap-[18px] border-b border-[#f1ede8] pb-[19px] max-[650px]:flex-col max-[650px]:items-start max-[650px]:gap-[10px]">
            <div>
              <span className="mb-1 block text-[12px] font-extrabold tracking-[0.08em] text-[#a27619] uppercase">
                Step 1 of 2
              </span>
              <h2 className="m-0 text-[clamp(21px,2.5vw,26px)] leading-[1.25] font-bold tracking-[-0.55px] text-[#211e23] max-[650px]:text-[21px]">
                Enter Partner Details for Guna Milan
              </h2>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#f8f3ec] px-[10px] py-[7px] text-[13px] text-[#76664b]">
              <Clock3 size={13} aria-hidden="true" />
              Instant Astrological Computation
            </span>
          </div>

          <div className="grid grid-cols-2 gap-6 py-6 max-[900px]:gap-4 max-[650px]:grid-cols-1 max-[650px]:gap-[14px] max-[650px]:py-[17px]">
            {partners.map((partner, index) => (
              <PartnerCard
                key={index}
                partner={partner}
                index={index}
                onChange={updatePartner}
              />
            ))}
          </div>

          <div className="flex items-center justify-between gap-6 border-t border-[#f1ede8] pt-[17px] max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:gap-[15px]">
            <p className="m-0 flex max-w-[440px] items-start gap-2 text-[13px] leading-[1.55] text-[#766a59]">
              <Info
                size={15}
                className="mt-0.5 shrink-0 text-[#946a11]"
                aria-hidden="true"
              />
              <span>
                Calculated strictly using traditional{" "}
                <strong className="text-[#53442b]">Lahiri Ayanamsha</strong> and
                Vedic house quadrant algorithms.
              </span>
            </p>
            <div className="flex shrink-0 items-center gap-[10px] max-[650px]:w-full max-[390px]:flex-col-reverse max-[390px]:items-stretch">
              <button
                className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-[7px] rounded-full border border-[#e9e1d8] bg-white px-4 font-sans text-[13px] font-bold text-[#51483d] transition-colors duration-150 hover:bg-[#faf7f2] max-[650px]:px-[13px] max-[390px]:w-full"
                type="button"
                onClick={resetForm}
              >
                <RotateCcw size={14} aria-hidden="true" />
                Reset Details
              </button>
              <button
                className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-[7px] rounded-full border border-[#f3ae1c] bg-[#f3ae1c] px-4 font-sans text-[13px] font-bold text-[#302200] transition-[background,transform] duration-150 hover:-translate-y-px hover:bg-[#edaa19] max-[650px]:px-3 max-[390px]:w-full"
                type="submit"
              >
                Check Kundli Compatibility
                <ChevronRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </form>

        <section
          className="w-full pt-[58px] text-center max-[650px]:pt-11"
          aria-labelledby="matching-about-title"
        >
          <span className="text-[11px] font-extrabold tracking-[0.1em] text-[#a27619] uppercase">
            SACRED SCIENCE OF MARRIAGE{" "}
          </span>
          <h2
            id="matching-about-title"
            className="mt-[5px] mb-2 text-[clamp(25px,3.4vw,31px)] leading-[1.2] font-[750] tracking-[-1px] text-[#211e23]"
          >
            What is Kundli Matching?
          </h2>
          <p className="mx-auto mt-0 mb-0 max-w-[700px] text-[14px] leading-[1.65] text-[#71685c]">
            Vedic horoscope matching (Kundli Milan) evaluates the celestial
            alignment between two prospective partners across 36 vital
            dimensions to ensure lasting harmony, mental compatibility, and
            prosperity.
          </p>
          <div className="mt-7 grid grid-cols-4 gap-[14px] text-left max-[900px]:grid-cols-2 max-[650px]:mt-[22px] max-[650px]:gap-[10px] max-[390px]:grid-cols-1">
            {matchingBenefits.map(({ icon: Icon, title, description }) => (
              <article
                className="min-h-[175px] rounded-[21px] border border-[#eee8e2] bg-white p-[19px] shadow-[0_8px_24px_rgba(48,36,16,0.035)] max-[650px]:min-h-0 max-[650px]:rounded-[17px] max-[650px]:p-[15px]"
                key={title}
              >
                <span className="grid h-[31px] w-[31px] place-items-center rounded-full border border-[#f3d9a3] bg-[#fff5df] text-[#8a600b]">
                  <Icon size={17} aria-hidden="true" />
                </span>
                <h3 className="mt-3 mb-[5px] text-[15px] font-bold text-[#28252a]">
                  {title}
                </h3>
                <p className="m-0 text-[13px] leading-[1.6] text-[#756b5e]">
                  {description}
                </p>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
