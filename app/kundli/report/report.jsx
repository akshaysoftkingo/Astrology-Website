"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronRight, Download, Pencil } from "lucide-react";
import BirthChartPanel from "@/components/kundli/BirthChartPanel";
import DashaPanel from "@/components/kundli/DashaPanel";
import HousesPanel from "@/components/kundli/HousesPanel";
import OverviewPanel from "@/components/kundli/OverviewPanel";
import PlanetsPanel from "@/components/kundli/PlanetsPanel";
import { MONTHS, TABS } from "@/data/kundli/report";

import "./report.css";

function getBirthDate(details) {
  const monthIndex = Number.parseInt(details.month, 10) - 1;
  const month = MONTHS[monthIndex] || details.month;
  return `${details.day} ${month} ${details.year}`;
}

export default function KundliReport({ details, editHref }) {
  const [activeTab, setActiveTab] = useState("Overview");
  const fileStem = (details.name || "kundli")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const handlePrintReport = () => {
    setActiveTab("Overview");
    window.setTimeout(() => window.print(), 0);
  };

  const handleDownloadChart = () => {
    const link = document.createElement("a");
    link.href = "/images/kundli-chart.svg";
    link.download = `${fileStem || "kundli"}-d1-chart.svg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const renderActivePanel = () => {
    switch (activeTab) {
      case "Birth Chart":
        return <BirthChartPanel onDownloadChart={handleDownloadChart} />;
      case "Planetary Positions":
        return <PlanetsPanel />;
      case "Houses & Bhavas":
        return <HousesPanel />;
      case "Dasha":
        return <DashaPanel />;
      default:
        return <OverviewPanel onDownloadChart={handleDownloadChart} />;
    }
  };

  return (
    <main className="kundli-report-page min-h-screen px-10 pt-12 max-[1100px]:pt-8 max-[760px]:pt-6 pb-[72px] bg-[#fbf8fc] text-[#211e23] border-b border-[#d5c4ad4d]">
      <div className="kundli-report-container w-[min(100%,1560px)] mx-auto">
        <nav
          className="page-breadcrumb kundli-report-breadcrumb flex items-center flex-wrap gap-2 mb-[25px] text-[#8a7f71] text-xs"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="text-[#504534]">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-[#a89d8f]" />
          <Link href="/kundli" className="text-[#504534]">
            Kundli
          </Link>
          <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-[#a89d8f]" />
          <Link href="/kundli" className="text-[#504534]">
            Create Kundli
          </Link>
          <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-[#a89d8f]" />
          <strong className="text-[#1B1B1E] font-semibold">
            Kundli Result
          </strong>
        </nav>

        <header className="kundli-report-heading flex items-center justify-between gap-4 px-9 py-8 bg-[#F6F2F7] rounded-[32px] mb-6">
          <div className="kundli-report-heading-text min-w-0">
            <div className="kundli-title-row flex items-center flex-wrap gap-3">
              <h1 className="page-title m-0 text-[34px] font-bold leading-[1.1] tracking-[-0.02em] text-[#1B1B1E]">
                Your Birth Kundli
              </h1>
              <span className="kundli-system-badge inline-flex items-center px-[14px] py-[5px] text-sm font-medium text-[#7D5800] bg-[#EFAE2433] rounded-full">
                Vedic System
              </span>
            </div>
            <p className="max-w-[400px] mt-2 mb-0 text-base leading-[1.5] text-[#504534]">
              Detailed astrological blueprint based on your exact time and
              planetary coordinates.
            </p>
          </div>

          <div className="kundli-report-actions flex items-center gap-3 flex-none">
            <Link
              href={editHref}
              className="report-action-button report-action-secondary inline-flex items-center gap-2 px-5 py-3 text-[15px] font-medium rounded-full cursor-pointer no-underline bg-white border border-[#D5C4AD99] text-[#1B1B1E] transition-all duration-150 hover:border-[#c9b38d] hover:bg-[#fffaf1]"
            >
              <Pencil size={15} />
              Edit Birth Details
            </Link>
            <button
              type="button"
              className="report-action-button report-action-primary inline-flex items-center gap-2 px-5 py-3 text-[15px] font-semibold rounded-full cursor-pointer bg-[#EFAE24] border-0 text-[#604500] shadow-[0_3px_8px_#8b620c17] transition-all duration-150 hover:bg-[#efad1d]"
              onClick={handlePrintReport}
            >
              <Download size={16} />
              Download Kundli PDF
            </button>
          </div>
        </header>

        <aside
          className="mb-6 rounded-2xl border border-[#f0d7a5] bg-[#fff8e9] px-4 py-3 text-[13px] leading-[1.5] text-[#6f5318]"
          role="note"
        >
          <strong>Illustrative preview:</strong> The birth chart, planetary
          placements, houses, and Dasha periods below are sample design data,
          not calculations generated from these birth details.
        </aside>

        <section
          className="kundli-report-particulars grid grid-cols-6 gap-0 mt-5 rounded-3xl bg-white shadow-[0_2px_12px_rgba(0,0,0,0.04)] overflow-hidden"
          aria-label="Birth particulars"
        >
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">
              FULL NAME
            </span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">
              {details.name}
            </strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">
              BIRTH DATE & TIME
            </span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">
              {getBirthDate(details)} • {details.time} {details.meridiem}
            </strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">
              PLACE OF BIRTH
            </span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">
              {details.place}
            </strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">
              LAGNA (ASCENDANT)
            </span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">
              Leo (Simha)
            </strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">
              MOON SIGN
            </span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">
              Pisces (Meena)
            </strong>
          </div>
          <div className="report-particular flex flex-col gap-[5px] px-[13px] py-[25px] border-b border-[#f0e8de]">
            <span className="text-base font-normal text-[#504534] uppercase tracking-[0.6px]">
              NAKSHATRA
            </span>
            <strong className="text-sm font-semibold text-[#1B1B1E] leading-[1.3]">
              Revati (Pada 2)
            </strong>
          </div>
        </section>

        <div
          className="kundli-report-tabs flex items-center gap-6 mt-8 overflow-x-auto border-b border-[#e8e4e0] pb-0"
          role="tablist"
          aria-label="Kundli report sections"
        >
          {TABS.map((tab) => {
            const tabId = tab.toLowerCase().replace(/[^a-z0-9]+/g, "-");
            const selected = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                id={`${tabId}-tab`}
                aria-controls={`${tabId}-panel`}
                aria-selected={selected}
                className={`flex-none px-4 py-2 border-0 text-sm font-medium cursor-pointer transition-colors duration-150 relative ${selected ? "is-active bg-[#EFAE24] text-[#624400] font-semibold rounded-[23px] mb-2" : "bg-transparent text-[#8a7f71] hover:text-[#5e4b31] mb-2"}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div
          className="kundli-report-tab-panel pt-5"
          role="tabpanel"
          id={`${activeTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-panel`}
          aria-labelledby={`${activeTab.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-tab`}
        >
          {renderActivePanel()}
        </div>
      </div>
    </main>
  );
}
