"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  BadgeCheck,
  Bell,
  Hourglass,
  MessageSquareText,
  Phone,
  Star,
} from "lucide-react";

export default function ConsultantCard({ person }) {
  const [notice, setNotice] = useState("");

  return (
    <article className="directory-card min-w-0 rounded-[20px] border border-[#e9e9e9] bg-white p-[17px] shadow-[0_2px_5px_#211e2308]">
      <Link
        href={`/astrologers/${person.slug}`}
        className="consultant-profile-link block text-inherit"
      >
        <div className="directory-card-top mb-[13px] flex items-center justify-between">
          <span
            className={`availability inline-flex items-center gap-[6px] rounded-full px-[10px] py-[3px] text-xs font-[650] ${person.online ? "bg-[#eafaf3] text-[#00845d]" : "is-offline bg-[#efebef] font-medium text-[#655d52]"}`}
          >
            <i
              className={`inline-block h-[7px] w-[7px] rounded-full ${person.online ? "bg-[#10b981]" : "bg-[#9c917f]"}`}
            />
            {person.online ? "Online" : "Offline"}
          </span>
          <span className="experience-pill inline-flex items-center gap-[6px] rounded-full bg-[#f6f2f7] px-[10px] py-[3px] text-xs font-[650] text-[#504534]">
            {person.experience}+ Yrs
          </span>
        </div>
        <div className="consultant-info flex min-h-[66px] items-center gap-3">
          <Image
            src={person.image}
            className="consultant-avatar flex-none rounded-full border-2 border-[#e5ad34] object-cover"
            width={60}
            height={60}
            alt={`${person.name}, astrologer`}
          />
          <div className="consultant-copy min-w-0 flex-1">
            <h2 className="m-0 flex items-center gap-1 text-base font-bold leading-[1.25] sm:text-[17px]">
              <span className="truncate">{person.name}</span>
              <BadgeCheck
                size={18}
                fill="currentColor"
                className="flex-none text-[#906500] stroke-white"
              />
            </h2>
            <p className="mt-[3px] block overflow-hidden text-ellipsis whitespace-nowrap text-[13px] font-medium leading-[1.35] text-[#504534]">
              {person.specialty}
            </p>
            <small className="mt-[3px] block overflow-hidden text-ellipsis whitespace-nowrap text-xs font-medium leading-[1.35] text-[#8b7b67]">
              {person.languages}
            </small>
          </div>
        </div>
        <div className="consultant-rating mt-[15px] flex items-center justify-between gap-2 rounded-full bg-[#f6f2f7] px-[11px] py-2 whitespace-nowrap">
          <span className="inline-flex items-center gap-1 text-[13px]">
            <Star size={17} fill="currentColor" className="text-[#f2ae1e]" />{" "}
            <b>{person.rating.toFixed(1)}</b>{" "}
            <small className="mt-1 text-[11px] font-medium text-[#827561]">
              ({person.reviews})
            </small>
          </span>
          <strong className="text-sm">
            ₹{person.rate}{" "}
            <small className="text-[11px] font-medium text-[#827561]">
              / min
            </small>
          </strong>
        </div>
      </Link>
      {person.online ? (
        <div className="consultant-actions mt-[18px] flex gap-2">
          <Link
            href={`/astrologers/${person.slug}/chat`}
            className="inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-full border-0 bg-[#f6f2f7] px-[7px] py-[9px] font-[650] no-underline"
          >
            <MessageSquareText size={17} /> Chat
          </Link>
          <Link
            href={`/astrologers/${person.slug}/audio`}
            className="call-action inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-full border-0 bg-[#f2ae1e] px-[7px] py-[9px] font-[650] text-[#604500] no-underline"
          >
            <Phone size={17} /> Call
          </Link>
        </div>
      ) : (
        <div className="consultant-actions mt-[18px] flex gap-2">
          <button
            onClick={() =>
              setNotice(`${person.name} has been added to your queue`)
            }
            className="inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-full border-0 bg-[#f6f2f7] px-[7px] py-[9px] font-[650]"
          >
            <Hourglass size={17} /> Queue
          </button>
          <button
            onClick={() =>
              setNotice(`We'll notify you when ${person.name} is online`)
            }
            className="inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-[6px] rounded-full border-0 bg-[#f6f2f7] px-[7px] py-[9px] font-[650]"
          >
            <Bell size={17} /> Notify
          </button>
        </div>
      )}
      {notice && (
        <p
          className="card-notice mt-[10px] text-center text-[11px] text-[#00845d]"
          role="status"
        >
          {notice}
        </p>
      )}
    </article>
  );
}
