import Image from "next/image";
import Link from "next/link";
import {
  Camera,
  CircleLetterC,
  Globe,
  Hash,
  LockKeyhole,
  Mail,
  Play,
  RectangleLandscapePlay,
  ShieldCheck,
  Smartphone,
} from "lucide-react";

const homeAnchor = (section) => `/#${section}`;

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="footer-about">
          <Link href="/" className="footer-brand">
            <Image src="/images/logo.svg" width={34} height={34} alt="" />
            <span>
              Astro<strong className="text-[#EFAE24]">Mul</strong>
            </span>
          </Link>
          <p>
            India&apos;s trusted Vedic astrology &amp; spiritual guidance
            platform. Connecting sincere seekers with verified authentic
            celestial consultants worldwide.
          </p>
          <div className="footer-trust-badges">
            <span>
              <i /> 100% Certified Gurus
            </span>
            <span>
              <ShieldCheck size={13} /> Encrypted Calls
            </span>
          </div>
          <strong className="footer-app-label">Download our mobile app</strong>
          <div className="footer-app-links">
            <Link href={homeAnchor("contact")} className="app-download">
              <svg width="18" height="20" viewBox="0 0 512 512" fill="none">
                <path
                  d="M48 16.2C48 9.6 51.6 3.8 57.2 1L261.2 242.2 57.2 483.4C51.6 480.4 48 474.8 48 468.2V16.2Z"
                  fill="#2196F3"
                ></path>
                <path
                  d="M363 194.8L100.4 44.2 284 226.8 363 194.8Z"
                  fill="#4CAF50"
                ></path>
                <path
                  d="M363 289.6L284 257.6 100.4 440.2 363 289.6Z"
                  fill="#F44336"
                ></path>
                <path
                  d="M444.8 226.8C456 233.4 456 251 444.8 257.6L382 294.2 296.4 242.2 382 190.2L444.8 226.8Z"
                  fill="#FFC107"
                ></path>
              </svg>
              <span>
                <small>Get it on</small>Google Play
              </span>
            </Link>
            <Link href={homeAnchor("contact")} className="app-download">
              <svg
                width="16"
                height="20"
                viewBox="0 0 814 1000"
                fill="currentColor"
              >
                <path d="M788.1 340.9c-5.8 4.5-108.2 62.2-108.2 190.5 0 148.4 130.3 200.9 134.2 202.2-.6 3.2-20.7 71.9-68.7 141.9-42.8 61.6-87.5 123.1-155.5 123.1s-85.5-39.5-164-39.5c-76.5 0-103.7 40.8-165.9 40.8s-105.6-57.8-155.5-127.4c-58.8-82-107.2-209.5-107.2-330.8 0-194.3 126.4-297.5 250.8-297.5 66.1 0 121.2 43.4 162.7 43.4 39.5 0 101.1-46 176.3-46 28.5 0 130.9 2.6 198.3 99.2zm-234-181.5c31.1-36.9 53.1-88.1 53.1-139.3 0-7.1-.6-14.3-1.9-20.1-50.6 1.9-110.8 33.7-147.1 75.8-28.5 32.4-55.1 83.6-55.1 135.5 0 7.8.7 15.6 1.3 18.2 2.6.4 6.5 1.3 10.3 1.3 45.4 0 102.5-30.4 139.3-71.5z"></path>
              </svg>
              <span>
                <small>Download on the</small>App Store
              </span>
            </Link>
          </div>
        </div>

        <nav className="footer-column" aria-label="Our services">
          <h2>Our Services</h2>
          <Link href="/astrologers">Chat with Astrologer</Link>
          <Link href="/astrologers">Audio Consultation</Link>
          <Link href="/kundli">Free Janam Kundli</Link>
          <Link href="/horoscope">Daily Horoscope</Link>
          <Link href="/puja">Book Puja</Link>
          <Link href={homeAnchor("store")}>Store</Link>
        </nav>

        <nav className="footer-column" aria-label="Support and trust">
          <h2>Support &amp; Trust</h2>
          <Link href={homeAnchor("contact")}>24×7 Helpdesk</Link>
          <Link href={homeAnchor("contact")}>100% Privacy Guarantee</Link>
          <Link href={homeAnchor("experts")}>Verified Astrologers</Link>
          <Link href={homeAnchor("contact")}>Terms &amp; Conditions</Link>
          <Link href={homeAnchor("contact")}>Refund Policy</Link>
        </nav>

        <div className="footer-column footer-contact">
          <h2>Contact &amp; Connect</h2>
          <a href="mailto:support@astromul.com" className="footer-email">
            <Mail size={16} aria-hidden="true" /> support@astromul.com
          </a>
          <p className="text-[#504534] text-[15px]">
            For enterprise and ceremonial <br />
            queries.
          </p>
          <div className="footer-socials" aria-label="Social links">
            <a href={homeAnchor("contact")} aria-label="Instagram">
              <Camera size={21} />
            </a>
            <a href={homeAnchor("contact")} aria-label="YouTube">
              <RectangleLandscapePlay size={21} />
            </a>
            <a href={homeAnchor("contact")} aria-label="Community">
              <Hash size={21} />
            </a>
            <a href={homeAnchor("contact")} aria-label="Website">
              <Globe size={21} />
            </a>
          </div>
        </div>
      </div>
      <div className="site-footer-bottom">
        <span className="flex item-center gap-1">
          <CircleLetterC size={12} className="mt-1" />
          <p className="text-[14px]">2026 AstroMul Inc. All rights reserved.</p>
        </span>
        <span className="flex item-center gap-1">
          <LockKeyhole size={14} />
          <p className="text-[#504534]">ISO 27001 Certified Security</p>
        </span>
      </div>
    </footer>
  );
}
