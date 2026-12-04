"use client";

import { useState } from "react";
import Link from "next/link";
import {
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
      <main className="overflow-x-hidden">
        {/* Hero */}
        <section className="mx-auto grid w-full max-w-[1640px] grid-cols-1 items-center gap-8 bg-[radial-gradient(ellipse_at_69%_38%,rgba(252,227,174,0.45),transparent_42%)] px-4 pt-8 pb-12 sm:px-6 sm:pt-12 sm:pb-16 lg:min-h-[660px] lg:grid-cols-12 lg:gap-8 lg:px-10 lg:pt-20 lg:pb-24">
          <div className="relative z-[1] max-w-[640px] lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-[#f6f2f7] px-3.5 py-1.5 text-xs font-bold text-[#1b1b1e] sm:text-[13px]">
              <span className="text-base text-[#f3ae1c]">★</span> Rated 4.9/5 by
              2.5M+ Seekers across India
            </div>

            <h1 className="mt-5 mb-5 text-3xl font-bold leading-[1.13] tracking-[-0.03em] text-[#211e23] sm:text-5xl xl:text-[56px]">
              Find Clarity and
              <br />
              Guidance for Your Life
            </h1>

            <p className="m-0 max-w-[630px] text-base leading-relaxed text-[#71685c] sm:text-lg">
              Connect with certified Vedic astrologers, Tarot readers, and
              Numerologists for authentic 1-on-1 private consultations. Get
              personalized answers to career, love, health, and life decisions.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-3.5">
              <Link
                className="inline-flex min-h-[49px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#f3ae1c] px-6 text-sm font-bold text-[#604500] no-underline shadow-[0_3px_5px_#37230024] transition-opacity hover:opacity-95 sm:w-auto"
                href="/astrologers"
              >
                <PhoneCall size={18} />
                Talk to an Astrologer
              </Link>
              <Link
                className="inline-flex min-h-[49px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-white px-6 text-sm font-bold text-[#2f2a2e] no-underline transition-colors hover:bg-[#f6f2f7] sm:w-auto"
                href="/horoscope"
              >
                <Compass size={20} className="text-[#7D5800]" />
                Explore Your Horoscope
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl bg-white p-4 shadow-[0_2px_5px_#26173108] sm:mt-10 sm:inline-grid sm:grid-cols-3 sm:items-center sm:gap-6">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#EFAE2433] text-[#7D5800]">
                  <BadgeCheck size={20} />
                </div>
                <strong className="text-sm leading-tight text-[#211e23]">
                  1,500+
                  <small className="block text-xs font-medium text-[#71685c]">
                    Verified Gurus
                  </small>
                </strong>
              </div>

              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#edf1ff] text-[#68718b]">
                  <LockKeyhole size={20} />
                </span>
                <strong className="text-sm leading-tight text-[#211e23]">
                  100%
                  <small className="block text-xs font-medium text-[#71685c]">
                    Confidential
                  </small>
                </strong>
              </div>

              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#eeeaf0] text-[#9a740b]">
                  <Zap size={20} />
                </span>
                <strong className="text-sm leading-tight text-[#211e23]">
                  &lt; 60s
                  <small className="block text-xs font-medium text-[#71685c]">
                    Instant Connect
                  </small>
                </strong>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroIllustration />
          </div>
        </section>

        {/* Services */}
        <section className="mx-auto w-full max-w-[1640px] px-4 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-16 lg:px-10 lg:pb-20">
          <SectionHeading
            eyebrow="Comprehensive Discovery"
            title="Explore Astrological Services"
            description="Authentic Vedic solutions tailored for every dimension of your spiritual and earthly journey."
            descriptionRight
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} service={service} />
            ))}
          </div>
        </section>

        {/* Experts */}
        <section
          className="mx-auto w-full max-w-[1640px] px-4 pt-2 pb-14 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20"
          id="experts"
        >
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#fff1d7] px-3 py-1 text-xs font-bold text-[#80600d]">
            <i className="h-2 w-2 rounded-full bg-[#12b98a]" /> 540+ Online Now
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
            className="mb-6 flex flex-wrap gap-2 sm:mb-8 sm:gap-2.5"
            role="group"
            aria-label="Filter astrologers"
          >
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                className={`cursor-pointer rounded-full border-0 px-4 py-2 text-xs font-medium transition-colors sm:px-[18px] sm:py-2.5 sm:text-[13px] ${
                  filter === item
                    ? "bg-[#211e23] text-white"
                    : "bg-white text-[#1b1b1e] hover:bg-[#f6f2f7]"
                }`}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-[18px]">
            {shownAstrologers.map((expert) => (
              <AstrologerCard key={expert.name} astrologer={expert} />
            ))}
          </div>
        </section>

        {/* Horoscope */}
        <section
          className="mx-auto w-full max-w-[1640px] px-4 pt-4 pb-16 sm:px-6 sm:pb-20 lg:px-10 lg:pb-24"
          id="horoscope"
        >
          <SectionHeading
            eyebrow="Daily Planetary Currents"
            title="Your Daily Horoscope"
            description="Choose your zodiac sign for today's celestial guidance on career, love, health, and wealth"
            centered
          />
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-4">
            {signs.map((sign) => (
              <button
                type="button"
                className="cursor-pointer appearance-none rounded-2xl border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-[#f3ae1c]"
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
            <div className="mx-auto mt-6 max-w-[680px] rounded-xl border border-[#f3dfb3] bg-[#fffaf0] px-5 py-4 text-center text-sm text-[#71685c] sm:text-base">
              <strong className="text-[#72510b]">
                {selectedSign} horoscope:
              </strong>{" "}
              The stars favor thoughtful conversations and steady progress
              today. Make time for what brings you balance.
            </div>
          )}

          <Link
            className="mx-auto mt-7 flex min-h-[49px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#f3ae1c] px-6 text-sm font-bold text-[#604500] no-underline shadow-[0_3px_5px_#37230024] transition-opacity hover:opacity-95 sm:w-max"
            href="/horoscope"
          >
            Read Your Complete Horoscope
            <MoveRight size={18} />
          </Link>
        </section>

        {/* Kundli */}
        <div className="mx-auto w-full max-w-[1640px] px-4 sm:px-6 lg:px-10">
          <KundliSection />
        </div>

        {/* Pujas */}
        <section className="mx-auto w-full max-w-[1640px] px-4 pb-14 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
          <SectionHeading
            eyebrow="Temple Rituals"
            title="Book Vedic Pujas & Sacred Rituals"
            description="Personalized rituals performed by experienced priests at holy temples with your name and sankalp"
            descriptionNoWrap
            action={{ label: "View All 24+ Temple Pujas", href: "/puja" }}
          />
          <div
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
            id="pujas"
          >
            {featuredPujas.slice(0, 4).map((item) => (
              <ImageCard key={item.title} item={item} kind="puja" />
            ))}
          </div>
        </section>

        {/* Store */}
        <section className="mx-auto w-full max-w-[1640px] px-4 pb-14 sm:px-6 sm:pb-16 lg:px-10 lg:pb-20">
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
          <div
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5"
            id="store"
          >
            {products.map((item) => (
              <ImageCard key={item.title} item={item} kind="product" />
            ))}
          </div>
        </section>

        {/* Trust */}
        <section className="mx-auto mb-14 w-full max-w-[1640px] px-4 sm:px-6 lg:mb-20 lg:px-10">
          <div className="rounded-[20px] bg-[#f5f1f6] px-4 py-8 sm:rounded-[26px] sm:px-8 sm:py-10 lg:px-12 lg:py-12">
            <SectionHeading
              eyebrow="Uncompromising Trust"
              title={
                <>
                  Why 2.5 Million+ Seekers Trust Astro
                  <span className="text-[#f3ae1c]">Mul</span>
                </>
              }
              description="Ancient wisdom rendered through contemporary security and uncompromising ethics."
              descriptionNoWrap
              centered
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {trustItems.map((item) => (
                <TrustCard key={item.title} item={item} />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="mx-auto w-full max-w-[1640px] px-4 pb-10 sm:px-6 sm:pb-12 lg:px-10">
          <SectionHeading
            eyebrow="Seeker Journeys"
            title="Real Experiences from Our Seekers"
            action={{
              label: "4.9 Average Seeker Rating",
              stars: 5,
              href: "#reviews",
            }}
          />
          <div
            className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
            id="reviews"
          >
            {testimonials.map((item) => (
              <TestimonialCard key={item.name} item={item} />
            ))}
          </div>
        </section>
      </main>

      {/* Consultation Banner */}
      <section className="mt-5 border-b border-[#f0ebf0] bg-white" id="contact">
        <div className="mx-auto flex w-full max-w-[1640px] flex-col items-start justify-between gap-4 px-4 py-5 sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <div className="flex items-start gap-3.5 sm:items-center">
            <div className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-[#fff0d2] text-[#90650a]">
              <MessageCircleQuestionMark size={22} />
            </div>
            <div className="grid gap-0.5">
              <strong className="text-sm font-bold text-[#211e23] sm:text-base">
                First consultation query on your mind?
              </strong>
              <span className="text-xs text-[#504534] sm:text-[13px]">
                Speak with top Vedic Acharyas directly via secure private audio
                call or chat
              </span>
            </div>
          </div>
          <Link
            className="inline-flex w-full shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#f3ae1c] px-6 py-3 text-sm font-bold text-[#604500] no-underline shadow-[0_3px_5px_#37230024] transition-opacity hover:opacity-95 sm:w-auto"
            href="/astrologers"
          >
            <Phone size={18} />
            Start Consultation
          </Link>
        </div>
      </section>
    </>
  );
}
