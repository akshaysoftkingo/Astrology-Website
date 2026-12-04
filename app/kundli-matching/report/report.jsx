"use client";

import Link from "next/link";
import {
  BookOpenText,
  ChevronRight,
  Download,
  PhoneCall,
  Sparkles,
} from "lucide-react";
import { dimensions, kootaRows } from "@/data/kundliMatching/report";
import ProfileCard from "@/components/kundliMatching/ProfileCard";

export default function MatchingReport({
  partners,
  editHref,
  matchAnotherHref,
}) {
  return (
    <main className="bg-[#fdf9fc] px-10 pt-12 pb-[76px] text-[#211e23] max-[1100px]:px-6 max-[1100px]:pt-8 max-[760px]:px-[18px] max-[760px]:pt-6 max-[650px]:pb-[52px]">
      <div className="mx-auto w-full max-w-[1560px]">
        <nav
          className="page-breadcrumb mb-[22px] flex items-center gap-[7px] text-[12px] text-[#6f665e] max-[650px]:mb-[19px]"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="text-inherit no-underline hover:text-[#8a610b]"
          >
            Home
          </Link>
          <ChevronRight size={12} aria-hidden="true" />
          <Link
            href={editHref}
            className="border-0 bg-transparent p-0 text-inherit no-underline hover:text-[#8a610b] print:hidden"
          >
            Kundli Matching
          </Link>
          <span className="hidden print:inline">Kundli Matching</span>
          <ChevronRight size={12} aria-hidden="true" />
          <span aria-current="page">Compatibility Result</span>
        </nav>

        <header className="mb-[22px] rounded-[24px] bg-[#f5f1f6] p-7 max-[650px]:p-5">
          <div className="flex items-start justify-between gap-5 max-[650px]:flex-col">
            <div className="max-w-[800px]">
              <span className="mb-2 block text-[10px] font-extrabold tracking-[0.1em] text-[#9b6b0d] uppercase">
                Ashta Koota Milan Analysis
              </span>
              <h1 className="page-title m-0 text-[clamp(25px,3vw,34px)] leading-[1.15] font-bold tracking-[-0.8px] text-[#211e23]">
                Kundli Compatibility Report
              </h1>
              <p className="page-description mt-2 mb-0 max-w-[760px]">
                Comprehensive Vedic astrological synthesis evaluating emotional
                resonance, psychological temperament, physical compatibility,
                and long-term marital prosperity based on classical Nakshatra
                alignment formulas.
              </p>
            </div>
            <span className="shrink-0 rounded-full bg-[#e9e5e9] px-3 py-1.5 text-[11px] font-medium text-[#514a50]">
              System: Lahiri Ayanamsha (Chitra Paksha)
            </span>
          </div>
        </header>

        <aside
          className="mb-[22px] flex items-start gap-2.5 rounded-2xl border border-[#f0d7a5] bg-[#fff8e9] px-4 py-3 text-[13px] leading-[1.5] text-[#6f5318]"
          role="note"
        >
          <Sparkles className="mt-0.5 shrink-0" size={16} aria-hidden="true" />
          <p className="m-0">
            <strong>Illustrative preview:</strong> The scores and
            interpretations below are sample content from the design, not
            calculated from these birth details. A compatibility calculation
            service is not connected.
          </p>
        </aside>

        <section
          className="mb-[22px] grid grid-cols-2 gap-6 max-[760px]:grid-cols-1 max-[760px]:gap-4"
          aria-label="Birth profiles"
        >
          {partners.map((partner, index) => (
            <ProfileCard
              key={partner.role}
              partner={partner}
              index={index}
              editHref={editHref}
            />
          ))}
        </section>

        <section
          className="mb-[26px] flex items-center justify-between gap-6 rounded-[24px] border border-[#f1e8e7] bg-[linear-gradient(110deg,#f6f1f6_0%,#f7f2f7_68%,#f7ede4_100%)] px-7 py-6 shadow-[0_2px_3px_rgba(48,36,16,0.08)] max-[650px]:flex-col max-[650px]:items-stretch max-[650px]:px-5 max-[650px]:py-5"
          aria-labelledby="score-heading"
        >
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#f3ae1c] px-2.5 py-1 text-[10px] font-bold tracking-[0.04em] text-[#3a2a06] uppercase">
                Highly Compatible
              </span>
              <span className="text-[10px] font-semibold tracking-[0.06em] text-[#675a49] uppercase">
                Ashtakoot Milan Score
              </span>
            </div>
            <h2
              id="score-heading"
              className="m-0 text-[36px] leading-none font-extrabold tracking-[-1px] text-[#211e23]"
            >
              28
              <span className="ml-1 text-[24px] font-semibold">
                / 36 Points
              </span>
            </h2>
            <p className="mt-2 mb-0 max-w-[600px] text-[13px] leading-[1.55] text-[#675d52]">
              The total score of 28 indicates an exceptional level of celestial
              harmony. This match qualifies for auspicious marital union,
              promising mutual respect, robust emotional bonding, and long-term
              stability.
            </p>
          </div>
          <div className="w-full max-w-[250px] shrink-0 rounded-[20px] bg-white px-4 py-3.5 max-[650px]:max-w-none">
            <div className="mb-2 flex items-center justify-between gap-3 text-[11px] font-medium text-[#51483d]">
              <span>Compatibility Index</span>
              <span className="font-bold text-[#29262b]">77.8%</span>
            </div>
            <div
              className="h-[7px] overflow-hidden rounded-full bg-[#f0e8df]"
              role="meter"
              aria-label="Illustrative compatibility index"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={77.8}
            >
              <div className="h-full w-[77.8%] rounded-full bg-[#f3ae1c]" />
            </div>
            <p className="mt-2 mb-0 text-center text-[10px] text-[#63594d]">
              Threshold for good match: 18 / 36
            </p>
          </div>
        </section>

        <section className="mb-[26px]" aria-labelledby="koota-heading">
          <div className="mb-2.5 flex items-center justify-between gap-4">
            <h2
              id="koota-heading"
              className="m-0 text-[clamp(21px,2.4vw,27px)] font-bold tracking-[-0.5px] text-[#211e23]"
            >
              Detailed Ashta Koota Breakdown
            </h2>
            <span className="shrink-0 text-[10px] font-medium text-[#675d52]">
              8 Classical Guna Categories
            </span>
          </div>
          <div className="overflow-x-auto rounded-[22px] border border-[#ebe6eb]">
            <table className="w-full min-w-[680px] border-collapse text-[13px] text-left">
              <thead className="bg-[#ebe7eb] text-[12px] font-semibold text-[#332f33]">
                <tr>
                  <th className="px-4 py-3 font-semibold">Koota Name</th>
                  <th className="px-4 py-3 text-center font-semibold">
                    Max Points
                  </th>
                  <th className="px-4 py-3 text-center font-semibold">
                    Obtained
                  </th>
                  <th className="px-4 py-3 font-semibold">Area of Life</th>
                  <th className="px-4 py-3 text-right font-semibold">Result</th>
                </tr>
              </thead>
              <tbody>
                {kootaRows.map((row, index) => (
                  <tr
                    key={row.name}
                    className={index % 2 === 0 ? "bg-white" : "bg-[#f7f3f7]"}
                  >
                    <th className="px-4 py-[11px] text-[14px] font-semibold text-[#302c30]">
                      {row.name}
                    </th>
                    <td className="px-4 py-[11px] text-center text-[13px] text-[#51483d]">
                      {row.max.toFixed(1)}
                    </td>
                    <td className="px-4 py-[11px] text-center text-[13px] font-semibold text-[#9a6808]">
                      {row.score.toFixed(1)}
                    </td>
                    <td className="px-4 py-[11px] text-[13px] text-[#51483d]">
                      {row.area}
                    </td>
                    <td className="px-4 py-[11px] text-right">
                      <span className="inline-block rounded-full bg-[#f0edf0] px-2.5 py-1 text-[12px] text-[#39343a]">
                        {row.result}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-[#ebe7eb] text-[13px] text-[#302c30]">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">
                    Total Guna Score
                  </th>
                  <td className="px-4 py-3 text-center">36.0</td>
                  <td className="px-4 py-3 text-center font-semibold text-[#9a6808]">
                    28.0
                  </td>
                  <td
                    colSpan={2}
                    className="px-4 py-3 text-right text-[#51483d]"
                  >
                    Overall Compatibility Index: 77.8%
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </section>

        <section className="mb-[26px]" aria-labelledby="dosha-heading">
          <div className="mb-2.5 flex items-center justify-between gap-4">
            <h2
              id="dosha-heading"
              className="m-0 text-[clamp(21px,2.4vw,27px)] font-bold tracking-[-0.5px] text-[#211e23]"
            >
              Mangal Dosha Assessment
            </h2>
            <span className="text-[10px] font-medium text-[#675d52]">
              Mars Placement Evaluation
            </span>
          </div>
          <div className="grid grid-cols-2 gap-4 max-[760px]:grid-cols-1">
            {[
              {
                label: "Bride Chart",
                name: partners[0].name,
                status: "No Mars Affliction",
                text: "Mars is placed in the 4th house. In this horoscope configuration, the malefic effects of Mangal Dosha are naturally pacified, ensuring tranquil domestic harmony.",
                badge: "bg-[#f8e9c9] text-[#85600b]",
              },
              {
                label: "Groom Chart",
                name: partners[1].name,
                status: "Dosha Cancelled",
                text: "Mars is positioned in the 8th house, indicating standard Mangal Dosha. However, due to mutual planetary aspects from benefic Jupiter, the dosha stands fully counterbalanced.",
                badge: "bg-[#e9e5e9] text-[#514a50]",
              },
            ].map((chart) => (
              <article
                key={chart.label}
                className="rounded-[22px] border border-[#f0e9e9] bg-[#f7f3f7] p-5"
              >
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="text-[10px] font-extrabold tracking-[0.08em] text-[#9b6b0d] uppercase">
                    {chart.label}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${chart.badge}`}
                  >
                    {chart.status}
                  </span>
                </div>
                <h3 className="m-0 text-[16px] font-bold text-[#29262b]">
                  {chart.name}
                </h3>
                <p className="mt-2 mb-0 text-[12px] leading-[1.55] text-[#675d52]">
                  {chart.text}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-[26px]" aria-labelledby="dimensions-heading">
          <div className="mb-2.5 flex items-center justify-between gap-4">
            <h2
              id="dimensions-heading"
              className="m-0 text-[clamp(21px,2.4vw,27px)] font-bold tracking-[-0.5px] text-[#211e23]"
            >
              Astrological Dimensions &amp; Synthesis
            </h2>
            <span className="shrink-0 text-[10px] font-medium text-[#675d52]">
              Holistic Marital Insights
            </span>
          </div>
          <div className="grid grid-cols-3 gap-4 max-[760px]:grid-cols-1">
            {dimensions.map(({ icon: Icon, title, description, score }) => (
              <article
                key={title}
                className="rounded-[22px] border border-[#f0e9e9] bg-[#f7f3f7] p-5"
              >
                <span className="mb-2 grid h-[30px] w-[30px] place-items-center rounded-full bg-[#f7e8ce] text-[#91650e]">
                  <Icon size={15} aria-hidden="true" />
                </span>
                <h3 className="m-0 text-[14px] font-bold text-[#29262b]">
                  {title}
                </h3>
                <p className="mt-1.5 mb-2 text-[12px] leading-[1.5] text-[#675d52]">
                  {description}
                </p>
                <span className="text-[12px] font-semibold text-[#91650e]">
                  {score}
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-[22px] flex items-center justify-between gap-5 rounded-[22px] bg-[#f7f3f7] px-6 py-5 max-[650px]:flex-col max-[650px]:items-stretch print:hidden">
          <p className="m-0 text-[12px] text-[#51483d]">
            Generated for personal evaluation under confidential astrological
            protocols.
          </p>
          <div className="flex flex-wrap items-center justify-end gap-2.5 max-[650px]:flex-col max-[650px]:items-stretch">
            <Link
              href={matchAnotherHref}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#e9e5e9] px-4 text-[12px] font-semibold text-[#39343a] no-underline transition-colors hover:bg-[#ded9df]"
            >
              Match Another Kundli
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#f3ae1c] px-4 text-[12px] font-semibold text-[#302200] shadow-[0_3px_8px_rgba(155,107,13,0.16)] transition-colors hover:bg-[#edaa19]"
            >
              <Download size={14} aria-hidden="true" />
              Download Matching Report PDF
            </button>
          </div>
        </section>

        <section className="flex min-h-[150px] items-center gap-5 rounded-[28px] border border-[#efae244d] bg-[linear-gradient(100deg,#f7f1f8,#fff9ed)] px-[38px] py-7 max-[700px]:min-h-0 max-[700px]:flex-wrap max-[700px]:items-start max-[700px]:gap-3 max-[700px]:rounded-[20px] max-[700px]:p-[18px]">
          <span className="grid h-[66px] w-[66px] flex-[0_0_66px] shrink-0 place-items-center rounded-2xl bg-[#efae24] text-[#624400] max-[700px]:h-12 max-[700px]:w-12 max-[700px]:basis-12 max-[700px]:rounded-[13px]">
            <BookOpenText
              size={30}
              className="max-[700px]:w-[25px]"
              aria-hidden="true"
            />
          </span>
          <div className="max-[700px]:min-w-[180px] max-[700px]:flex-1">
            <h2 className="m-0 mb-[5px] text-[32px] font-bold tracking-[-0.5px] max-[1050px]:text-[21px] max-[700px]:text-[17px] max-[700px]:leading-[1.3]">
              Need Personalised Guidance for Your Kundli?
            </h2>
            <p className="m-0 text-base text-[#504534] max-[700px]:text-[12px] max-[700px]:leading-[1.5]">
              Connect directly with India&apos;s top certified Vedic astrologers
              for deep 1-on-1 consultations.
            </p>
          </div>
          <Link
            href="/astrologers"
            className="ml-auto inline-flex min-h-[54px] flex-[0_0_auto] items-center justify-center gap-[9px] rounded-full bg-[#efae24] px-[22px] font-bold text-[#624400] no-underline max-[700px]:mt-[3px] max-[700px]:min-h-[46px] max-[700px]:w-full max-[700px]:text-[12px]"
          >
            <PhoneCall size={18} aria-hidden="true" />
            Talk to an Astrologer
          </Link>
        </section>
      </div>
    </main>
  );
}
