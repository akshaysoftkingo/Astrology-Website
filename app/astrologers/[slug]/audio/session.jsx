"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import {
  ArrowLeft,
  BadgeCheck,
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
    <main className="min-h-[calc(100vh-70px)] w-full border-b border-[#d5c4ad4d] bg-white px-4 pb-10 text-[#201e22] sm:px-6 lg:px-10 lg:pb-16">
      <header className="mx-auto mb-6 flex min-h-[66px] w-full max-w-[1560px] flex-wrap items-center justify-between gap-3 border-b border-[#d5c4ad4d] py-3 sm:mb-10 sm:min-h-[78px]">
        <Link
          href={`/astrologers/${astrologer.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1b1b1e] no-underline sm:gap-2.5 sm:text-base"
        >
          <ArrowLeft size={20} className="shrink-0" />
          Back to Astrologer Profile
        </Link>
        <div className="inline-flex items-center gap-1.5 rounded-full border border-[#d5c4ad66] px-3 py-1.5 text-xs font-normal sm:gap-2.5 sm:px-4 sm:py-2 sm:text-sm">
          <Timer size={18} className="shrink-0 text-[#7d5800]" />
          <span>{ended ? "Session Ended" : "Live Session Time:"}</span>
          {!ended && (
            <strong className="font-[750] text-[#7d5800]">
              {formatTime(seconds)}
            </strong>
          )}
        </div>
      </header>

      <div className="mx-auto grid max-w-[1560px] grid-cols-1 items-start gap-5 lg:grid-cols-12 lg:gap-7 xl:gap-10">
        <section className="grid min-w-0 gap-5 lg:col-span-7 lg:gap-7">
          <div
            className={`audio-call-panel flex flex-col items-center rounded-[18px] bg-[radial-gradient(ellipse_at_50%_45%,#1b1b1e_0,#242428_42%,#1b1b1e_100%)] px-4 pt-6 pb-6 text-white shadow-[0_18px_32px_#1e1a1d1c] sm:rounded-3xl sm:px-7 sm:pt-8 sm:pb-7 lg:min-h-[650px] lg:px-9 ${ended ? "is-ended" : ""}`}
          >
            <div className="flex w-full flex-wrap items-center justify-between gap-2.5">
              <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.8px] text-[#d1d5db] sm:text-xs sm:tracking-[1.5px]">
                <i className="h-2 w-2 rounded-full bg-[#26ce98] shadow-[0_0_13px_#26ce9870] sm:h-2.5 sm:w-2.5" />{" "}
                Secure Vedic Voice Channel
              </span>
              <span className="inline-flex items-center whitespace-nowrap rounded-full bg-[#ffffff19] px-2.5 py-1.5 text-[11px] font-medium text-[#fcd34d] sm:px-3.5 sm:py-2 sm:text-sm">
                <IndianRupee size={14} aria-hidden="true" />
                <span>{rate.toFixed(2)} / min active rate</span>
              </span>
            </div>

            <div className="mt-8 flex w-full flex-col items-center text-center sm:mt-[42px]">
              <Image
                src={astrologer.image}
                alt={fullName}
                width={128}
                height={128}
                className={`h-28 w-28 rounded-full border-[5px] border-[#b98a23] object-cover shadow-[0_0_38px_#e1ac3150] sm:h-[138px] sm:w-[138px] ${
                  ended ? "grayscale-[70%]" : ""
                }`}
                priority
              />
              <h1 className="mt-4 mb-1 text-2xl font-bold leading-[1.2] tracking-[-0.7px] sm:text-3xl lg:text-[34px]">
                {fullName}
              </h1>
              <p className="m-0 max-w-[540px] text-xs text-[#d1d5db] sm:text-base">
                {details?.title || `Verified ${astrologer.specialty} Astrologer`}
              </p>
            </div>

            <div
              className="mt-6 flex min-h-[112px] w-full flex-col items-center justify-center gap-3 rounded-[90px] border border-[#ffffff1a] bg-[#ffffff08] px-3 py-3 sm:mt-8 sm:min-h-[136px] sm:w-[88%] sm:px-5 lg:w-[76%]"
              aria-label="Audio transmission status"
            >
              <div
                className={`audio-wave flex h-[54px] items-center gap-2 ${
                  muted || ended ? "is-still" : ""
                }`}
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
              <span className="text-center text-[10px] tracking-[0.8px] text-[#fcd34d] sm:text-xs">
                {ended
                  ? "SESSION DISCONNECTED"
                  : muted
                    ? "MICROPHONE MUTED"
                    : "AUDIO TRANSMISSION STABLE (HD VEDIC CHANNEL)"}
              </span>
            </div>

            <div className="mt-6 flex justify-center gap-5 sm:gap-[30px]">
              <button
                type="button"
                className="group flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 text-xs text-[#d0d0d2] sm:text-sm"
                onClick={() => setMuted(!muted)}
                aria-pressed={muted}
              >
                <span
                  className={`grid h-14 w-14 place-items-center rounded-full border text-white transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#ffffff27] sm:h-[68px] sm:w-[68px] ${
                    muted
                      ? "border-[#ffffff48] bg-[#ffffff26]"
                      : "border-[#ffffff26] bg-[#ffffff17]"
                  }`}
                >
                  {muted ? <MicOff size={24} /> : <Mic size={24} />}
                </span>
                {muted ? "Unmute" : "Mute"}
              </button>

              <button
                type="button"
                className="group flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 text-xs text-[#d0d0d2] sm:text-sm"
                onClick={() => setSpeakerOn(!speakerOn)}
                aria-pressed={speakerOn}
              >
                <span
                  className={`grid h-14 w-14 place-items-center rounded-full border text-white transition-all duration-200 group-hover:-translate-y-0.5 group-hover:bg-[#ffffff27] sm:h-[68px] sm:w-[68px] ${
                    speakerOn
                      ? "border-[#ffffff48] bg-[#ffffff26]"
                      : "border-[#ffffff26] bg-[#ffffff17]"
                  }`}
                >
                  {speakerOn ? <VolumeOff size={24} /> : <Volume2 size={24} />}
                </span>
                {speakerOn ? "Speaker" : "Earpiece"}
              </button>

              <button
                type="button"
                className="flex cursor-pointer flex-col items-center gap-2 border-0 bg-transparent p-0 text-xs text-[#ff6666] sm:text-sm"
                onClick={() => setEnded(true)}
                disabled={ended}
              >
                <span className="grid h-[60px] w-[60px] place-items-center rounded-full border-0 bg-[#e5232a] text-white sm:h-[72px] sm:w-[72px]">
                  {ended ? <PhoneOff size={25} /> : <Phone size={25} />}
                </span>
                {ended ? "Ended" : "End Call"}
              </button>
            </div>
          </div>

          <section className="rounded-[17px] border border-[#f0eaf1] bg-[#f7f3f8] p-5 sm:rounded-[23px] sm:px-[34px] sm:py-[26px]">
            <h2 className="m-0 mb-3 flex items-center gap-2.5 text-base font-[450] sm:text-lg">
              <Lightbulb size={22} className="shrink-0 text-[#906500]" /> Tips
              for Your Vedic Consultation
            </h2>
            <p className="m-0 text-sm leading-[1.7] text-[#504534] sm:text-[15px]">
              Keep your precise birth chart, specific life questions (career
              switch, marriage matching, or health remedies), and notebook
              ready. {fullName} specializes in deep Vimshottari Dasha analysis.
            </p>
          </section>
        </section>

        <aside className="grid min-w-0 gap-5 lg:col-span-5 lg:gap-7">
          <section className="rounded-[17px] border border-[#eee8e0] bg-white p-5 shadow-[0_2px_5px_#251c0c0b] sm:rounded-[22px] sm:p-6 xl:px-[30px] xl:py-7">
            <div className="flex items-center gap-3 pb-4 sm:gap-5 sm:pb-[22px]">
              <Image
                src={astrologer.image}
                alt=""
                width={96}
                height={96}
                className="h-[72px] w-[72px] flex-none rounded-full border-[3px] border-[#e7d7ba] object-cover sm:h-24 sm:w-24"
              />
              <div className="min-w-0">
                <h2 className="m-0 flex flex-wrap items-center gap-1.5 text-lg font-bold leading-[1.25] sm:text-[22px]">
                  <span>{fullName}</span>
                  <BadgeCheck
                    size={20}
                    fill="currentColor"
                    color="#ffffff"
                    className="shrink-0 text-[#f59e0b]"
                  />
                </h2>
                <p className="mt-1.5 mb-2 text-xs leading-[1.4] text-[#5a5145] sm:text-sm">
                  {homepageAstrologer?.specialty || astrologer.specialty}{" "}
                  <span className="text-[#a08f79]">•</span>{" "}
                  {homepageAstrologer?.experience ||
                    `${astrologer.experience}+ Yrs`}
                </p>
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-[#817563] sm:text-sm">
                  <b className="inline-flex items-center gap-1 rounded-lg bg-[#fffbeb] px-2 py-1 text-[#92400e]">
                    <Star size={14} fill="currentColor" aria-hidden="true" />{" "}
                    {astrologer.rating}
                  </b>
                  <span>
                    ({homepageAstrologer?.reviews || astrologer.reviews}{" "}
                    Consultations)
                  </span>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2 border-t border-[#f0edeb] pt-4 text-xs leading-[1.5] text-[#5b5247] sm:flex-row sm:justify-between sm:pt-5 sm:text-[13px]">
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

          <section className="rounded-[17px] border border-[#eee8e0] bg-white p-5 shadow-[0_2px_5px_#251c0c0b] sm:rounded-[22px] sm:p-6 xl:px-[30px] xl:py-7">
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#f0edeb] pb-4">
              <h2 className="m-0 flex items-center gap-2 text-base font-bold sm:text-xl">
                <Wallet size={21} className="text-[#8c6300]" /> Live Session
                Accounting
              </h2>
              <span
                className={`whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-[650] sm:text-[13px] ${
                  ended
                    ? "bg-[#f0edef] text-[#635b61]"
                    : "bg-[#fef3c7] text-[#78350f]"
                }`}
              >
                {ended ? "Billing Paused" : "Active Billing"}
              </span>
            </div>
            <dl className="my-4 mb-5 grid gap-3.5 text-[13px] sm:gap-4 sm:text-sm">
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Consultation Rate:</dt>
                <dd className="m-0 inline-flex items-center text-right font-[650]">
                  <IndianRupee size={15} aria-hidden="true" />
                  <span>{rate.toFixed(2)} / min</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Session Duration:</dt>
                <dd className="m-0 text-right font-[650]">
                  {String(Math.floor(seconds / 60)).padStart(2, "0")} mins{" "}
                  {String(seconds % 60).padStart(2, "0")} secs
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Accrued Charges:</dt>
                <dd className="m-0 inline-flex items-center text-right font-[650] text-[#8a6100]">
                  <IndianRupee size={15} aria-hidden="true" />
                  <span>{accrued.toFixed(2)}</span>
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3">
                <dt className="text-[#504534]">Available Wallet Balance:</dt>
                <dd className="m-0 inline-flex items-center text-right font-[650] text-[#00825c]">
                  <IndianRupee size={15} aria-hidden="true" />
                  <span>{balance.toFixed(2)}</span>
                </dd>
              </div>
            </dl>

            <div className="rounded-[18px] border border-[#f0eaf1] bg-[#f7f3f8] p-4">
              <div className="flex items-center justify-between gap-2.5 text-xs sm:text-sm">
                <strong>Estimated Runway</strong>
                <b className="text-right text-[#af5100]">
                  {ended
                    ? "Session complete"
                    : `~${Math.floor(runway / 60)} minutes remaining`}
                </b>
              </div>
              <div className="my-3 h-2.5 overflow-hidden rounded-full bg-[#e9e5e9]">
                <i
                  className="block h-full rounded-full bg-[linear-gradient(90deg,#ffc21e,#8d6200)] transition-all duration-300"
                  style={{ width: `${(balance / startingBalance) * 100}%` }}
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2.5 text-[11px] text-[#625749] sm:text-[13px]">
                <span>
                  {ended ? "Billing stopped" : "Auto-debited from wallet"}
                </span>
                <Link
                  href="/wallet"
                  className="inline-flex items-center gap-1 whitespace-nowrap font-[750] text-[#8c6200] no-underline"
                >
                  <Plus size={14} aria-hidden="true" /> RECHARGE WALLET
                </Link>
              </div>
            </div>
          </section>

          <section className="rounded-[17px] border border-[#f0eaf1] bg-[#f7f3f8] p-5 sm:rounded-[23px] sm:px-[34px] sm:py-[26px]">
            <h2 className="m-0 mb-4 text-sm font-bold uppercase tracking-[0.4px] text-[#827561] sm:text-base">
              Session Protocol &amp; Security
            </h2>
            <p className="mt-2.5 flex items-center gap-2 text-xs text-[#504534] sm:text-sm">
              <CircleCheck size={17} className="flex-none text-[#00a875]" />{" "}
              End-to-end encrypted audio stream
            </p>
            <p className="mt-2.5 flex items-center gap-2 text-xs text-[#504534] sm:text-sm">
              <CircleCheck size={17} className="flex-none text-[#00a875]" />{" "}
              Strict astrologer code of confidentiality
            </p>
            <p className="mt-2.5 flex items-center gap-2 text-xs text-[#504534] sm:text-sm">
              <CircleCheck size={17} className="flex-none text-[#00a875]" />{" "}
              Automated minute-by-minute ledger logging
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}
