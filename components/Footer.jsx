import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  CircleLetterC,
  Globe,
  Hash,
  LockKeyhole,
  Mail,
  RectangleLandscapePlay,
  ShieldCheck,
} from "lucide-react";

const homeAnchor = (section) => `/#${section}`;

export default function Footer() {
  return (
    <footer className="site-footer mt-0 bg-white">
      <div className="mx-auto grid w-full max-w-[1640px] grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 sm:gap-10 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-12">
        {/* About */}
        <div className="sm:col-span-2 lg:col-span-5 lg:max-w-[390px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xl font-extrabold text-[#211e23] no-underline"
          >
            <Image src="/images/logo.svg" width={34} height={34} alt="" />
            <span>
              Astro<strong className="text-[#EFAE24]">Mul</strong>
            </span>
          </Link>
          <p className="mt-2.5 mb-0 text-sm leading-relaxed text-[#504534] sm:text-[15px]">
            India&apos;s trusted Vedic astrology &amp; spiritual guidance
            platform. Connecting sincere seekers with verified authentic
            celestial consultants worldwide.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0ebf0] bg-[#f8f4f8] px-2.5 py-1.5 text-xs font-bold text-[#211e23]">
              <i className="h-[7px] w-[7px] rounded-full bg-[#0ba77a]" /> 100%
              Certified Gurus
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f0ebf0] bg-[#f8f4f8] px-2.5 py-1.5 text-xs font-bold text-[#211e23]">
              <ShieldCheck size={13} className="text-[#90650a]" /> Encrypted
              Calls
            </span>
          </div>
          <strong className="mt-4 block text-xs uppercase tracking-[0.04em] text-[#8b7b67]">
            Download our mobile app
          </strong>
          <div className="mt-2 flex flex-wrap gap-3 sm:gap-4">
            <Link
              href={homeAnchor("contact")}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-[22px] bg-[#211e23] px-3 py-1.5 text-[13px] font-medium text-white no-underline transition-opacity hover:opacity-90"
            >
              <svg width="18" height="20" viewBox="0 0 512 512" fill="none">
                <path
                  d="M48 16.2C48 9.6 51.6 3.8 57.2 1L261.2 242.2 57.2 483.4C51.6 480.4 48 474.8 48 468.2V16.2Z"
                  fill="#2196F3"
                />
                <path
                  d="M363 194.8L100.4 44.2 284 226.8 363 194.8Z"
                  fill="#4CAF50"
                />
                <path
                  d="M363 289.6L284 257.6 100.4 440.2 363 289.6Z"
                  fill="#F44336"
                />
                <path
                  d="M444.8 226.8C456 233.4 456 251 444.8 257.6L382 294.2 296.4 242.2 382 190.2L444.8 226.8Z"
                  fill="#FFC107"
                />
              </svg>
              <span className="grid leading-tight">
                <small className="text-[8px] font-medium uppercase text-[#bec6e0]">
                  Get it on
                </small>
                Google Play
              </span>
            </Link>
            <Link
              href={homeAnchor("contact")}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-[22px] bg-[#211e23] px-3 py-1.5 text-[13px] font-medium text-white no-underline transition-opacity hover:opacity-90"
            >
              <svg
                width="16"
                height="20"
                viewBox="0 0 814 1000"
                fill="currentColor"
              >
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.8-82-107.2-209.5-107.2-330.8 0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8.7 15.6 1.3 18.2 2.6.4 6.5 1.3 10.3 1.3 45.4 0 102.5-30.4 139.3-71.5z" />
              </svg>
              <span className="grid leading-tight">
                <small className="text-[8px] font-medium uppercase text-[#bec6e0]">
                  Download on the
                </small>
                App Store
              </span>
            </Link>
          </div>
        </div>

        {/* Services */}
        <nav
          className="flex flex-col items-start gap-2.5 lg:col-span-2"
          aria-label="Our services"
        >
          <h2 className="mt-1 mb-1 text-lg font-bold text-[#211e23] sm:text-xl">
            Our Services
          </h2>
          <Link
            href="/astrologers"
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Chat with Astrologer
          </Link>
          <Link
            href="/astrologers"
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Audio Consultation
          </Link>
          <Link
            href="/kundli"
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Free Janam Kundli
          </Link>
          <Link
            href="/horoscope"
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Daily Horoscope
          </Link>
          <Link
            href="/puja"
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Book Puja
          </Link>
          <Link
            href={homeAnchor("store")}
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Store
          </Link>
        </nav>

        {/* Support & Trust */}
        <nav
          className="flex flex-col items-start gap-2.5 lg:col-span-2"
          aria-label="Support and trust"
        >
          <h2 className="mt-1 mb-1 text-lg font-bold text-[#211e23] sm:text-xl">
            Support &amp; Trust
          </h2>
          <Link
            href={homeAnchor("contact")}
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            24×7 Helpdesk
          </Link>
          <Link
            href={homeAnchor("contact")}
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            100% Privacy Guarantee
          </Link>
          <Link
            href={homeAnchor("experts")}
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Verified Astrologers
          </Link>
          <Link
            href={homeAnchor("contact")}
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Terms &amp; Conditions
          </Link>
          <Link
            href={homeAnchor("contact")}
            className="text-sm text-[#504534] no-underline hover:text-[#90650a]"
          >
            Refund Policy
          </Link>
        </nav>

        {/* Contact & Connect */}
        <div className="flex flex-col items-start gap-2.5 sm:col-span-2 lg:col-span-3">
          <h2 className="mt-1 mb-1 text-lg font-bold text-[#211e23] sm:text-xl">
            Contact &amp; Connect
          </h2>
          <a
            href="mailto:support@astromul.com"
            className="inline-flex items-center gap-2 text-[15px] text-[#1b1b1e] no-underline hover:text-[#90650a]"
          >
            <Mail size={16} className="text-[#90650a]" aria-hidden="true" />{" "}
            support@astromul.com
          </a>
          <p className="m-0 text-sm leading-relaxed text-[#504534] sm:text-[15px]">
            For enterprise and ceremonial queries.
          </p>
          <div className="mt-1 flex gap-3.5" aria-label="Social links">
            <a
              href={homeAnchor("contact")}
              aria-label="Instagram"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f1f6] text-[#71685c] transition-colors hover:bg-[#fff0d2] hover:text-[#90650a]"
            >
              <Camera size={20} />
            </a>
            <a
              href={homeAnchor("contact")}
              aria-label="YouTube"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f1f6] text-[#71685c] transition-colors hover:bg-[#fff0d2] hover:text-[#90650a]"
            >
              <RectangleLandscapePlay size={20} />
            </a>
            <a
              href={homeAnchor("contact")}
              aria-label="Community"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f1f6] text-[#71685c] transition-colors hover:bg-[#fff0d2] hover:text-[#90650a]"
            >
              <Hash size={20} />
            </a>
            <a
              href={homeAnchor("contact")}
              aria-label="Website"
              className="grid h-9 w-9 place-items-center rounded-full bg-[#f5f1f6] text-[#71685c] transition-colors hover:bg-[#fff0d2] hover:text-[#90650a]"
            >
              <Globe size={20} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#f0ebf0] bg-[#fbf8fc]">
        <div className="mx-auto flex w-full max-w-[1640px] flex-col items-start justify-between gap-3 px-4 py-4 text-sm text-[#71685c] sm:flex-row sm:items-center sm:px-6 lg:px-10">
          <span className="flex items-center gap-1.5">
            <CircleLetterC size={13} className="shrink-0" />
            <p className="m-0 text-sm">2026 AstroMul Inc. All rights reserved.</p>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <LockKeyhole size={14} className="shrink-0 text-[#90650a]" />
            <p className="m-0 text-sm text-[#504534]">
              ISO 27001 Certified Security
            </p>
          </span>
        </div>
      </div>
    </footer>
  );
}
