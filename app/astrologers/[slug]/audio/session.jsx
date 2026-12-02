"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  ArrowLeft,
  BadgeCheck,
  Check,
  CircleCheck,
  IndianRupee,
  Lightbulb,
  Mic,
  MicOff,
  Plus,
  Star,
  Timer,
  Wallet,
  Volume2,
  Phone,
  PhoneOff,
  VolumeOff,
} from "lucide-react";

import { astrologers as homepageAstrologers } from "@/data/homepage";

import { formatTime } from "@/utils/time";

import "./session.css";

export default function AudioSession({ astrologer, details }) {
  const [seconds, setSeconds] = useState(0);
  const [muted, setMuted] = useState(false);
  const [speakerOn, setSpeakerOn] = useState(true);
  const [ended, setEnded] = useState(false);
  const rate = Number(astrologer.rate);
  const startingBalance = 250;
  const accrued = Math.min(startingBalance, (seconds * rate) / 60);
  const balance = Math.max(0, startingBalance - accrued);
  const runway = Math.floor((balance / rate) * 60);
  const fullName = details?.name || astrologer.name;
  const homepageAstrologer = homepageAstrologers.find(
    (expert) =>
      expert.name === astrologer.name ||
      expert.name.startsWith(astrologer.name) ||
      astrologer.name.startsWith(expert.name),
  );

  useEffect(() => {
    if (ended) return undefined;
    const interval = window.setInterval(
      () => setSeconds((value) => value + 1),
      1000,
    );
    return () => window.clearInterval(interval);
  }, [ended]);

  useEffect(() => {
    if (balance <= 0) setEnded(true);
  }, [balance]);

  return (
    <main className="audio-session-page min-h-[calc(100vh-70px)] px-[248px] pb-16 bg-white text-[#201e22] border-b border-[#d5c4ad4d]">
      <header className="audio-session-header relative min-h-[78px] mx-[-48px] mb-10 px-12 border-b border-[#d5c4ad4d] flex items-center justify-between gap-5">
        <Link
          href={`/astrologers/${astrologer.slug}`}
          className="audio-back-link audio-live-timer inline-flex items-center gap-[10px] text-[#1b1b1e] no-underline text-base font-semibold"
        >
          <ArrowLeft size={22} />
          Back to Astrologer Profile
        </Link>
        <div className="audio-live-timer inline-flex items-center gap-[10px] px-[17px] py-[9px] border border-[#d5c4ad66] rounded-full font-normal">
          <Timer size={21} className="text-[#7d5800]" />
          <span>{ended ? "Session Ended" : "Live Session Time:"}</span>
          {!ended && (
            <strong className="text-[#7d5800] font-[750]">
              {formatTime(seconds)}
            </strong>
          )}
        </div>
      </header>

      <div className="audio-session-layout grid grid-cols-[minmax(0,1.42fr)_minmax(360px,1fr)] gap-10 max-w-[1600px] mx-auto items-start">
        <section className="audio-main-column grid gap-7 min-w-0">
          <div
            className={`audio-call-panel min-h-[650px] px-[38px] pt-[34px] pb-7 rounded-3xl bg-[radial-gradient(ellipse_at_50%_45%,#1b1b1e_0,#242428_42%,#1b1b1e_100%)] text-white shadow-[0_18px_32px_#1e1a1d1c] flex flex-col items-center ${ended ? " is-ended" : ""}`}
          >
            <div className="audio-panel-topline w-full flex items-center justify-between gap-3">
              <span className="audio-secure-label flex items-center gap-[9px] text-[#d1d5db] uppercase tracking-[1.5px] text-[13px]">
                <i className="w-[10px] h-[10px] bg-[#26ce98] rounded-full shadow-[0_0_13px_#26ce9870]" />{" "}
                Secure Vedic Voice Channel
              </span>
              <span className="audio-rate-pill inline-flex items-center gap-0 px-[14px] py-2 rounded-full bg-[#ffffff19] text-[#fcd34d] text-sm font-medium whitespace-nowrap">
                <IndianRupee size={14} aria-hidden="true" />
                <span>{rate.toFixed(2)} / min active rate</span>
              </span>
            </div>
            <div className="audio-caller w-full mt-[42px] flex flex-col items-center text-center">
              <Image
                src={astrologer.image}
                alt={fullName}
                width={128}
                height={128}
                className="audio-caller-avatar w-[138px] h-[138px] rounded-full border-[5px] border-[#b98a23] object-cover shadow-[0_0_38px_#e1ac3150]"
                priority
              />
              <h1 className="mt-[17px] mb-[3px] text-[clamp(25px,2.3vw,34px)] leading-[1.2] tracking-[-0.7px] font-bold">
                {fullName}
              </h1>
              <p className="max-w-[540px] m-0 text-[#d1d5db] text-base">
                {details?.title ||
                  `Verified ${astrologer.specialty} Astrologer`}
              </p>
            </div>
            <div
              className="audio-wave-box w-[min(74%,650px)] min-h-[136px] mt-[33px] px-5 border border-[#ffffff1a] rounded-[90px] bg-[#ffffff08] flex flex-col items-center justify-center gap-[13px]"
              aria-label="Audio transmission status"
            >
              <div
                className={`audio-wave flex items-center gap-2 h-[54px] ${muted || ended ? " is-still" : ""}`}
                aria-hidden="true"
              >
                {[24, 42, 30, 56, 34, 48, 60, 30, 42].map((height, index) => (
                  <i
                    key={index}
                    style={{
                      "--wave-height": `${height}px`,
                      "--wave-delay": `${index * 90}ms`,
                    }}
                  />
                ))}
              </div>
              <span className="text-[#fcd34d] text-center text-xs tracking-[0.8px]">
                {ended
                  ? "SESSION DISCONNECTED"
                  : muted
                    ? "MICROPHONE MUTED"
                    : "AUDIO TRANSMISSION STABLE (HD VEDIC CHANNEL)"}
              </span>
            </div>
            <div className="audio-controls flex justify-center gap-[30px] mt-[25px]">
              <button
                className={`flex flex-col items-center gap-[7px] p-0 border-0 bg-transparent text-[#d0d0d2] cursor-pointer ${muted ? "is-active" : ""}`}
                onClick={() => setMuted(!muted)}
                aria-pressed={muted}
              >
                <span className="grid w-[68px] h-[68px] place-items-center border border-[#ffffff26] rounded-full bg-[#ffffff17] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffffff27]">
                  {muted ? <MicOff size={25} /> : <Mic size={25} />}
                </span>
                {muted ? "Unmute" : "Mute"}
              </button>
              <button
                className={`flex flex-col items-center gap-[7px] p-0 border-0 bg-transparent text-[#d0d0d2] cursor-pointer ${speakerOn ? "is-active" : ""}`}
                onClick={() => setSpeakerOn(!speakerOn)}
                aria-pressed={speakerOn}
              >
                <span className="grid w-[68px] h-[68px] place-items-center border border-[#ffffff26] rounded-full bg-[#ffffff17] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ffffff27]">
                  {speakerOn ? <VolumeOff size={25} /> : <Volume2 size={25} />}
                </span>
                {speakerOn ? "Speaker" : "Earpiece"}
              </button>
              <button
                className="audio-end-control flex flex-col items-center gap-[7px] p-0 border-0 bg-transparent text-[#ff6666] cursor-pointer"
                onClick={() => setEnded(true)}
                disabled={ended}
              >
                <span className="grid w-[72px] h-[72px] place-items-center border-0 rounded-full bg-[#e5232a] text-white">
                  {ended ? <PhoneOff size={26} /> : <Phone size={26} />}
                </span>
                {ended ? "Ended" : "End Call"}
              </button>
            </div>
          </div>
          <section className="audio-tip-card px-[34px] py-[26px] border border-[#f0eaf1] rounded-[23px] bg-[#f7f3f8]">
            <h2 className="flex items-center gap-[10px] m-0 mb-3 text-base font-[450]">
              <Lightbulb size={24} className="text-[#906500]" /> Tips for Your
              Vedic Consultation
            </h2>
            <p className="m-0 text-[#504534] text-[15px] leading-[1.7]">
              Keep your precise birth chart, specific life questions (career
              switch, marriage matching, or health remedies), and notebook
              ready. {fullName} specializes in deep Vimshottari Dasha analysis.
            </p>
          </section>
        </section>

        <aside className="audio-side-column grid gap-7 min-w-0">
          <section className="audio-info-card audio-astrologer-card px-[30px] py-7 border border-[#eee8e0] rounded-[22px] bg-white shadow-[0_2px_5px_#251c0c0b]">
            <div className="audio-astrologer-heading flex items-center gap-5 pb-[22px]">
              <Image
                src={astrologer.image}
                alt=""
                width={96}
                height={96}
                className="flex-none w-[96px] h-[96px] border-[3px] border-[#e7d7ba] rounded-full object-cover"
              />
              <div>
                <h2 className="flex items-center gap-[7px] m-0 text-[22px] leading-[1.25] font-bold">
                  {fullName}{" "}
                  <BadgeCheck
                    size={22}
                    fill="currentColor"
                    color="#ffffff"
                    className="text-[#f59e0b]"
                  />
                </h2>
                <p className="mt-[6px] mb-2 text-[#5a5145] text-sm leading-[1.4]">
                  {homepageAstrologer?.specialty || astrologer.specialty}{" "}
                  <span className="text-[#a08f79]">•</span>{" "}
                  {homepageAstrologer?.experience ||
                    `${astrologer.experience}+ Yrs`}
                </p>
                <div className="audio-rating flex items-center gap-3 text-[#817563] text-sm">
                  <b className="inline-flex items-center gap-1 px-[9px] py-1 rounded-lg bg-[#fffbeb] text-[#92400e]">
                    <Star size={14} fill="currentColor" aria-hidden="true" />{" "}
                    {astrologer.rating}
                  </b>
                  <span>
                    ({homepageAstrologer?.reviews || astrologer.reviews}{" "}
                    Consultations )
                  </span>
                </div>
              </div>
            </div>
            <div className="audio-astrologer-meta flex justify-between gap-3 pt-5 border-t border-[#f0edeb] text-[#5b5247] text-[13px] leading-[1.5]">
              <span>
                <strong className="text-[#201e22]">Languages:</strong>{" "}
                {astrologer.languages}
              </span>
              <span>
                <strong className="text-[#201e22]">Specialty:</strong>{" "}
                {homepageAstrologer?.specialty || astrologer.specialty}
              </span>
            </div>
          </section>

          <section className="audio-info-card audio-accounting-card px-[30px] py-7 border border-[#eee8e0] rounded-[22px] bg-white shadow-[0_2px_5px_#251c0c0b]">
            <div className="audio-card-heading flex items-center justify-between gap-3 pb-[17px] border-b border-[#f0edeb]">
              <h2 className="flex items-center gap-[9px] m-0 text-xl font-bold">
                <Wallet size={23} className="text-[#8c6300]" /> Live Session
                Accounting
              </h2>
              <span
                className={`audio-billing-badge px-3 py-[6px] rounded-full text-[13px] font-[650] whitespace-nowrap ${ended ? "is-paused bg-[#f0edef] text-[#635b61]" : "bg-[#fef3c7] text-[#78350f]"}`}
              >
                {ended ? "Billing Paused" : "Active Billing"}
              </span>
            </div>
            <dl className="audio-accounting-list grid gap-4 my-[19px] mb-[23px]">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Consultation Rate:</dt>
                <dd className="audio-rate-value m-0 font-[650] text-right inline-flex items-center gap-0">
                  <IndianRupee size={15} aria-hidden="true" />
                  <span>{rate.toFixed(2)} / min</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Session Duration:</dt>
                <dd className="m-0 font-[650] text-right">
                  {String(Math.floor(seconds / 60)).padStart(2, "0")} mins{" "}
                  {String(seconds % 60).padStart(2, "0")} secs
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Accrued Charges:</dt>
                <dd className="audio-gold-value audio-money-value m-0 font-[650] text-right text-[#8a6100] inline-flex items-center gap-0">
                  <IndianRupee size={15} aria-hidden="true" />
                  <span>{accrued.toFixed(2)}</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Available Wallet Balance:</dt>
                <dd className="audio-green-value audio-money-value m-0 font-[650] text-right text-[#00825c] inline-flex items-center gap-0">
                  <IndianRupee size={15} aria-hidden="true" />
                  <span>{balance.toFixed(2)}</span>
                </dd>
              </div>
            </dl>
            <div className="audio-runway-card p-[18px] border border-[#f0eaf1] rounded-[18px] bg-[#f7f3f8]">
              <div className="audio-runway-head flex items-center justify-between gap-[10px] text-sm">
                <strong>Estimated Runway</strong>
                <b className="text-[#af5100] text-right">
                  {ended
                    ? "Session complete"
                    : `~${Math.floor(runway / 60)} minutes remaining`}
                </b>
              </div>
              <div className="audio-runway-track h-[10px] my-[11px] mb-[14px] overflow-hidden rounded-[99px] bg-[#e9e5e9]">
                <i
                  className="block h-full rounded-inherit bg-[linear-gradient(90deg,#ffc21e,#8d6200)] transition-all duration-400"
                  style={{ width: `${(balance / startingBalance) * 100}%` }}
                />
              </div>
              <div className="audio-runway-foot flex items-center justify-between gap-[10px] text-[#625749] text-[13px]">
                <span>
                  {ended ? "Billing stopped" : "Auto-debited from wallet"}
                </span>
                <Link
                  href="/wallet"
                  className="inline-flex items-center gap-[3px] text-[#8c6200] font-[750] no-underline whitespace-nowrap"
                >
                  <Plus size={15} aria-hidden="true" /> RECHARGE WALLET
                </Link>
              </div>
            </div>
          </section>

          <section className="audio-security-card px-[34px] py-[26px] border border-[#f0eaf1] rounded-[23px] bg-[#f7f3f8]">
            <h2 className="m-0 mb-[17px] text-[#827561] text-base tracking-[0.4px] uppercase font-bold">
              Session Protocol &amp; Security
            </h2>
            <p className="flex items-center gap-[9px] mt-[11px] text-[#504534] text-sm">
              <CircleCheck size={17} className="flex-none text-[#00a875]" />{" "}
              End-to-end encrypted audio stream
            </p>
            <p className="flex items-center gap-[9px] mt-[11px] text-[#504534] text-sm">
              <CircleCheck size={17} className="flex-none text-[#00a875]" />{" "}
              Strict astrologer code of confidentiality
            </p>
            <p className="flex items-center gap-[9px] mt-[11px] text-[#504534] text-sm">
              <CircleCheck size={17} className="flex-none text-[#00a875]" />{" "}
              Automated minute-by-minute ledger logging
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}
