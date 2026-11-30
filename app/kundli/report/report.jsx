"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Download,
  DraftingCompass,
  Moon,
  Orbit,
  Pencil,
  Star,
  Sun,
  TrendingUp,
  Triangle,
} from "lucide-react";

import "./report.css";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const TABS = [
  "Overview",
  "Birth Chart",
  "Planetary Positions",
  "Houses & Bhavas",
  "Dasha",
];

const PLANETS = [
  {
    name: "Sun",
    sanskrit: "Surya",
    status: "Direct",
    sign: "Leo",
    house: "1",
    degree: "8° 24′",
    nakshatra: "Purva Phalguni",
    dignity: "Own Sign",
    tone: "own",
  },
  {
    name: "Moon",
    sanskrit: "Chandra",
    status: "Direct",
    sign: "Pisces",
    house: "8",
    degree: "6° 12′",
    nakshatra: "Revati",
    dignity: "Neutral",
    tone: "neutral",
  },
  {
    name: "Mars",
    sanskrit: "Mangal",
    status: "Direct",
    sign: "Taurus",
    house: "10",
    degree: "22° 40′",
    nakshatra: "Rohini",
    dignity: "Friendly",
    tone: "friendly",
  },
  {
    name: "Mercury",
    sanskrit: "Budh",
    status: "Retrograde",
    sign: "Leo",
    house: "1",
    degree: "2° 06′",
    nakshatra: "Magha",
    dignity: "Neutral",
    tone: "neutral",
  },
  {
    name: "Jupiter",
    sanskrit: "Guru",
    status: "Direct",
    sign: "Scorpio",
    house: "4",
    degree: "5° 18′",
    nakshatra: "Anuradha",
    dignity: "Friendly",
    tone: "friendly",
  },
  {
    name: "Venus",
    sanskrit: "Shukra",
    status: "Direct",
    sign: "Virgo",
    house: "2",
    degree: "2° 50′",
    nakshatra: "Uttara Phalguni",
    dignity: "Debilitated",
    tone: "debilitated",
  },
  {
    name: "Saturn",
    sanskrit: "Shani",
    status: "Direct",
    sign: "Aries",
    house: "9",
    degree: "8° 10′",
    nakshatra: "Krittika",
    dignity: "Debilitated",
    tone: "debilitated",
  },
  {
    name: "Rahu",
    sanskrit: "",
    status: "Retrograde",
    sign: "Libra",
    house: "3",
    degree: "10° 30′",
    nakshatra: "Chitra",
    dignity: "Yogakara",
    tone: "own",
  },
  {
    name: "Ketu",
    sanskrit: "",
    status: "Retrograde",
    sign: "Aries",
    house: "9",
    degree: "10° 30′",
    nakshatra: "Ashwini",
    dignity: "Neutral",
    tone: "neutral",
  },
];

const HOUSES = [
  { number: 1, title: "Self & Personality", sign: "Leo", lord: "Sun" },
  { number: 2, title: "Wealth & Speech", sign: "Virgo", lord: "Mercury" },
  { number: 3, title: "Courage & Siblings", sign: "Libra", lord: "Venus" },
  { number: 4, title: "Home & Happiness", sign: "Scorpio", lord: "Mars" },
  { number: 5, title: "Creativity & Children", sign: "Pisces", lord: "Jupiter" },
  { number: 6, title: "Health & Service", sign: "Taurus", lord: "Venus" },
  { number: 7, title: "Partnerships", sign: "Aries", lord: "Mars" },
  { number: 8, title: "Longevity & Occult", sign: "Pisces", lord: "Jupiter" },
  { number: 9, title: "Fortune & Dharma", sign: "Aries", lord: "Mars" },
  { number: 10, title: "Career & Status", sign: "Taurus", lord: "Venus" },
  { number: 11, title: "Gains & Network", sign: "Gemini", lord: "Mercury" },
  { number: 12, title: "Liberation & Expenses", sign: "Cancer", lord: "Moon" },
];

const DASHAS = [
  { planet: "Saturn", period: "19 years", start: "2018", end: "2037", active: true },
  { planet: "Mercury", period: "17 years", start: "2037", end: "2054" },
  { planet: "Ketu", period: "7 years", start: "2054", end: "2061" },
  { planet: "Venus", period: "20 years", start: "2061", end: "2081" },
  { planet: "Sun", period: "6 years", start: "2081", end: "2087" },
  { planet: "Moon", period: "10 years", start: "2087", end: "2097" },
];

function getBirthDate(details) {
  const monthIndex = Number.parseInt(details.month, 10) - 1;
  const month = MONTHS[monthIndex] || details.month;
  return `${details.day} ${month} ${details.year}`;
}

function BirthChart() {
  return (
    <div className="report-birth-chart-wrapper">
      <Image
        src="/images/kundli-chart.svg"
        alt="North Indian style D-1 birth chart"
        width={420}
        height={420}
        className="report-birth-chart"
        priority
      />
    </div>
  );
}

function PlanetaryTable() {
  return (
    <div className="report-table-scroll">
      <table className="kundli-report-planets-table">
        <thead>
          <tr>
            <th>Planet</th>
            <th>Status</th>
            <th>Sign (Rashi)</th>
            <th>House</th>
            <th>Degree</th>
            <th>Nakshatra</th>
            <th>Dignity</th>
          </tr>
        </thead>
        <tbody>
          {PLANETS.map((planet) => (
            <tr key={planet.name}>
              <td>
                <strong>{planet.name}</strong>
                {planet.sanskrit && <small>({planet.sanskrit})</small>}
              </td>
              <td>
                <span
                  className={`planet-status ${planet.status === "Retrograde" ? "is-retrograde" : ""
                    }`}
                >
                  {planet.status}
                </span>
              </td>
              <td>{planet.sign}</td>
              <td>{planet.house}</td>
              <td className="planet-degree">{planet.degree}</td>
              <td>{planet.nakshatra}</td>
              <td>
                <span className={`report-dignity-badge report-dignity-${planet.tone}`}>
                  {planet.dignity}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ChartPanel({ onDownload }) {
  return (
    <article className="report-panel chart-panel">
      <header className="report-panel-header">
        <div>
          <h2>Birth Chart (D1)</h2>
        </div>
        <span className="chart-style-label">North Indian Style</span>
      </header>
      <div className="chart-panel-body">
        <BirthChart />
        <div className="chart-house-key" aria-label="Chart house groups">
          <span>Kendra: 1, 4, 7, 10</span>
          <span>Trikona: 1, 5, 9</span>
          <span>Dusthana: 6, 8, 12</span>
        </div>
        <button
          type="button"
          className="chart-download-button"
          onClick={onDownload}
        >
          <Download size={14} />
          Download Chart as Image / PDF
        </button>
      </div>
    </article>
  );
}

function OverviewPanel({ onDownloadChart }) {
  const highlights = [
    {
      title: "Ascendant / Lagna",
      icon: Sun,
      value: "Leo (Simha)",
      detail: "Degree: 16° 24′ • Lord: Sun",
    },
    {
      title: "Moon Sign",
      icon: Moon,
      value: "Pisces (Meena)",
      detail: "Sign Lord: Jupiter • Element: Water",
    },
    {
      title: "Birth Nakshatra",
      icon: Star,
      value: "Revati",
      detail: "Lord: Mercury • Gana: Deva",
    },
    {
      title: "Current Mahadasha",
      icon: Orbit,
      value: "Saturn (Shani)",
      detail: "Antardasha: Rahu • Until Oct 2028",
    },
  ];

  return (
    <>
      <section className="kundli-report-highlights" aria-label="Kundli highlights">
        {highlights.map((item) => {
          const Icon = item.icon;
          return (
            <article className="kundli-report-highlight-card" key={item.title}>
              <div className="highlight-card-head">
                <span className="highlight-icon">
                  <Icon size={18} />
                </span>
                <h2>{item.title}</h2>
              </div>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
            </article>
          );
        })}
      </section>

      <section className="kundli-report-analysis-grid">
        <ChartPanel onDownload={onDownloadChart} />
        <article className="report-panel planets-panel">
          <header className="report-panel-header">
            <div>
              <h2>Planetary Positions (Graha Sthiti)</h2>
              <p>Accurate celestial coordinates at the exact moment of birth</p>
            </div>
          </header>
          <PlanetaryTable />
        </article>
      </section>

      <section className="kundli-synthesis" aria-labelledby="synthesis-title">
        <header>
          <h2 id="synthesis-title">Pillars of Life &amp; Astrological Synthesis</h2>
          <p>
            Dive into foundational house groups and active planetary periods
            shaping your destiny.
          </p>
        </header>
        <div className="synthesis-grid">
          <article className="synthesis-card">
            <span className="synthesis-icon">
              <DraftingCompass size={22} />
            </span>
            <h3>Kendra Houses (1, 4, 7, 10)</h3>
            <p>
              The four pillars of your chart representing self, home, partnerships,
              and career. Planets placed here exert maximum influence over your
              earthly manifestation and public standing.
            </p>
            <div className="strength-row">
              <span>Strength Index</span>
              <strong>High (84%)</strong>
            </div>
          </article>

          <article className="synthesis-card">
            <span className="synthesis-icon">
              <Triangle size={22} />
            </span>
            <h3>Trikona Houses (1, 5, 9)</h3>
            <p>
              The auspicious trine houses governing fortune, past-life merits,
              higher learning, and divine grace. These houses form powerful
              Rajayogas when linked with Kendras.
            </p>
            <div className="strength-row">
              <span>Strength Index</span>
              <strong>Optimal (91%)</strong>
            </div>
          </article>

          <article className="synthesis-card">
            <span className="synthesis-icon">
              <TrendingUp size={22} />
            </span>
            <h3>Vimshottari Dasha System</h3>
            <p>
              Your life is currently governed by the Saturn Mahadasha combined with
              Rahu Antardasha. Focus on discipline, structured career expansion,
              and mindful patience during this phase.
            </p>
            <div className="strength-row">
              <span>Active Phase</span>
              <strong>Saturn / Rahu</strong>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}

function BirthChartPanel({ onDownloadChart }) {
  return (
    <article className="report-panel report-full-panel birth-chart-tab">
      <header className="report-panel-header">
        <div>
          <h2>Birth Chart (D1)</h2>
          <p>North Indian style chart with house and planetary placements</p>
        </div>
        <span className="chart-style-label">Lagna Chart</span>
      </header>

      <div className="birth-chart-tab-body">
        <div className="birth-chart-column">
          <BirthChart />
          <button
            type="button"
            className="chart-download-button"
            onClick={onDownloadChart}
          >
            <Download size={14} />
            Download Chart as Image / PDF
          </button>
        </div>

        <div className="birth-chart-notes">
          <div>
            <span>01</span>
            <h3>Read the houses</h3>
            <p>
              Each of the twelve houses represents a distinct area of life,
              beginning with identity and ending with liberation.
            </p>
          </div>
          <div>
            <span>02</span>
            <h3>Follow the planets</h3>
            <p>
              Planet abbreviations show the grahas occupying each house and
              their relationship to your ascendant.
            </p>
          </div>
          <div>
            <span>03</span>
            <h3>Study the aspects</h3>
            <p>
              House lords, conjunctions, and planetary dignity reveal how
              different life themes interact.
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

function PlanetsPanel() {
  return (
    <article className="report-panel report-full-panel">
      <header className="report-panel-header">
        <div>
          <h2>Planetary Positions (Graha Sthiti)</h2>
          <p>
            Sidereal zodiac positions, house placement, nakshatras, and dignity
          </p>
        </div>
        <span className="chart-style-label">Lahiri Ayanamsa</span>
      </header>
      <PlanetaryTable />
    </article>
  );
}

function HousesPanel() {
  return (
    <section aria-labelledby="houses-tab-title">
      <header className="report-section-heading">
        <h2 id="houses-tab-title">The Twelve Houses (Bhavas)</h2>
        <p>
          Explore the life domains governed by each house, its sign, and its
          planetary lord.
        </p>
      </header>
      <div className="houses-grid">
        {HOUSES.map((house) => (
          <article className="house-card" key={house.number}>
            <span className="house-number">{String(house.number).padStart(2, "0")}</span>
            <div>
              <h3>{house.title}</h3>
              <p>
                <span>Sign: {house.sign}</span>
                <span>Lord: {house.lord}</span>
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function DashaPanel() {
  return (
    <section className="dasha-panel" aria-labelledby="dasha-tab-title">
      <header className="report-section-heading">
        <h2 id="dasha-tab-title">Vimshottari Dasha Timeline</h2>
        <p>
          Planetary periods that shape the major chapters and turning points of
          your life.
        </p>
      </header>
      <article className="active-dasha-card">
        <span className="active-dasha-icon">
          <Orbit size={26} />
        </span>
        <div>
          <span>Currently Active</span>
          <h3>Saturn Mahadasha · Rahu Antardasha</h3>
          <p>
            A period for discipline, long-term foundations, career restructuring,
            and measured personal growth.
          </p>
        </div>
        <strong>Until Oct 2028</strong>
      </article>
      <article className="report-panel report-full-panel">
        <div className="report-table-scroll">
          <table className="kundli-report-dasha-table">
            <thead>
              <tr>
                <th>Mahadasha Lord</th>
                <th>Period</th>
                <th>Start Year</th>
                <th>End Year</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {DASHAS.map((dasha) => (
                <tr key={dasha.planet} className={dasha.active ? "is-active" : ""}>
                  <td>
                    <strong>{dasha.planet}</strong>
                  </td>
                  <td>{dasha.period}</td>
                  <td>{dasha.start}</td>
                  <td>{dasha.end}</td>
                  <td>
                    {dasha.active ? (
                      <span className="active-period-badge">Active</span>
                    ) : (
                      <span className="period-status">
                        {Number(dasha.end) < 2026 ? "Completed" : "Upcoming"}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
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
        return (
          <BirthChartPanel
            onDownloadChart={handleDownloadChart}
          />
        );
      case "Planetary Positions":
        return <PlanetsPanel />;
      case "Houses & Bhavas":
        return <HousesPanel />;
      case "Dasha":
        return <DashaPanel />;
      default:
        return (
          <OverviewPanel
            onDownloadChart={handleDownloadChart}
          />
        );
    }
  };

  return (
    <main className="kundli-report-page">
      <div className="kundli-report-container">
        <nav className="kundli-report-breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/kundli">Kundli</Link>
          <span>/</span>
          <Link href="/kundli">Create Kundli</Link>
          <span>/</span>
          <strong>Kundli Result</strong>
        </nav>

        <header className="kundli-report-heading">
          <div className="kundli-report-heading-text">
            <div className="kundli-title-row">
              <h1>Your Birth Kundli</h1>
              <span className="kundli-system-badge">Vedic System</span>
            </div>
            <p>
              Detailed astrological blueprint based on your exact time and
              planetary coordinates.
            </p>
          </div>

          <div className="kundli-report-actions">
            <Link
              href={editHref}
              className="report-action-button report-action-secondary"
            >
              <Pencil size={15} />
              Edit Birth Details
            </Link>
            <button
              type="button"
              className="report-action-button report-action-primary"
              onClick={handlePrintReport}
            >
              <Download size={16} />
              Download Kundli PDF
            </button>
          </div>
        </header>

        <section className="kundli-report-particulars" aria-label="Birth particulars">
          <div className="report-particular">
            <span>FULL NAME</span>
            <strong>{details.name}</strong>
          </div>
          <div className="report-particular">
            <span>BIRTH DATE & TIME</span>
            <strong>{getBirthDate(details)} • {details.time} {details.meridiem}</strong>
          </div>
          <div className="report-particular">
            <span>PLACE OF BIRTH</span>
            <strong>{details.place}</strong>
          </div>
          <div className="report-particular">
            <span>LAGNA (ASCENDANT)</span>
            <strong>Leo (Simha)</strong>
          </div>
          <div className="report-particular">
            <span>MOON SIGN</span>
            <strong>Pisces (Meena)</strong>
          </div>
          <div className="report-particular">
            <span>NAKSHATRA</span>
            <strong>Revati (Pada 2)</strong>
          </div>
        </section>

        <div
          className="kundli-report-tabs"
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
                className={selected ? "is-active" : ""}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div
          className="kundli-report-tab-panel"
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
