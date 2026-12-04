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

import "./session.css";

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
    <main className="chat-session-page w-full min-h-[calc(100vh-70px)] px-10 pb-12 border-b border-[#d5c4ad4d] bg-white text-[#201e22]">
      <header className="chat-session-header relative min-h-[82px] mx-[-40px] mb-[38px] px-[max(40px,calc((100vw-1560px)/2))] border-b border-[#d5c4ad4d] flex items-center justify-between gap-[18px]">
        <Link
          href={`/astrologers/${astrologer.slug}`}
          className="chat-back-link inline-flex items-center gap-[9px] text-[#504534] text-base no-underline whitespace-nowrap"
        >
          <ArrowLeft size={22} /> Back to Astrologer Profile
        </Link>
        <div className="chat-session-actions flex items-center gap-4">
          <span className="chat-session-id inline-flex items-center gap-[9px] min-h-[44px] rounded-full whitespace-nowrap px-[18px] bg-[#f6f2f7] font-[650]">
            Session ID:{" "}
            <strong className="text-[#b87800] font-semibold tracking-[1px]">
              {sessionId}
            </strong>
          </span>
          <span className="chat-session-timer inline-flex items-center gap-[9px] min-h-[44px] px-[17px] border border-[#f4d38c] rounded-full bg-[#fffaf0] text-[#8c6200] font-[750] tracking-[1px]">
            <Timer size={20} /> {formatTime(seconds)}
          </span>
          <button
            className="chat-end-button inline-flex items-center justify-center gap-[9px] min-h-[44px] px-[23px] border-0 rounded-full bg-[#c7191e] text-white font-[650] cursor-pointer disabled:bg-[#777] disabled:cursor-default"
            onClick={() => setEnded(true)}
            disabled={ended}
          >
            {ended ? <PhoneOff size={18} /> : <Phone size={18} />}{" "}
            {ended ? "Chat Ended" : "End Chat"}
          </button>
        </div>
      </header>

      <div className="chat-session-layout grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-[30px] max-w-[1560px] mx-auto items-start">
        <section className="chat-conversation-card min-w-0 overflow-hidden border border-[#ece6dd] rounded-[28px] bg-[#fbf9fc] shadow-[0_2px_5px_#251c0c0b] flex flex-col">
          <div className="chat-conversation-heading min-h-[86px] px-[22px] py-[14px] bg-[#1b1b1e] text-white flex items-center gap-3">
            <Image
              src={astrologer.image}
              alt=""
              width={58}
              height={58}
              className="chat-heading-avatar flex-none w-[48px] h-[48px] border-[3px] border-[#9b7316] rounded-full object-cover"
            />
            <div>
              <h1 className="flex items-center gap-[7px] m-0 mb-1 text-[17px] leading-[1.25] font-bold">
                {fullName} <BadgeCheck size={20} className="text-[#efae24]" />
              </h1>
              <p className="m-0 text-[#bec6e0] text-xs">
                {homepageAstrologer?.specialty || astrologer.specialty}{" "}
                <span className="px-[3px]">•</span>{" "}
                {homepageAstrologer?.experience ||
                  `${astrologer.experience}+ Yrs`}{" "}
                Experience
              </p>
            </div>
            <div className="chat-encryption-label flex items-center gap-2 ml-auto text-[#a0a5b5] text-xs whitespace-nowrap">
              <LockKeyhole size={18} className="text-[#20ca94]" /> End-to-End
              Encrypted Consultation
            </div>
          </div>

          <div
            className="chat-messages min-h-[560px] max-h-[min(76vh,850px)] overflow-y-auto px-[22px] pt-[26px] pb-4 bg-[linear-gradient(135deg,#fbf8fc_0%,#f6f2f7_100%)] flex flex-col gap-[18px]"
            aria-live="polite"
          >
            <div className="chat-connected-banner self-center inline-flex items-center gap-2 max-w-full px-[15px] py-2 border border-[#f3d99e] rounded-full bg-[#fffaf0] text-[#7d5800] text-xs text-center">
              <Sparkles size={18} className="flex-none text-[#bd8200]" />{" "}
              Connected with {fullName}. Your session has started.
            </div>
            {messages.map((message) => (
              <article
                className={`chat-message-row flex items-start gap-[10px] max-w-[79%] ${message.from === "user" ? "is-user self-end flex-row" : "is-astrologer self-start"}`}
                key={message.id}
              >
                {message.from === "astrologer" && (
                  <Image
                    src={astrologer.image}
                    alt={`${fullName}`}
                    width={42}
                    height={42}
                    className="chat-message-avatar flex-none w-[36px] h-[36px] mt-[5px] border-2 border-[#e6a90f] rounded-full object-cover"
                  />
                )}
                <div className="chat-message-content min-w-0">
                  <div
                    className={`chat-bubble px-4 py-[14px] border rounded-[18px] shadow-[0_2px_5px_#251c0c0a] ${message.from === "user" ? "border-[#f2b322] bg-[#efae24]" : "border-[#eae6df] bg-white"}`}
                  >
                    {message.file && (
                      <div className="chat-file-card flex items-center gap-3 mb-3 px-[13px] py-[10px] rounded-full bg-[#f6f2f7]">
                        <span className="grid flex-none w-[44px] h-[44px] place-items-center rounded-xl bg-white text-[#906500]">
                          <FileText size={25} />
                        </span>
                        <div>
                          <strong className="block overflow-wrap-anywhere text-[13px]">
                            {message.file}
                          </strong>
                          <small className="block mt-[3px] text-[#827561] text-[11px]">
                            1.2 MB • Generated by Parashara Vedic Engine
                          </small>
                        </div>
                      </div>
                    )}
                    {message.text && (
                      <p className="m-0 text-sm leading-[1.55] whitespace-pre-wrap overflow-wrap-anywhere">
                        {message.text}
                      </p>
                    )}
                  </div>
                  <time
                    className={`block mt-[6px] mx-[7px] text-[#827561] text-xs ${message.from === "user" ? "text-right" : ""}`}
                  >
                    {message.time}
                  </time>
                </div>
                {message.from === "user" && (
                  <span className="chat-user-avatar grid flex-none w-[36px] h-[36px] mt-[5px] rounded-full place-items-center bg-[#1d1c1f] text-white text-xs font-[650]">
                    You
                  </span>
                )}
              </article>
            ))}
            {ended && (
              <div className="chat-ended-notice self-center flex items-center gap-2 px-4 py-[10px] rounded-full bg-[#e7f8f1] text-[#007e58] text-[13px]">
                <CircleCheck size={18} /> This consultation has ended. Your
                messages are saved in this session.
              </div>
            )}
            <div ref={messageEndRef} />
          </div>

          <form
            className="chat-composer flex items-center gap-[11px] px-[18px] py-[15px] border-t border-[#e9e2d8] bg-white"
            onSubmit={sendMessage}
          >
            <label className="chat-attach-button relative grid flex-none w-[44px] h-[44px] place-items-center rounded-full bg-[#f6f2f7] text-[#675c4a] cursor-pointer">
              <Paperclip size={22} />
              <input
                type="file"
                onChange={(event) =>
                  setAttachment(event.target.files?.[0] || null)
                }
                disabled={ended}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </label>
            <div className="chat-input-wrap relative flex flex-1 min-w-0 items-center border border-[#d7c4a9] rounded-full bg-[#fcfafc]">
              {attachment && (
                <span className="chat-attachment-chip absolute left-4 bottom-[calc(100%+6px)] max-w-[75%] overflow-hidden px-[10px] py-[5px] rounded-full bg-[#f6f2f7] text-[#675c4a] text-[11px] text-ellipsis whitespace-nowrap">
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
                className="w-full min-w-0 min-h-[48px] px-4 border-0 outline-0 rounded-full bg-transparent text-[#201e22] text-[13px] placeholder:text-[#897d6a]"
              />
              <button
                type="button"
                onClick={addEmoji}
                disabled={ended}
                aria-label="Add emoji"
                className="grid flex-none w-[46px] h-[46px] mr-[5px] place-items-center border-0 rounded-full bg-transparent text-[#897d6a] cursor-pointer disabled:cursor-default disabled:opacity-50"
              >
                <Smile size={22} />
              </button>
            </div>
            <button
              className="chat-send-button inline-flex flex-none min-h-[48px] items-center justify-center gap-2 px-[19px] border-0 rounded-full bg-[#efae24] text-[#191713] text-[13px] font-bold cursor-pointer disabled:opacity-55 disabled:cursor-default"
              type="submit"
              disabled={ended || (!draft.trim() && !attachment)}
            >
              Send <SendHorizontal size={18} />
            </button>
          </form>
        </section>

        <aside className="chat-sidebar grid gap-[18px] min-w-0">
          <section className="chat-astrologer-card px-5 py-5 border border-[#ebe5dc] rounded-3xl bg-white shadow-[0_2px_5px_#251c0c0b]">
            <div className="chat-astrologer-identity flex items-center gap-4 pb-5 border-b border-[#eee9e2]">
              <div className="chat-sidebar-avatar-wrap relative flex-none w-[72px] h-[72px]">
                <Image
                  src={astrologer.image}
                  alt={fullName}
                  width={82}
                  height={82}
                  className="w-[72px] h-[72px] border-[3px] border-[#e7a91a] rounded-full object-cover"
                />
                <i className="absolute right-0 bottom-px w-[19px] h-[19px] border-2 border-white rounded-full bg-[#10b981]" />
              </div>
              <div>
                <h2 className="flex items-center gap-[7px] m-0 mb-1 text-[17px] leading-[1.2] font-bold">
                  {fullName} <BadgeCheck size={19} className="text-[#e7a91a]" />
                </h2>
                <p className="m-0 mb-[5px] text-[#504534] text-xs">
                  {homepageAstrologer?.specialty || astrologer.specialty}
                </p>
                <div className="chat-review-line text-[#827561] text-xs">
                  <b className="text-[#a96b00]">
                    ★ {homepageAstrologer?.rating || astrologer.rating}
                  </b>{" "}
                  ({homepageAstrologer?.reviews || astrologer.reviews} reviews)
                </div>
              </div>
            </div>
            <div className="chat-stat-pills grid grid-cols-2 gap-3 my-[19px] mb-[22px]">
              <div className="min-h-[72px] px-[15px] py-3 rounded-full bg-[#f6f2f7] flex flex-col justify-center gap-1">
                <span className="text-[#827561] text-xs font-semibold uppercase">
                  Experience
                </span>
                <strong className="inline-flex items-center gap-px text-base">
                  {homepageAstrologer?.experience ||
                    `${astrologer.experience}+ Yrs`}
                </strong>
              </div>
              <div className="min-h-[72px] px-[15px] py-3 rounded-full border border-[#f3d99e] bg-[#fffaf0] flex flex-col justify-center gap-1">
                <span className="text-[#c98308] text-xs font-semibold uppercase">
                  Rate
                </span>
                <strong className="inline-flex items-center gap-px text-base text-[#7d5800]">
                  <IndianRupee size={17} /> {rate} / min
                </strong>
              </div>
            </div>
            <dl className="chat-detail-list grid m-0">
              <div className="flex items-start justify-between gap-[14px] py-[10px] border-b border-[#eee9e2] text-[13px]">
                <dt className="text-[#827561]">Languages</dt>
                <dd className="max-w-[64%] m-0 text-right font-medium">
                  {astrologer.languages}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-[14px] py-[10px] border-b border-[#eee9e2] text-[13px]">
                <dt className="text-[#827561]">Specialization</dt>
                <dd className="max-w-[64%] m-0 text-right font-medium">
                  {astrologer.specialty
                    .split(",")
                    .map((item) => item.trim())
                    .join(", ")}
                </dd>
              </div>
              <div className="flex items-start justify-between gap-[14px] py-[10px] border-b-0 pb-0 text-[13px]">
                <dt className="text-[#827561]">Session Duration</dt>
                <dd className="max-w-[64%] m-0 text-right font-medium">
                  {String(Math.floor(seconds / 60)).padStart(2, "0")} mins{" "}
                  {String(seconds % 60).padStart(2, "0")} secs
                </dd>
              </div>
            </dl>
          </section>

          <section className="chat-wallet-card px-5 py-5 rounded-3xl bg-[#1d1c1f] text-[#c3c9db] shadow-[0_2px_5px_#251c0c0b]">
            <div className="chat-wallet-title flex items-center justify-between gap-3 text-[#a6aaba] text-[15px] font-bold tracking-[1px] uppercase">
              <span>Wallet Balance</span>
              <strong className="inline-flex items-center gap-[3px] px-[11px] py-[7px] rounded-full bg-[#ffffff19] text-[#febb32] text-[15px] tracking-0 font-bold">
                <Wallet size={17} /> <IndianRupee size={15} />{" "}
                {balance.toFixed(2)}
              </strong>
            </div>
            <p className="my-[14px] text-xs leading-[1.6]">
              Sufficient balance for approx.{" "}
              <b className="text-white">
                {Math.floor(runway / 60)} more minutes
              </b>{" "}
              at current consultation rate.
            </p>
            <Link
              href="/wallet"
              className="flex min-h-[42px] items-center justify-center gap-[7px] rounded-full bg-[#f2ae1e] text-[#191713] text-[13px] font-bold no-underline"
            >
              <CreditCardPlus size={18} /> Recharge Wallet Instantly
            </Link>
          </section>

          <section className="chat-privacy-card px-5 py-5 border border-[#ebe5dc] rounded-3xl bg-[#fcf9fc] shadow-[0_2px_5px_#251c0c0b]">
            <h2 className="flex items-center gap-[9px] m-0 mb-[14px] text-[#7d5800] text-[13px] uppercase font-bold">
              <ShieldCheck size={20} /> 100% Confidential Guarantee
            </h2>
            <p className="m-0 text-[#504534] text-[13px] leading-[1.65]">
              All conversations, kundli details, and birth charts shared during
              this consultation are strictly encrypted and protected under
              AstroMul privacy protocol.
            </p>
            <div className="flex items-center gap-2 mt-[18px] text-[#827561] text-xs">
              <ShieldCheck size={17} className="flex-none text-[#00a875]" />{" "}
              Certified Vedic Scholar Network (IN-DL-ASTR-01)
            </div>
          </section>
        </aside>
      </div>
    </main>
  );
}
