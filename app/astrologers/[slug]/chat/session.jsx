"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  BadgeCheck,
  CircleCheck,
  CreditCardPlus,
  FileText,
  IndianRupee,
  LockKeyhole,
  Paperclip,
  Phone,
  PhoneOff,
  SendHorizontal,
  ShieldCheck,
  Smile,
  Sparkles,
  Timer,
  Wallet,
} from "lucide-react";

import { astrologers as homepageAstrologers } from "@/data/homepage";
import { createMessages } from "@/data/chat-messages";

import { formatTime, timeLabel } from "@/utils/time";

export default function ChatSession({ astrologer, details }) {
  const [seconds, setSeconds] = useState(0);
  const [ended, setEnded] = useState(false);
  const [draft, setDraft] = useState("");
  const [attachment, setAttachment] = useState(null);
  const [messages, setMessages] = useState(() =>
    createMessages(astrologer.name),
  );
  const messageEndRef = useRef(null);
  const inputRef = useRef(null);
  const rate = Number(astrologer.rate);
  const balance = Math.max(0, 250 - (seconds * rate) / 60);
  const runway = Math.floor((balance / rate) * 60);
  const fullName = details?.name || astrologer.name;
  const homepageAstrologer = homepageAstrologers.find(
    (expert) =>
      expert.name === astrologer.name ||
      expert.name.startsWith(astrologer.name) ||
      astrologer.name.startsWith(expert.name),
  );
  const sessionId = useMemo(
    () =>
      `#AST-${astrologer.slug.replaceAll("-", "").slice(0, 4).toUpperCase()}8429`,
    [astrologer.slug],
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

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages]);

  const sendMessage = (event) => {
    event.preventDefault();
    if (ended || (!draft.trim() && !attachment)) return;
    setMessages((items) => [
      ...items,
      {
        id: Date.now(),
        from: "user",
        time: timeLabel(),
        text: draft.trim(),
        file: attachment?.name || null,
      },
    ]);
    setDraft("");
    setAttachment(null);
  };

  const addEmoji = () => {
    setDraft((value) => `${value}${value ? " " : ""}🙏`);
    inputRef.current?.focus();
  };

  return (
    <main className="min-h-[calc(100vh-70px)] w-full border-b border-[#d5c4ad4d] bg-white pb-8 text-[#201e22] lg:pb-12">
      <div className="mb-5 border-b border-[#d5c4ad4d] sm:mb-8">
        <header className="mx-auto flex min-h-[66px] w-full max-w-[1640px] flex-col items-start justify-center gap-2.5 px-4 py-3 sm:min-h-[78px] sm:px-6 md:flex-row md:items-center md:justify-between lg:px-10">
          <Link
            href={`/astrologers/${astrologer.slug}`}
            className="inline-flex items-center gap-2 whitespace-nowrap text-xs font-medium text-[#504534] no-underline sm:text-sm lg:text-base"
          >
            <ArrowLeft size={19} className="shrink-0" /> Back to Astrologer
            Profile
          </Link>
          <div className="flex w-full flex-wrap items-center justify-between gap-2 md:w-auto md:justify-end md:gap-3 lg:gap-4">
            <span className="inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#f6f2f7] px-3 text-[11px] font-[650] sm:min-h-[42px] sm:px-4 sm:text-sm">
              Session ID:{" "}
              <strong className="font-semibold tracking-[0.8px] text-[#b87800]">
                {sessionId}
              </strong>
            </span>
            <span className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#f4d38c] bg-[#fffaf0] px-3 text-[11px] font-[750] tracking-[0.8px] text-[#8c6200] sm:min-h-[42px] sm:px-4 sm:text-sm">
              <Timer size={16} className="shrink-0" /> {formatTime(seconds)}
            </span>
            <button
              type="button"
              className="inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 bg-[#c7191e] px-3.5 text-[11px] font-[650] text-white disabled:cursor-default disabled:bg-[#777] sm:min-h-[42px] sm:px-5 sm:text-sm"
              onClick={() => setEnded(true)}
              disabled={ended}
            >
              {ended ? <PhoneOff size={15} /> : <Phone size={15} />}{" "}
              {ended ? "Chat Ended" : "End Chat"}
            </button>
          </div>
        </header>
      </div>

      <div className="mx-auto grid w-full max-w-[1640px] grid-cols-1 items-start gap-5 px-4 sm:px-6 lg:grid-cols-12 lg:gap-7 lg:px-10">
        <section className="flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#ece6dd] bg-[#fbf9fc] shadow-[0_2px_5px_#251c0c0b] sm:rounded-[28px] lg:col-span-8">
          <div className="flex min-h-[75px] items-center gap-3 bg-[#1b1b1e] px-3.5 py-3 text-white sm:min-h-[86px] sm:px-[22px] sm:py-[14px]">
            <Image
              src={astrologer.image}
              alt=""
              width={58}
              height={58}
              className="h-11 w-11 flex-none rounded-full border-[3px] border-[#9b7316] object-cover sm:h-12 sm:w-12"
            />
            <div className="min-w-0">
              <h1 className="m-0 mb-0.5 flex items-center gap-1.5 text-sm font-bold leading-[1.25] sm:text-[17px]">
                <span className="truncate">{fullName}</span>
                <BadgeCheck size={18} className="shrink-0 text-[#efae24]" />
              </h1>
              <p className="m-0 truncate text-[11px] text-[#bec6e0] sm:text-xs">
                {homepageAstrologer?.specialty || astrologer.specialty}{" "}
                <span className="px-0.5">•</span>{" "}
                {homepageAstrologer?.experience ||
                  `${astrologer.experience}+ Yrs`}{" "}
                Experience
              </p>
            </div>
            <div className="ml-auto hidden items-center gap-2 whitespace-nowrap text-xs text-[#a0a5b5] md:flex">
              <LockKeyhole size={17} className="text-[#20ca94]" /> End-to-End
              Encrypted Consultation
            </div>
          </div>

          <div
            className="chat-messages flex min-h-[400px] max-h-[62vh] flex-col gap-4 overflow-y-auto bg-[linear-gradient(135deg,#fbf8fc_0%,#f6f2f7_100%)] px-3 pt-5 pb-3 sm:min-h-[540px] sm:max-h-[74vh] sm:gap-[18px] sm:px-[22px] sm:pt-[26px] sm:pb-4"
            aria-live="polite"
          >
            <div className="inline-flex max-w-full items-center gap-2 self-center rounded-full border border-[#f3d99e] bg-[#fffaf0] px-3.5 py-2 text-center text-[11px] text-[#7d5800] sm:text-xs">
              <Sparkles size={16} className="flex-none text-[#bd8200]" />{" "}
              Connected with {fullName}. Your session has started.
            </div>
            {messages.map((message) => (
              <article
                className={`flex max-w-[92%] items-start gap-2 sm:max-w-[79%] sm:gap-2.5 ${
                  message.from === "user"
                    ? "flex-row self-end"
                    : "self-start"
                }`}
                key={message.id}
              >
                {message.from === "astrologer" && (
                  <Image
                    src={astrologer.image}
                    alt={`${fullName}`}
                    width={42}
                    height={42}
                    className="mt-1 h-8 w-8 flex-none rounded-full border-2 border-[#e6a90f] object-cover sm:h-9 sm:w-9"
                  />
                )}
                <div className="min-w-0">
                  <div
                    className={`rounded-[15px] border px-3.5 py-3 shadow-[0_2px_5px_#251c0c0a] sm:rounded-[18px] sm:px-4 sm:py-[14px] ${
                      message.from === "user"
                        ? "border-[#f2b322] bg-[#efae24]"
                        : "border-[#eae6df] bg-white"
                    }`}
                  >
                    {message.file && (
                      <div className="mb-3 flex items-center gap-2.5 rounded-2xl bg-[#f6f2f7] px-3 py-2 sm:gap-3 sm:rounded-full sm:px-[13px] sm:py-[10px]">
                        <span className="grid h-9 w-9 flex-none place-items-center rounded-xl bg-white text-[#906500] sm:h-11 sm:w-11">
                          <FileText size={20} />
                        </span>
                        <div className="min-w-0">
                          <strong className="block break-words text-[11px] sm:text-[13px]">
                            {message.file}
                          </strong>
                          <small className="mt-0.5 block text-[10px] text-[#827561] sm:text-[11px]">
                            1.2 MB • Generated by Parashara Vedic Engine
                          </small>
                        </div>
                      </div>
                    )}
                    {message.text && (
                      <p className="m-0 whitespace-pre-wrap break-words text-[13px] leading-[1.5] sm:text-sm sm:leading-[1.55]">
                        {message.text}
                      </p>
                    )}
                  </div>
                  <time
                    className={`mx-1.5 mt-1 block text-[10px] text-[#827561] sm:text-xs ${
                      message.from === "user" ? "text-right" : ""
                    }`}
                  >
                    {message.time}
                  </time>
                </div>
                {message.from === "user" && (
                  <span className="mt-1 grid h-8 w-8 flex-none place-items-center rounded-full bg-[#1d1c1f] text-[10px] font-[650] text-white sm:h-9 sm:w-9 sm:text-xs">
                    You
                  </span>
                )}
              </article>
            ))}
            {ended && (
              <div className="flex items-center gap-2 self-center rounded-full bg-[#e7f8f1] px-4 py-2.5 text-center text-xs text-[#007e58] sm:text-[13px]">
                <CircleCheck size={17} className="shrink-0" /> This consultation
                has ended. Your messages are saved in this session.
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          <form
            className="flex items-center gap-2 border-t border-[#e9e2d8] bg-white px-2.5 py-3 sm:gap-[11px] sm:px-[18px] sm:py-[15px]"
            onSubmit={sendMessage}
          >
            <label className="relative grid h-10 w-10 flex-none cursor-pointer place-items-center rounded-full bg-[#f6f2f7] text-[#675c4a] sm:h-11 sm:w-11">
              <Paperclip size={20} />
              <input
                type="file"
                onChange={(event) =>
                  setAttachment(event.target.files?.[0] || null)
                }
                disabled={ended}
                className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              />
            </label>
            <div className="relative flex min-w-0 flex-1 items-center rounded-full border border-[#d7c4a9] bg-[#fcfafc]">
              {attachment && (
                <span className="absolute bottom-[calc(100%+6px)] left-4 max-w-[75%] truncate rounded-full bg-[#f6f2f7] px-2.5 py-1 text-[11px] text-[#675c4a]">
                  {attachment.name}
                </span>
              )}
              <input
                ref={inputRef}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder={
                  ended
                    ? "This chat session has ended"
                    : `Type your message to ${astrologer.name}...`
                }
                disabled={ended}
                aria-label="Your message"
                className="min-h-[44px] w-full min-w-0 rounded-full border-0 bg-transparent px-3.5 text-xs text-[#201e22] outline-0 placeholder:text-[#897d6a] sm:min-h-[48px] sm:px-4 sm:text-[13px]"
              />
              <button
                type="button"
                onClick={addEmoji}
                disabled={ended}
                aria-label="Add emoji"
                className="mr-1 grid h-9 w-9 flex-none cursor-pointer place-items-center rounded-full border-0 bg-transparent text-[#897d6a] disabled:cursor-default disabled:opacity-50 sm:h-11 sm:w-11"
              >
                <Smile size={20} />
              </button>
            </div>
            <button
              className="inline-flex min-h-[44px] flex-none cursor-pointer items-center justify-center gap-1.5 rounded-full border-0 bg-[#efae24] px-3.5 text-xs font-bold text-[#191713] disabled:cursor-default disabled:opacity-55 sm:min-h-[48px] sm:gap-2 sm:px-[19px] sm:text-[13px]"
              type="submit"
              disabled={ended || (!draft.trim() && !attachment)}
            >
              Send <SendHorizontal size={16} />
            </button>
          </form>
        </section>

        <aside className="grid min-w-0 gap-4 sm:gap-[18px] lg:col-span-4">
          <section className="rounded-[19px] border border-[#ebe5dc] bg-white p-4 shadow-[0_2px_5px_#251c0c0b] sm:rounded-3xl sm:p-5">
            <div className="flex items-center gap-3 border-b border-[#eee9e2] pb-4 sm:gap-4 sm:pb-5">
              <div className="relative h-16 w-16 flex-none sm:h-[72px] sm:w-[72px]">
                <Image
                  src={astrologer.image}
                  alt={fullName}
                  width={82}
                  height={82}
                  className="h-full w-full rounded-full border-[3px] border-[#e7a91a] object-cover"
                />
                <i className="absolute right-0 bottom-px h-4 w-4 rounded-full border-2 border-white bg-[#10b981] sm:h-[19px] sm:w-[19px]" />
              </div>
              <div className="min-w-0">
                <h2 className="m-0 mb-1 flex items-center gap-1.5 text-base font-bold leading-[1.2] sm:text-[17px]">
                  <span className="truncate">{fullName}</span>
                  <BadgeCheck size={18} className="shrink-0 text-[#e7a91a]" />
                </h2>
                <p className="m-0 mb-1 truncate text-[11px] text-[#504534] sm:text-xs">
                  {homepageAstrologer?.specialty || astrologer.specialty}
                </p>
                <div className="text-[11px] text-[#827561] sm:text-xs">
                  <b className="text-[#a96b00]">
                    ★ {homepageAstrologer?.rating || astrologer.rating}
                  </b>{" "}
                  ({homepageAstrologer?.reviews || astrologer.reviews} reviews)
                </div>
              </div>
            </div>

            <div className="my-4 grid grid-cols-2 gap-2.5 sm:my-5 sm:gap-3">
              <div className="flex min-h-[68px] flex-col justify-center gap-1 rounded-2xl bg-[#f6f2f7] px-3.5 py-2.5 sm:min-h-[72px] sm:rounded-full sm:px-[15px] sm:py-3">
                <span className="text-[11px] font-semibold uppercase text-[#827561] sm:text-xs">
                  Experience
                </span>
                <strong className="inline-flex items-center gap-px text-sm sm:text-base">
                  {homepageAstrologer?.experience ||
                    `${astrologer.experience}+ Yrs`}
                </strong>
              </div>
              <div className="flex min-h-[68px] flex-col justify-center gap-1 rounded-2xl border border-[#f3d99e] bg-[#fffaf0] px-3.5 py-2.5 sm:min-h-[72px] sm:rounded-full sm:px-[15px] sm:py-3">
                <span className="text-[11px] font-semibold uppercase text-[#c98308] sm:text-xs">
                  Rate
                </span>
                <strong className="inline-flex items-center gap-px text-sm text-[#7d5800] sm:text-base">
                  <IndianRupee size={16} /> {rate} / min
                </strong>
              </div>
            </div>

            <dl className="m-0 grid text-xs sm:text-[13px]">
              <div className="flex items-start justify-between gap-3.5 border-b border-[#eee9e2] py-2.5">
                <dt className="text-[#827561]">Languages</dt>
                <dd className="m-0 max-w-[64%] text-right font-medium">
                  {astrologer.languages}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3.5 border-b border-[#eee9e2] py-2.5">
                <dt className="text-[#827561]">Specialization</dt>
                <dd className="m-0 max-w-[64%] text-right font-medium">
                  {astrologer.specialty
                    .split(",")
                    .map((item) => item.trim())
                    .join(", ")}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-3.5 pt-2.5">
                <dt className="text-[#827561]">Session Duration</dt>
                <dd className="m-0 max-w-[64%] text-right font-medium">
                  {String(Math.floor(seconds / 60)).padStart(2, "0")} mins{" "}
                  {String(seconds % 60).padStart(2, "0")} secs
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-[19px] bg-[#1d1c1f] p-4 text-[#c3c9db] shadow-[0_2px_5px_#251c0c0b] sm:rounded-3xl sm:p-5">
            <div className="flex items-center justify-between gap-3 text-xs font-bold uppercase tracking-[1px] text-[#a6aaba] sm:text-[15px]">
              <span>Wallet Balance</span>
              <strong className="inline-flex items-center gap-1 rounded-full bg-[#ffffff19] px-3 py-1.5 text-xs font-bold tracking-normal text-[#febb32] sm:text-[15px]">
                <Wallet size={16} /> <IndianRupee size={14} />{" "}
                {balance.toFixed(2)}
              </strong>
            </div>
            <p className="my-3.5 text-xs leading-[1.6]">
              Sufficient balance for approx.{" "}
              <b className="text-white">
                {Math.floor(runway / 60)} more minutes
              </b>{" "}
              at current consultation rate.
            </p>
            <Link
              href="/wallet"
              className="flex min-h-[42px] items-center justify-center gap-2 rounded-full bg-[#f2ae1e] text-xs font-bold text-[#191713] no-underline sm:text-[13px]"
            >
              <CreditCardPlus size={18} /> Recharge Wallet Instantly
            </Link>
          </section>

          <section className="rounded-[19px] border border-[#ebe5dc] bg-[#fcf9fc] p-4 shadow-[0_2px_5px_#251c0c0b] sm:rounded-3xl sm:p-5">
            <h2 className="m-0 mb-3 flex items-center gap-2 text-xs font-bold uppercase text-[#7d5800] sm:text-[13px]">
              <ShieldCheck size={19} /> 100% Confidential Guarantee
            </h2>
            <p className="m-0 text-xs leading-[1.65] text-[#504534] sm:text-[13px]">
              All conversations, kundli details, and birth charts shared during
              this consultation are strictly encrypted and protected under
              AstroMul privacy protocol.
            </p>
            <div className="mt-4 flex items-center gap-2 text-[11px] text-[#827561] sm:text-xs">
              <ShieldCheck size={16} className="flex-none text-[#00a875]" />{" "}
              Certified Vedic Scholar Network (IN-DL-ASTR-01)
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
