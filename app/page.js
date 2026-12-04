"use client";

import { useState } from "react";

import Link from "next/link";

import {
  ArrowRight,
  BadgeCheck,
  Compass,
  LockKeyhole,
  MoveRight,
  PhoneCall,
  Zap,
  Phone,
  MessageCircleQuestionMark,
} from "lucide-react";

import SectionHeading from "../components/homePage/SectionHeading";
import ServiceCard from "../components/homePage/ServiceCard";
import AstrologerCard from "../components/homePage/AstrologerCard";
import ZodiacCard from "../components/horoscope/ZodiacCard";
import ImageCard from "../components/homePage/ImageCard";
import TrustCard from "../components/homePage/TrustCard";
import TestimonialCard from "../components/homePage/TestimonialCard";
import HeroIllustration from "../components/homePage/HeroIllustration";
import KundliSection from "../components/homePage/KundliSection";

import {
  services,
  astrologers,
  signs,
  trustItems,
  testimonials,
} from "@/data/homepage";
import { featuredPujas } from "@/data/puja";
import { products } from "@/data/store";

export default function AstrologyHomePage() {
  const [filter, setFilter] = useState("All Experts");
  const [selectedSign, setSelectedSign] = useState(null);
  const filters = [
    "All Experts",
    "Vedic",
    "Tarot Reading",
    "Numerology",
    "Vastu Shastra",
    "Palmistry",
  ];
  const shownAstrologers = astrologers.filter(
    (expert) =>
      filter === "All Experts" ||
      expert.specialty
        .toLowerCase()
        .includes(filter.replace(" Reading", "").toLowerCase()),
  );
  return (
    <>
      <main className="site-shell">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="rating-pill">
              <span>★</span> Rated 4.9/5 by 2.5M+ Seekers across India
            </div>
            <h1 className="page-title text-[20px]">
              Find Clarity and
              <br />
              Guidance for Your Life
            </h1>
            <p className="page-description">
              Connect with certified Vedic astrologers, Tarot readers, and
              Numerologists for authentic 1-on-1 private consultations. Get
              personalized answers to career, love, health, and life decisions.
            </p>
            <div className="hero-actions">
              <Link
                className="button button--gold button--large"
                href="/astrologers"
              >
                <PhoneCall size={18} />
                Talk to an Astrologer
              </Link>
              <Link
                className="button button--white button--large"
                href="/horoscope"
              >
                <Compass size={20} className="text-[#7D5800]" />
                Explore Your Horoscope
              </Link>
            </div>
            <div className="hero-stats">
              <div>
                <div className="bg-[#EFAE2433] p-3 rounded-full">
                  <BadgeCheck size={20} className="text-[#7D5800]" />
                </div>
                <strong>
                  1,500+<small>Verified Gurus</small>
                </strong>
              </div>
              <div>
                <span className="stat-icon blue">
                  <div className="rounded-full">
                    <LockKeyhole size={20} />
                  </div>
                </span>
                <strong>
                  100%<small>Confidential</small>
                </strong>
              </div>
              <div>
                <span className="stat-icon gray">
                  <Zap size={20} />
                </span>
                <strong>
                  &lt; 60s<small>Instant Connect</small>
                </strong>
              </div>
            </div>
          </div>
          <HeroIllustration />
        </section>

        <section className="section-wrap services-section">
          <SectionHeading
            eyebrow="Comprehensive Discovery"
            title="Explore Astrological Services"
            description="Authentic Vedic solutions tailored for every dimension of your spiritual and earthly journey."
            descriptionRight
          />
          <div className="service-grid">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </section>

        <section className="section-wrap experts-section" id="experts">
          <div className="live-pill">
            <i /> 540+ Online Now
          </div>
          <SectionHeading
            title="Talk to Our Expert Astrologers"
            description="Consult top-rated verified astrologers online via real-time text chat or direct audio call"
            action={{
              label: "View All 1,500+ Astrologers",
              href: "/astrologers",
            }}
          />
          <div
            className="filter-row"
            role="group"
            aria-label="Filter astrologers"
          >
            {filters.map((item) => (
              <button
                key={item}
                className={
                  filter === item ? "filter-chip active" : "filter-chip"
                }
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="expert-grid">
            {shownAstrologers.map((expert) => (
              <AstrologerCard key={expert.name} astrologer={expert} />
            ))}
          </div>
        </section>

        <section className="section-wrap horoscope-section" id="horoscope">
          <SectionHeading
            eyebrow="Daily Planetary Currents"
            title="Your Daily Horoscope"
            description="Choose your zodiac sign for today's celestial guidance on career, love, health, and wealth"
            centered
          />
          <div className="zodiac-grid">
            {signs.map((sign) => (
              <button
                className="zodiac-button"
                key={sign.name}
                onClick={() =>
                  setSelectedSign(selectedSign === sign.name ? null : sign.name)
                }
                aria-pressed={selectedSign === sign.name}
              >
                <ZodiacCard sign={sign} />
              </button>
            ))}
          </div>
          {selectedSign && (
            <div className="horoscope-result">
              <strong>{selectedSign} horoscope:</strong> The stars favor
              thoughtful conversations and steady progress today. Make time for
              what brings you balance.
            </div>
          )}
          <Link
            className="button button--gold button--large horoscope-cta"
            href="/horoscope"
          >
            Read Your Complete Horoscope
            <MoveRight size={18} />
          </Link>
        </section>

        <div className="section-wrap">
          <KundliSection />
        </div>

        <section className="section-wrap content-section">
          <SectionHeading
            eyebrow="Temple Rituals"
            title="Book Vedic Pujas & Sacred Rituals"
            description="Personalized rituals performed by experienced priests at holy temples with your name and sankalp"
            descriptionNoWrap
            action={{ label: "View All 24+ Temple Pujas", href: "/puja" }}
          />
          <div className="puja-grid" id="pujas">
            {featuredPujas.slice(0, 3).map((item) => (
              <ImageCard key={item.title} item={item} kind="puja" />
            ))}
          </div>
        </section>

        <section className="section-wrap content-section">
          <SectionHeading
            eyebrow="Authentic Remedies"
            title="Sacred Spiritual Store"
            description="100% Certified, energized, and lab-tested astrological items backed by authenticity certificates"
            descriptionNoWrap
            action={{
              label: "Explore Entire Store (250+ Items)",
              href: "#store",
            }}
          />
          <div className="product-grid" id="store">
            {products.map((item) => (
              <ImageCard key={item.title} item={item} kind="product" />
            ))}
          </div>
        </section>

        <section className="section-wrap trust-section">
          <SectionHeading
            eyebrow="Uncompromising Trust"
            title={
              <>
                Why 2.5 Million+ Seekers Trust Astro
                <span className="gold-text">Mul</span>
              </>
            }
            description="Ancient wisdom rendered through contemporary security and uncompromising ethics."
            descriptionNoWrap
            centered
          />
          <div className="trust-grid">
            {trustItems.map((item) => (
              <TrustCard key={item.title} item={item} />
            ))}
          </div>
        </section>

        <section className="section-wrap testimonials-section">
          <SectionHeading
            eyebrow="Seeker Journeys"
            title="Real Experiences from Our Seekers"
            action={{
              label: "4.9 Average Seeker Rating",
              stars: 5,
              href: "#reviews",
            }}
          />
          <div className="testimonial-grid" id="reviews">
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </div>
        </section>
      </main>

      <section className="consultation-banner section-wrap" id="contact">
        <div className="consultation-icon">
          <MessageCircleQuestionMark size={22} />
        </div>
        <div className="consultation-copy">
          <strong>First consultation query on your mind?</strong>
          <span>
            Speak with top Vedic Acharyas directly via secure private audio call
            or chat
          </span>
        </div>
        <Link className="button button--gold" href="/astrologers">
          <Phone size={18} />
          Start Consultation
        </Link>
      </section>
    </>
  );
}
