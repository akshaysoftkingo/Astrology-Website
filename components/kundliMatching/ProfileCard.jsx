import Link from "next/link";
import { Pencil } from "lucide-react";

function formatBirthDate(date, time) {
  if (!date || !time) return "Not provided";

  const birthDate = new Date(`${date}T${time}:00Z`);
  if (Number.isNaN(birthDate.getTime())) return "Not provided";

  const formattedDate = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(birthDate);
  const formattedTime = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "UTC",
  })
    .format(birthDate)
    .toUpperCase();

  return `${formattedDate}, ${formattedTime}`;
}

export default function ProfileCard({ partner, index, editHref }) {
  const isBride = index === 0;
  const sampleDetails = isBride
    ? { rashi: "Vrishabha (Taurus)", nakshatra: "Rohini (Pad 2)" }
    : { rashi: "Karka (Cancer)", nakshatra: "Pushya (Pad 4)" };

  return (
    <article className="rounded-[24px] border border-[#f0e9e9] bg-[#f7f3f7] p-6 max-[650px]:p-4">
      <div className="mb-5 flex items-center gap-3">
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-base font-semibold ${
            isBride
              ? "bg-[#f6e5cb] text-[#96680d]"
              : "bg-[#e9e4d7] text-[#85610e]"
          }`}
          aria-hidden="true"
        >
          {isBride ? "P" : "A"}
        </span>
        <div className="min-w-0">
          <span className="block text-[10px] font-extrabold tracking-[0.08em] text-[#a27619] uppercase">
            {isBride ? "Bride Profile" : "Groom Profile"}
          </span>
          <h2 className="m-0 truncate text-[17px] font-bold text-[#29262b]">
            {partner.name}
          </h2>
        </div>
        <Link
          href={editHref}
          className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-[#e9e5e9] px-3 py-1.5 text-[11px] font-semibold text-[#39343a] no-underline transition-colors hover:bg-[#ded9df] print:hidden"
        >
          <Pencil size={12} aria-hidden="true" />
          Edit Birth Details
        </Link>
      </div>
      <dl className="m-0 grid grid-cols-2 gap-2">
        <div className="rounded-full bg-white px-3 py-2">
          <dt className="text-[11px] font-semibold text-[#7b7063]">
            Date &amp; Time
          </dt>
          <dd className="mt-0.5 mb-0 text-[13px] font-medium text-[#302c30]">
            {formatBirthDate(partner.date, partner.time)}
          </dd>
        </div>
        <div className="rounded-full bg-white px-3 py-2">
          <dt className="text-[11px] font-semibold text-[#7b7063]">
            Birth Place
          </dt>
          <dd className="mt-0.5 mb-0 truncate text-[13px] font-medium text-[#302c30]">
            {partner.place}
          </dd>
        </div>
        <div className="rounded-full bg-white px-3 py-2">
          <dt className="text-[11px] font-semibold text-[#7b7063]">
            Rashi (Moon Sign)
          </dt>
          <dd className="mt-0.5 mb-0 truncate text-[13px] font-medium text-[#302c30]">
            {sampleDetails.rashi}
          </dd>
        </div>
        <div className="rounded-full bg-white px-3 py-2">
          <dt className="text-[11px] font-semibold text-[#7b7063]">
            Nakshatra
          </dt>
          <dd className="mt-0.5 mb-0 truncate text-[13px] font-medium text-[#302c30]">
            {sampleDetails.nakshatra}
          </dd>
        </div>
      </dl>
    </article>
  );
}
