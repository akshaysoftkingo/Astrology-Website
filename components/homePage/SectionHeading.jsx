import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  action,
  centered = false,
  descriptionRight = false,
  descriptionNoWrap = false,
}) {
  return (
    <div
      className={`mb-6 flex flex-col gap-2.5 sm:mb-7 md:gap-6 ${
        centered
          ? "items-center text-center"
          : `items-start md:flex-row md:justify-between ${
              descriptionRight ? "md:items-center" : "md:items-end"
            }`
      }`}
    >
      <div className={centered ? "mx-auto" : "min-w-0"}>
        {eyebrow && (
          <span className="block text-xs font-extrabold uppercase tracking-[0.3px] text-[#90650a]">
            {eyebrow}
          </span>
        )}
        <h2 className="mt-1.5 mb-1 text-2xl font-bold leading-tight tracking-[-0.025em] text-[#211e23] sm:text-[28px] lg:text-[32px]">
          {title}
        </h2>
        {description && !descriptionRight && (
          <p
            className={`m-0 text-sm leading-relaxed text-[#71685c] sm:text-[15px] ${
              centered
                ? "mx-auto max-w-xl"
                : descriptionNoWrap
                  ? "max-w-2xl xl:max-w-none"
                  : "max-w-lg"
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {description && descriptionRight && (
        <p className="m-0 max-w-lg text-sm leading-relaxed text-[#71685c] sm:text-[15px]">
          {description}
        </p>
      )}

      {action && (
        <Link
          className="inline-flex shrink-0 items-center gap-1.5 pb-0.5 text-[13px] font-bold text-[#90650a] no-underline transition-opacity hover:opacity-80 md:pb-1 whitespace-nowrap"
          href={action.href || "#"}
        >
          {action.stars > 0 && (
            <span
              className="mr-1 inline-flex items-center gap-0.5 text-[#f3ae1c]"
              aria-label={`${action.stars} out of 5 stars`}
            >
              {Array.from({ length: action.stars }, (_, index) => (
                <Star
                  key={index}
                  size={12}
                  fill="currentColor"
                  aria-hidden="true"
                />
              ))}
            </span>
          )}
          <span className={action.stars ? "text-[#242126]" : ""}>
            {action.label}
          </span>
          {!action.stars && <ArrowRight size={15} aria-hidden="true" />}
        </Link>
      )}
    </div>
  );
}
