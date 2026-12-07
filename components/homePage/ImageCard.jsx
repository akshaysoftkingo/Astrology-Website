import Link from "next/link";
import { CalendarCheck, UserRoundGroup } from "lucide-react";

import { getProductHref } from "@/data/store/products";

export default function ImageCard({ item, kind }) {
  const style = { backgroundImage: `url("${item.image}")` };
  const badge = item.badge ?? item.temple;
  const meta =
    item.meta ??
    (item.pandits ? `Performed by ${item.pandits} Vedic Pandits` : "");
  const MetaIcon =
    item.metaIcon === "calendar" ? CalendarCheck : UserRoundGroup;
  const isPuja = kind === "puja";
  const productHref = isPuja ? "#" : item.href || getProductHref(item.title);

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-[17px] border border-[#f0ebf0] bg-white">
      <div
        className={`relative bg-[#ede4d8] bg-cover bg-center ${
          isPuja
            ? "h-[195px] sm:h-[205px]"
            : "m-3 h-[170px] rounded-[13px] sm:m-3.5 sm:h-[190px]"
        }`}
        style={style}
      >
        <span
          className={`absolute top-3 rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#211e23] shadow-[0_2px_5px_#16161619] ${
            isPuja ? "left-3" : "right-3"
          }`}
        >
          {badge}
        </span>
      </div>

      <div
        className={`flex flex-1 flex-col ${
          isPuja ? "p-4 sm:p-5" : "px-4 pb-4 sm:px-5 sm:pb-5"
        }`}
      >
        <h3 className="mt-0 mb-2 text-lg font-bold leading-snug text-[#211e23] sm:text-[21px]">
          {item.title}
        </h3>
        <p className="m-0 flex-1 text-sm leading-relaxed text-[#71685c] sm:text-[15px]">
          {item.description}
        </p>

        {isPuja ? (
          <>
            <span className="mt-3.5 flex items-center gap-1.5 text-[11px] font-bold text-[#76664b]">
              <MetaIcon size={14} aria-hidden="true" />
              {meta}
            </span>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
              <div className="grid leading-tight">
                <small className="text-[11px] font-semibold text-[#71685c]">
                  Dakshina
                </small>
                <strong className="text-lg font-bold text-[#211e23] sm:text-xl">
                  {item.price}
                </strong>
              </div>
              <Link
                className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#f3ae1c] px-3.5 py-2 text-[11px] font-bold text-[#604500] no-underline shadow-[0_3px_5px_#37230024] transition-opacity hover:opacity-95 xl:px-4 xl:py-2.5 xl:text-xs"
                href={item.slug ? `/puja/${item.slug}` : "#contact"}
              >
                View Details &amp; Book
              </Link>
            </div>
          </>
        ) : (
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2.5 pt-4">
            <strong className="text-lg font-bold text-[#211e23] sm:text-xl">
              {item.price}
            </strong>
            <Link
              className="inline-flex items-center justify-center whitespace-nowrap rounded-full bg-[#f5f1f6] px-4 py-2.5 text-xs font-bold text-[#37333a] no-underline transition-colors hover:bg-[#ebe5ed]"
              href={productHref}
            >
              View Product
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
