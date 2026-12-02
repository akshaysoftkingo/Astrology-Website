"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  CheckCircle2,
  ChevronDown,
  Clock,
  Contact,
  Globe2,
  GraphPath,
  Home,
  LayoutGrid,
  Loader2,
  MapPin,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import "./kundli.css";

const CITY_DATABASE = [
  {
    city: "New Delhi, Delhi, India",
    coords: "28.6139° N, 77.2090° E (IST +5:30)",
  },
  {
    city: "Mumbai, Maharashtra, India",
    coords: "19.0760° N, 72.8777° E (IST +5:30)",
  },
  {
    city: "Bengaluru, Karnataka, India",
    coords: "12.9716° N, 77.5946° E (IST +5:30)",
  },
  {
    city: "Kolkata, West Bengal, India",
    coords: "22.5726° N, 88.3639° E (IST +5:30)",
  },
  {
    city: "Chennai, Tamil Nadu, India",
    coords: "13.0827° N, 80.2707° E (IST +5:30)",
  },
  {
    city: "Varanasi, Uttar Pradesh, India",
    coords: "25.3176° N, 82.9739° E (IST +5:30)",
  },
  {
    city: "Jaipur, Rajasthan, India",
    coords: "26.9124° N, 75.7873° E (IST +5:30)",
  },
  {
    city: "Pune, Maharashtra, India",
    coords: "18.5204° N, 73.8567° E (IST +5:30)",
  },
  {
    city: "Ahmedabad, Gujarat, India",
    coords: "23.0225° N, 72.5714° E (IST +5:30)",
  },
  {
    city: "London, Greater London, United Kingdom",
    coords: "51.5074° N, 0.1278° W (GMT +0:00)",
  },
  {
    city: "New York, NY, United States",
    coords: "40.7128° N, 74.0060° W (EST -5:00)",
  },
];

const MONTHS = [
  { value: "01", label: "January" },
  { value: "02", label: "February" },
  { value: "03", label: "March" },
  { value: "04", label: "April" },
  { value: "05", label: "May" },
  { value: "06", label: "June" },
  { value: "07", label: "July" },
  { value: "08", label: "August" },
  { value: "09", label: "September" },
  { value: "10", label: "October" },
  { value: "11", label: "November" },
  { value: "12", label: "December" },
];

const DAYS = Array.from({ length: 31 }, (_, i) =>
  String(i + 1).padStart(2, "0"),
);
const currentYear = new Date().getFullYear();
const YEARS = Array.from({ length: 85 }, (_, i) =>
  String(currentYear - i),
);

export default function KundliPage({ initialDetails = {} }) {
  const router = useRouter();
  const [fullName, setFullName] = useState(initialDetails.name || "");
  const [gender, setGender] = useState(initialDetails.gender || "");
  const [day, setDay] = useState(initialDetails.day || "");
  const [month, setMonth] = useState(initialDetails.month || "");
  const [year, setYear] = useState(initialDetails.year || "");
  const [time, setTime] = useState(initialDetails.time || "");
  const [meridiem, setMeridiem] = useState(initialDetails.meridiem || "AM");

  const [searchLocation, setSearchLocation] = useState(
    initialDetails.place || "",
  );
  const [selectedLocation, setSelectedLocation] = useState(
    initialDetails.place ? { city: initialDetails.place, coords: "" } : null,
  );
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);

  const [isGenerating, setIsGenerating] = useState(false);

  const filteredLocations = CITY_DATABASE.filter((item) =>
    item.city.toLowerCase().includes(searchLocation.toLowerCase()),
  );

  const handleSelectLocation = (loc) => {
    setSelectedLocation(loc);
    setSearchLocation(loc.city);
    setShowLocationDropdown(false);
  };

  const handleReset = () => {
    setFullName("");
    setGender("");
    setDay("");
    setMonth("");
    setYear("");
    setTime("");
    setMeridiem("");
    setSearchLocation("");
    setSelectedLocation(null);
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    setIsGenerating(true);

    const params = new URLSearchParams({
      name: fullName.trim(),
      gender,
      day,
      month,
      year,
      time: time.trim(),
      meridiem,
      place: selectedLocation?.city || searchLocation.trim(),
    });

    setTimeout(() => {
      router.push(`/kundli/report?${params.toString()}`);
    }, 850);
  };

  return (
    <main className="kundli-page min-h-screen px-8 pt-8 pb-20 bg-[#fbf8fc] text-[#1b1b1e] font-inter border-b border-[#d5c4ad4d]">
      <div className="kundli-container w-full max-w-[1428px] mx-auto">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="kundli-breadcrumb flex items-center gap-2 text-[13.5px] text-[#7a7062] mb-7"
        >
          <Link
            href="/"
            className="text-[#655b4d] no-underline hover:text-[#1b1b1e] transition-colors duration-150"
          >
            Home
          </Link>
          <span className="sep text-[#a89d8f] text-[13px]">/</span>
          <span className="current text-[#504534] font-normal">Kundli</span>
        </nav>

        {/* Top Header / Eyebrow */}
        <header className="kundli-intro mb-9">
          <div className="kundli-engine-badge inline-flex items-center gap-[7px] bg-[#efa22433] text-[#7d5800] px-[14px] py-[5px] rounded-full text-[11.5px] tracking-[0.8px] uppercase mb-[14px] border border-[rgba(242,174,30,0.22)]">
            <Sparkles size={13} className="text-[#c5860d]" />
            <span>VEDIC ASTROLOGY ENGINE V4.2</span>
          </div>
          <h1 className="kundli-title text-[clamp(32px,3.8vw,42px)] font-extrabold text-[#1b1b1e] leading-[1.15] tracking-[-0.025em] m-0 mb-3">
            Create Your Birth Kundli
          </h1>
          <p className="kundli-subtitle text-[15px] leading-[1.6] text-[#504534] max-w-[660px] m-0">
            Generate your precise Janam Kundli based on authentic Vedic
            calculations, Lahiri Ayanamsa, and exact ephemeris coordinates for
            profound life insights.
          </p>
        </header>

        {/* Main 2-Column Grid */}
        <div className="kundli-main-grid grid grid-cols-[1.12fr_0.88fr] gap-[45px] items-start">
          {/* Left Column: Form Card */}
          <section
            className="birth-particulars-card bg-white rounded-[32px] border border-[#eee8df] p-[34px] shadow-[0_6px_28px_-6px_rgba(45,33,20,0.04)]"
            aria-labelledby="form-card-title"
          >
            {/* Header of Form */}
            <div className="card-header-row flex items-center justify-between gap-4 mb-7">
              <div className="header-left-meta flex items-center gap-[14px]">
                <div className="calendar-icon-box w-11 h-11 rounded-full bg-[#efa2244d] flex items-center justify-center text-[#7d5800] flex-shrink-0">
                  <CalendarDays size={20} />
                </div>
                <div className="header-text-group">
                  <h2
                    id="form-card-title"
                    className="text-lg font-[750] text-[#1b1b1e] m-0 mb-[3px]"
                  >
                    Birth Particulars
                  </h2>
                  <p className="text-sm text-[#504534] m-0">
                    Enter exact details for accurate chart rendering
                  </p>
                </div>
              </div>
              <span className="confidential-pill bg-[#f6f2f7] text-[#504534] text-[11.5px] font-semibold px-3 py-[5px] rounded-full whitespace-nowrap">
                100% Confidential
              </span>
            </div>

            <form onSubmit={handleGenerate}>
              {/* Full Name */}
              <div className="form-field-group mb-[22px]">
                <div className="field-label-row flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="fullName"
                    className="field-label text-[15px] font-semibold text-[#1b1b1e]"
                  >
                    Full Name
                  </label>
                  <span className="field-helper text-[13px] text-[#7d5800]">
                    As per birth certificate
                  </span>
                </div>
                <div className="input-with-icon relative flex items-center">
                  <Contact
                    size={18}
                    className="input-leading-icon absolute left-[14px] text-[#9c9183] pointer-events-none"
                  />
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="kundli-input w-full h-12 bg-[#fbf8fc] border border-[#d5c4ad66] rounded-[32px] pl-11 pr-4 text-sm text-[#1b1b1e] font-medium outline-none transition-all duration-150 hover:border-[#d8cfc2] hover:bg-white focus:bg-white focus:border-[#7d5800]"
                  />
                </div>
              </div>

              {/* Gender */}
              <div className="form-field-group mb-[22px]">
                <div className="field-label-row flex items-baseline justify-between mb-2">
                  <span className="field-label text-[15px] font-semibold text-[#1b1b1e]">
                    Gender
                  </span>
                </div>
                <div
                  className="gender-selector grid grid-cols-3 gap-3"
                  role="radiogroup"
                  aria-label="Gender selection"
                >
                  {["Male", "Female", "Other"].map((item) => {
                    const isSelected = gender === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setGender(item)}
                        className={`gender-option h-[46px] flex items-center justify-center gap-2 rounded-full bg-[#fbf8fc] border border-[#e7e2d9] cursor-pointer text-[13.5px] font-semibold text-[#4b4236] transition-all duration-150 user-select-none hover:bg-white hover:border-[#d8cfc2] ${isSelected ? "is-selected bg-[#fcf8ee] border-[#7d5800] text-[#1b1b1e] shadow-[0_2px_8px_rgba(201,152,57,0.1)]" : ""}`}
                      >
                        <span
                          className={`radio-dot w-[14px] h-[14px] rounded-full border-[1.5px] flex items-center justify-center flex-shrink-0 transition-colors duration-150 ${isSelected ? "border-[#a76d09]" : "border-[#a89d8f]"}`}
                        >
                          {isSelected && (
                            <span className="radio-dot-inner w-[7px] h-[7px] rounded-full bg-[#a76d09]" />
                          )}
                        </span>
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date of Birth */}
              <div className="form-field-group mb-[22px]">
                <div className="field-label-row flex items-baseline justify-between mb-2">
                  <label className="field-label text-[15px] font-semibold text-[#1b1b1e]">
                    Date of Birth
                  </label>
                </div>
                <div className="date-selector-row grid grid-cols-[1fr_1.35fr_1fr] gap-[10px]">
                  {/* Day */}
                  <div className="select-wrapper relative flex items-center">
                    <select
                      aria-label="Birth Day"
                      value={day}
                      onChange={(e) => setDay(e.target.value)}
                      className="kundli-select w-full h-12 bg-[#fbf8fc] border border-[#d5c4ad66] rounded-[32px] pl-[14px] pr-8 text-sm font-medium text-[#1b1b1e] appearance-none cursor-pointer outline-none transition-all duration-150 hover:border-[#d8cfc2] hover:bg-white focus:bg-white focus:border-[#7d5800]"
                      required
                    >
                      <option value="" disabled>
                        Day
                      </option>
                      {DAYS.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="select-chevron absolute right-3 text-[#8c8172] pointer-events-none"
                    />
                  </div>

                  {/* Month */}
                  <div className="select-wrapper relative flex items-center">
                    <select
                      aria-label="Birth Month"
                      value={month}
                      onChange={(e) => setMonth(e.target.value)}
                      className="kundli-select w-full h-12 bg-[#fbf8fc] border border-[#d5c4ad66] rounded-[32px] pl-[14px] pr-8 text-sm font-medium text-[#1b1b1e] appearance-none cursor-pointer outline-none transition-all duration-150 hover:border-[#d8cfc2] hover:bg-white focus:bg-white focus:border-[#7d5800]"
                      required
                    >
                      <option value="" disabled>
                        Month
                      </option>
                      {MONTHS.map((m) => (
                        <option key={m.value} value={m.value}>
                          {m.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="select-chevron absolute right-3 text-[#8c8172] pointer-events-none"
                    />
                  </div>

                  {/* Year */}
                  <div className="select-wrapper relative flex items-center">
                    <select
                      aria-label="Birth Year"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="kundli-select w-full h-12 bg-[#fbf8fc] border border-[#d5c4ad66] rounded-[32px] pl-[14px] pr-8 text-sm font-medium text-[#1b1b1e] appearance-none cursor-pointer outline-none transition-all duration-150 hover:border-[#d8cfc2] hover:bg-white focus:bg-white focus:border-[#7d5800]"
                      required
                    >
                      <option value="" disabled>
                        Year
                      </option>
                      {YEARS.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={16}
                      className="select-chevron absolute right-3 text-[#8c8172] pointer-events-none"
                    />
                  </div>
                </div>
              </div>

              {/* Time of Birth */}
              <div className="form-field-group mb-[22px]">
                <div className="field-label-row flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="timeOfBirth"
                    className="field-label text-[15px] font-semibold text-[#1b1b1e]"
                  >
                    Time of Birth
                  </label>
                  <span className="field-helper text-[13px] text-[#7d5800]">
                    Approximate time is also acceptable
                  </span>
                </div>
                <div className="time-selector-row grid grid-cols-[1fr_110px] gap-3">
                  <div className="time-input-box relative flex items-center">
                    <Clock
                      size={17}
                      className="input-leading-icon absolute left-[14px] text-[#9c9183] pointer-events-none"
                    />
                    <input
                      id="timeOfBirth"
                      type="text"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      placeholder="HH : MM"
                      className="kundli-input w-full h-12 bg-[#fbf8fc] border border-[#d5c4ad66] rounded-[32px] pl-11 pr-4 text-sm text-[#1b1b1e] font-medium outline-none transition-all duration-150 hover:border-[#d8cfc2] hover:bg-white focus:bg-white focus:border-[#7d5800]"
                    />
                  </div>
                  <div className="select-wrapper relative flex items-center">
                    <select
                      aria-label="Meridiem (AM/PM)"
                      value={meridiem}
                      onChange={(e) => setMeridiem(e.target.value)}
                      className="kundli-select w-full h-12 bg-[#fbf8fc] border border-[#d5c4ad66] rounded-[32px] pl-[14px] pr-8 text-sm font-medium text-[#1b1b1e] appearance-none cursor-pointer outline-none transition-all duration-150 hover:border-[#d8cfc2] hover:bg-white focus:bg-white focus:border-[#7d5800]"
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                    <ChevronDown
                      size={16}
                      className="select-chevron absolute right-3 text-[#8c8172] pointer-events-none"
                    />
                  </div>
                </div>
              </div>

              {/* Place of Birth */}
              <div className="form-field-group mb-[22px]">
                <div className="field-label-row flex items-baseline justify-between mb-2">
                  <label
                    htmlFor="birthPlace"
                    className="field-label text-[15px] font-semibold text-[#1b1b1e]"
                  >
                    Place of Birth (Location)
                  </label>
                </div>
                <div className="location-input-container relative">
                  <div className="input-with-icon relative flex items-center">
                    <MapPin
                      size={18}
                      className="input-leading-icon absolute left-[14px] text-[#9c9183] pointer-events-none"
                    />
                    <input
                      id="birthPlace"
                      type="text"
                      value={searchLocation}
                      onFocus={() => setShowLocationDropdown(true)}
                      onChange={(e) => {
                        setSearchLocation(e.target.value);
                        setSelectedLocation(null);
                        setShowLocationDropdown(true);
                      }}
                      placeholder="Enter your location"
                      className="kundli-input w-full h-12 bg-[#fbf8fc] border border-[#d5c4ad66] rounded-[32px] pl-11 pr-4 text-sm text-[#1b1b1e] font-medium outline-none transition-all duration-150 hover:border-[#d8cfc2] hover:bg-white focus:bg-white focus:border-[#7d5800]"
                      required
                    />
                    {selectedLocation && (
                      <CheckCircle2
                        size={18}
                        className="input-trailing-icon absolute right-[14px] text-[#8a7c6a] pointer-events-none"
                      />
                    )}
                  </div>

                  {/* Autocomplete Dropdown */}
                  {showLocationDropdown && filteredLocations.length > 0 && (
                    <div className="location-dropdown-menu absolute top-[calc(100%+4px)] left-0 right-0 bg-white border border-[#d5c4ad66] rounded-[32px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] max-h-[220px] overflow-y-auto z-40 p-1.5">
                      {filteredLocations.map((item) => (
                        <div
                          key={item.city}
                          className="location-dropdown-item flex items-center justify-between px-3 py-[9px] rounded-lg cursor-pointer text-[13px] text-[#1b1b1e] transition-colors duration-100 hover:bg-[#fbf6ec]"
                          onClick={() => handleSelectLocation(item)}
                        >
                          <div>
                            <strong>{item.city}</strong>
                            <div>
                              <small className="text-[#8c8172] text-[11px]">
                                {item.coords}
                              </small>
                            </div>
                          </div>
                          <span className="select-badge-text">Select</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Swiss Ephemeris Precision Box */}
              <div className="ephemeris-precision-card flex items-start gap-3 bg-[#f6f2f7cc] border border-[#d5c4ad4d] rounded-[48px] px-[18px] py-4 my-6 mb-[26px]">
                <ShieldCheck
                  size={22}
                  className="ephemeris-icon text-[#695d4d] flex-shrink-0 mt-[2px]"
                />
                <div className="ephemeris-content">
                  <h4 className="text-sm font-semibold text-[#1b1b1e] m-0 mb-[3px]">
                    Swiss Ephemeris High Precision
                  </h4>
                  <p className="text-sm leading-[1.55] text-[#504534] m-0">
                    Calculated using true ayanamsa
                  </p>
                  <p className="text-sm leading-[1.55] text-[#504534] m-0">
                    positioning and precise
                  </p>
                  <p className="text-sm leading-[1.55] text-[#504534] m-0">
                    geographic
                  </p>
                  <p className="text-sm leading-[1.55] text-[#504534] m-0">
                    coordinates for absolute
                  </p>
                  <p className="text-sm leading-[1.55] text-[#504534] m-0">
                    astrological accuracy.
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="form-actions-row flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-reset h-12 px-6 rounded-[32px] bg-[#fbf8fc] border border-[#d5c4ad99] text-[#3b3327] text-sm font-semibold cursor-pointer transition-all duration-150 whitespace-nowrap hover:bg-[#f8f6f2] hover:border-[#d1c9bd]"
                >
                  Reset Form
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="btn-generate flex-1 h-12 flex items-center justify-center gap-2 bg-[#f5b225] rounded-[32px] text-[#241905] text-sm font-[750] cursor-pointer transition-all duration-150 whitespace-nowrap"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      <span>Calculating Ephemeris...</span>
                    </>
                  ) : (
                    <>
                      <span className="text-[#624400]">Generate Kundli</span>
                      <ArrowRight size={17} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </section>

          {/* Right Column: Features Overview */}
          <section
            className="kundli-features-column pl-1"
            aria-labelledby="features-title"
          >
            <header className="features-header mb-6">
              <span className="features-eyebrow inline-block text-[11px] font-semibold tracking-[0.9px] text-[#7d5800] uppercase mb-[6px]">
                COMPREHENSIVE REPORT
              </span>
              <h2
                id="features-title"
                className="text-[32px] font-semibold text-[#1b1b1e] m-0 mb-2 tracking-[-0.015em]"
              >
                What You&apos;ll Get in Your Kundli
              </h2>
              <p className="text-base leading-[1.55] text-[#504534] m-0">
                Your detailed 40+ page Vedic horoscope report covers all crucial
                dimensions of life.
              </p>
            </header>

            {/* 4 Feature Benefit Cards */}
            <div className="feature-cards-stack flex flex-col gap-[14px] mb-5">
              {/* Card 1 */}
              <article className="feature-benefit-card bg-white border border-[#d5c4ad33] rounded-[32px] px-[22px] py-[18px] flex items-start gap-4 shadow-[0_2px_12px_#0000000d] transition-all duration-150">
                <div className="feature-icon-badge w-11 h-11 rounded-full bg-[#fdf3df] text-[#b77b10] flex items-center justify-center flex-shrink-0 mt-[2px]">
                  <LayoutGrid size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body flex-1">
                  <div className="feature-num-tag text-[11px] font-extrabold tracking-[0.7px] text-[#7d5800] uppercase mb-[3px]">
                    01 • GEOMETRY
                  </div>
                  <h3 className="text-xl font-semibold text-[#1b1b1e] m-0 mb-[5px]">
                    Birth Chart (Lagna Chart)
                  </h3>
                  <p className="text-sm leading-[1.5] text-[#504534] m-0">
                    Detailed graphical representation of planetary placements in
                    the 12 houses at the exact moment of your birth.
                  </p>
                </div>
              </article>

              {/* Card 2 */}
              <article className="feature-benefit-card bg-white border border-[#d5c4ad33] rounded-[32px] px-[22px] py-[18px] flex items-start gap-4 shadow-[0_2px_12px_#0000000d] transition-all duration-150">
                <div className="feature-icon-badge w-11 h-11 rounded-full bg-[#fdf3df] text-[#b77b10] flex items-center justify-center flex-shrink-0 mt-[2px]">
                  <Globe2 size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body flex-1">
                  <div className="feature-num-tag text-[11px] font-extrabold tracking-[0.7px] text-[#7d5800] uppercase mb-[3px]">
                    02 • GRAHAS
                  </div>
                  <h3 className="text-xl font-semibold text-[#1b1b1e] m-0 mb-[5px]">
                    Planetary Positions
                  </h3>
                  <p className="text-sm leading-[1.5] text-[#504534] m-0">
                    Deep analysis of Sun, Moon, Mars, Mercury, Jupiter, Venus,
                    Saturn, Rahu, and Ketu along with degrees and dignity.
                  </p>
                </div>
              </article>

              {/* Card 3 */}
              <article className="feature-benefit-card bg-white border border-[#d5c4ad33] rounded-[32px] px-[22px] py-[18px] flex items-start gap-4 shadow-[0_2px_12px_#0000000d] transition-all duration-150">
                <div className="feature-icon-badge w-11 h-11 rounded-full bg-[#fdf3df] text-[#b77b10] flex items-center justify-center flex-shrink-0 mt-[2px]">
                  <Home size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body flex-1">
                  <div className="feature-num-tag text-[11px] font-extrabold tracking-[0.7px] text-[#7d5800] uppercase mb-[3px]">
                    03 • DOMAINS
                  </div>
                  <h3 className="text-xl font-semibold text-[#1b1b1e] m-0 mb-[5px]">
                    Houses & Bhavas
                  </h3>
                  <p className="text-sm leading-[1.5] text-[#504534] m-0">
                    Insights into wealth, career, marriage, education, and
                    health governed by the 12 distinct astrological houses.
                  </p>
                </div>
              </article>

              {/* Card 4 */}
              <article className="feature-benefit-card bg-white border border-[#d5c4ad33] rounded-[32px] px-[22px] py-[18px] flex items-start gap-4 shadow-[0_2px_12px_#0000000d] transition-all duration-150">
                <div className="feature-icon-badge w-11 h-11 rounded-full bg-[#fdf3df] text-[#b77b10] flex items-center justify-center flex-shrink-0 mt-[2px]">
                  <GraphPath size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body flex-1">
                  <div className="feature-num-tag text-[11px] font-extrabold tracking-[0.7px] text-[#7d5800] uppercase mb-[3px]">
                    04 • TIMELINE
                  </div>
                  <h3 className="text-xl font-semibold text-[#1b1b1e] m-0 mb-[5px]">
                    Dasha Analysis
                  </h3>
                  <p className="text-sm leading-[1.5] text-[#504534] m-0">
                    Comprehensive planetary periods (Mahadasha and Antardasha)
                    guiding timing of major life events and opportunities.
                  </p>
                </div>
              </article>
            </div>

            {/* Bottom Trust Card */}
            <aside className="kundli-trust-card bg-[#f6f2f7] border border-[#d5c4ad4d] rounded-[20px] px-5 py-4 flex items-center gap-[14px]">
              <div className="trust-check-icon w-9 h-9 rounded-full bg-[#10b9811a] text-[#059669] flex items-center justify-center flex-shrink-0">
                <BadgeCheck size={20} />
              </div>
              <div className="trust-card-body">
                <h4 className="text-[15px] font-semibold text-[#1b1b1e] m-0 mb-[2px]">
                  Over 2.5 Million Kundlis Generated
                </h4>
                <p className="text-sm text-[#504534] m-0">
                  Trusted by Vedic scholars and seekers worldwide for absolute
                  calculation precision.
                </p>
              </div>
            </aside>
          </section>
        </div>
      </div>
    </main>
  );
}
