import Link from "next/link";
import Image from "next/image";
import { MessageSquareText, Phone } from "lucide-react";

export default function AstrologerCard({ astrologer }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-[17px] border border-[#f0ebf0] bg-white p-4 sm:p-[18px]">
      <div className="flex min-h-[67px] items-center gap-3">
        <Image
          className="h-14 w-14 shrink-0 rounded-full object-cover sm:h-[62px] sm:w-[62px]"
          src={astrologer.image}
          alt={`Portrait of ${astrologer.name}`}
          width={66}
          height={67}
        />
        <div className="min-w-0 flex-1">
          <h3 className="m-0 truncate text-base font-bold leading-snug text-[#211e23] sm:text-[17px]">
            {astrologer.name}{" "}
            <span className="text-[#a87913]" aria-hidden="true">
              ✿
            </span>
          </h3>
          <p className="mt-0.5 mb-0 truncate text-xs font-semibold leading-snug text-[#71685c]">
            {astrologer.specialty}
          </p>
          <small className="mt-0.5 block text-[11px] font-bold leading-snug text-[#71685c]">
            {astrologer.experience} Experience
          </small>
          <strong className="mt-0.5 block text-[11px] text-[#90650a]">
            ★ {astrologer.rating}{" "}
            <span className="font-medium text-[#71685c]">
              ({astrologer.reviews})
            </span>
          </strong>
        </div>
      </div>

      <div>
        <div className="mt-4 mb-3 flex items-center justify-between rounded-full bg-[#f7f3f7] px-3 py-2 text-xs text-[#71685c]">
          <span className="font-semibold">Consultation rate</span>
          <strong className="text-sm text-[#211e23]">
            ₹{astrologer.rate}
            <small className="text-[11px] font-normal">/min</small>
          </strong>
        </div>

        <div className="flex gap-2">
          <Link
            className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#f5f1f6] px-2.5 py-2.5 text-xs font-bold text-[#37333a] no-underline transition-colors hover:bg-[#ebe5ed]"
            href={`/astrologers/${astrologer.slug}/chat`}
          >
            <MessageSquareText size={15} />
            Chat Now
          </Link>
          <Link
            className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#f3ae1c] px-2.5 py-2.5 text-xs font-bold text-[#604500] no-underline shadow-[0_3px_5px_#37230024] transition-opacity hover:opacity-95"
            href={`/astrologers/${astrologer.slug}/audio`}
          >
            <Phone size={15} />
            Call Now
          </Link>
        </div>
      </div>
    </article>
  );
}
