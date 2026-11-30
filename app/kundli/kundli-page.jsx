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
const YEARS = Array.from({ length: 85 }, (_, i) => String(2026 - i));

export default function KundliPage({ initialDetails = {} }) {
  const router = useRouter();
  const [fullName, setFullName] = useState(initialDetails.name || "");
  const [gender, setGender] = useState(initialDetails.gender || "");
  const [day, setDay] = useState(initialDetails.day || "");
  const [month, setMonth] = useState(initialDetails.month || "");
  const [year, setYear] = useState(initialDetails.year || "");
  const [time, setTime] = useState(initialDetails.time || "");
  const [meridiem, setMeridiem] = useState(initialDetails.meridiem || "");

  const [searchLocation, setSearchLocation] = useState(initialDetails.place || "");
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
    <main className="kundli-page">
      <div className="kundli-container">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="kundli-breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">/</span>
          <span className="current">Kundli</span>
        </nav>

        {/* Top Header / Eyebrow */}
        <header className="kundli-intro">
          <div className="kundli-engine-badge">
            <Sparkles size={13} />
            <span>VEDIC ASTROLOGY ENGINE V4.2</span>
          </div>
          <h1 className="kundli-title">Create Your Birth Kundli</h1>
          <p className="kundli-subtitle">
            Generate your precise Janam Kundli based on authentic Vedic
            calculations, Lahiri Ayanamsa, and exact ephemeris coordinates for
            profound life insights.
          </p>
        </header>

        {/* Main 2-Column Grid */}
        <div className="kundli-main-grid">
          {/* Left Column: Form Card */}
          <section
            className="birth-particulars-card"
            aria-labelledby="form-card-title"
          >
            {/* Header of Form */}
            <div className="card-header-row">
              <div className="header-left-meta">
                <div className="calendar-icon-box">
                  <CalendarDays size={20} />
                </div>
                <div className="header-text-group">
                  <h2 id="form-card-title">Birth Particulars</h2>
                  <p>Enter exact details for accurate chart rendering</p>
                </div>
              </div>
              <span className="confidential-pill">100% Confidential</span>
            </div>

            <form onSubmit={handleGenerate}>
              {/* Full Name */}
              <div className="form-field-group">
                <div className="field-label-row">
                  <label htmlFor="fullName" className="field-label">
                    Full Name
                  </label>
                  <span className="field-helper">As per birth certificate</span>
                </div>
                <div className="input-with-icon">
                  <Contact size={18} className="input-leading-icon" />
                  <input
                    id="fullName"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your name"
                    className="kundli-input"
                  />
                </div>
              </div>

              {/* Gender */}
              <div className="form-field-group">
                <div className="field-label-row">
                  <span className="field-label">Gender</span>
                </div>
                <div
                  className="gender-selector"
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
                        className={`gender-option ${isSelected ? "is-selected" : ""}`}
                      >
                        <span className="radio-dot">
                          {isSelected && <span className="radio-dot-inner" />}
                        </span>
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date of Birth */}
              <div className="form-field-group">
                <div className="field-label-row">
                  <label className="field-label">Date of Birth</label>
                </div>
                <div className="date-selector-row">
                  {/* Day */}
                  <div className="select-wrapper">
                    <select
                      aria-label="Birth Day"
                      value={day}
                      onChange={(e) => setDay(e.target.value)}
                      className="kundli-select"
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
                    <ChevronDown size={16} className="select-chevron" />
                  </div>

                  {/* Month */}
                  <div className="select-wrapper">
                    <select
                      aria-label="Birth Month"
                      value={month}
                      onChange={(e) => setMonth(e.target.value)}
                      className="kundli-select"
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
                    <ChevronDown size={16} className="select-chevron" />
                  </div>

                  {/* Year */}
                  <div className="select-wrapper">
                    <select
                      aria-label="Birth Year"
                      value={year}
                      onChange={(e) => setYear(e.target.value)}
                      className="kundli-select"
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
                    <ChevronDown size={16} className="select-chevron" />
                  </div>
                </div>
              </div>

              {/* Time of Birth */}
              <div className="form-field-group">
                <div className="field-label-row">
                  <label htmlFor="timeOfBirth" className="field-label">
                    Time of Birth
                  </label>
                  <span className="field-helper">
                    Approximate time is also acceptable
                  </span>
                </div>
                <div className="time-selector-row">
                  <div className="time-input-box">
                    <Clock size={17} className="input-leading-icon" />
                    <input
                      id="timeOfBirth"
                      type="text"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      placeholder="HH : MM"
                      className="kundli-input"
                    />
                  </div>
                  <div className="select-wrapper">
                    <select
                      aria-label="Meridiem (AM/PM)"
                      value={meridiem}
                      onChange={(e) => setMeridiem(e.target.value)}
                      className="kundli-select"
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                    <ChevronDown size={16} className="select-chevron" />
                  </div>
                </div>
              </div>

              {/* Place of Birth */}
              <div className="form-field-group">
                <div className="field-label-row">
                  <label htmlFor="birthPlace" className="field-label">
                    Place of Birth (Location)
                  </label>
                </div>
                <div className="location-input-container">
                  <div className="input-with-icon">
                    <MapPin size={18} className="input-leading-icon" />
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
                      className="kundli-input"
                      required
                    />
                    {selectedLocation && (
                      <CheckCircle2 size={18} className="input-trailing-icon" />
                    )}
                  </div>

                  {/* Autocomplete Dropdown */}
                  {showLocationDropdown && filteredLocations.length > 0 && (
                    <div className="location-dropdown-menu">
                      {filteredLocations.map((item) => (
                        <div
                          key={item.city}
                          className="location-dropdown-item"
                          onClick={() => handleSelectLocation(item)}
                        >
                          <div>
                            <strong>{item.city}</strong>
                            <div>
                              <small>{item.coords}</small>
                            </div>
                          </div>
                          <span className="select-badge-text">Select</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Confirmed Location Badge */}
                {/* {selectedLocation && (
                  <div className="confirmed-location-card">
                    <div className="confirmed-location-left">
                      <div className="confirmed-nav-icon">
                        <Navigation size={15} />
                      </div>
                      <div>
                        <div className="confirmed-title">{selectedLocation.city}</div>
                        <div className="confirmed-meta">
                          Exact Ephemeris Match: {selectedLocation.coords}
                        </div>
                      </div>
                    </div>
                    <span className="selected-badge-pill">SELECTED</span>
                  </div>
                )} */}
              </div>

              {/* Swiss Ephemeris Precision Box */}
              <div className="ephemeris-precision-card">
                <ShieldCheck size={22} className="ephemeris-icon" />
                <div className="ephemeris-content">
                  <h4>Swiss Ephemeris High Precision</h4>
                  <p>Calculated using true ayanamsa</p>
                  <p>positioning and precise</p>
                  <p>geographic</p>
                  <p>coordinates for absolute</p>
                  <p>astrological accuracy.</p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="form-actions-row">
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-reset"
                >
                  Reset Form
                </button>
                <button
                  type="submit"
                  disabled={isGenerating}
                  className="btn-generate"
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
            className="kundli-features-column"
            aria-labelledby="features-title"
          >
            <header className="features-header">
              <span className="features-eyebrow">COMPREHENSIVE REPORT</span>
              <h2 id="features-title">What You'll Get in Your Kundli</h2>
              <p>
                Your detailed 40+ page Vedic horoscope report covers all crucial
                dimensions of life.
              </p>
            </header>

            {/* 4 Feature Benefit Cards */}
            <div className="feature-cards-stack">
              {/* Card 1 */}
              <article className="feature-benefit-card">
                <div className="feature-icon-badge">
                  <LayoutGrid size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body">
                  <div className="feature-num-tag">01 • GEOMETRY</div>
                  <h3>Birth Chart (Lagna Chart)</h3>
                  <p>
                    Detailed graphical representation of planetary placements in
                    the 12 houses at the exact moment of your birth.
                  </p>
                </div>
              </article>

              {/* Card 2 */}
              <article className="feature-benefit-card">
                <div className="feature-icon-badge">
                  <Globe2 size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body">
                  <div className="feature-num-tag">02 • GRAHAS</div>
                  <h3>Planetary Positions</h3>
                  <p>
                    Deep analysis of Sun, Moon, Mars, Mercury, Jupiter, Venus,
                    Saturn, Rahu, and Ketu along with degrees and dignity.
                  </p>
                </div>
              </article>

              {/* Card 3 */}
              <article className="feature-benefit-card">
                <div className="feature-icon-badge">
                  <Home size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body">
                  <div className="feature-num-tag">03 • DOMAINS</div>
                  <h3>Houses & Bhavas</h3>
                  <p>
                    Insights into wealth, career, marriage, education, and
                    health governed by the 12 distinct astrological houses.
                  </p>
                </div>
              </article>

              {/* Card 4 */}
              <article className="feature-benefit-card">
                <div className="feature-icon-badge">
                  <GraphPath size={20} color="#7D5800" />
                </div>
                <div className="feature-card-body">
                  <div className="feature-num-tag">04 • TIMELINE</div>
                  <h3>Dasha Analysis</h3>
                  <p>
                    Comprehensive planetary periods (Mahadasha and Antardasha)
                    guiding timing of major life events and opportunities.
                  </p>
                </div>
              </article>
            </div>

            {/* Bottom Trust Card */}
            <aside className="kundli-trust-card">
              <div className="trust-check-icon">
                <BadgeCheck size={20} />
              </div>
              <div className="trust-card-body">
                <h4>Over 2.5 Million Kundlis Generated</h4>
                <p>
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
