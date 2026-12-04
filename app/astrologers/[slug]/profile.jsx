"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  BadgeCheck,
  Banknote,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  GraduationCap,
  Heart,
  IndianRupee,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import ConsultationButtons from "../../../components/astrologers/ConsultationButtons";
import {
  fallbackTopics,
  sampleReviews,
  tabs,
} from "../../../data/astrologers/astrologer-profile";

export default function AstrologerProfile({
  astrologer,
  details,
  astrologers,
}) {
  const [actionMessage, setActionMessage] = useState("");
  const router = useRouter();
  const displayName = details?.name || astrologer.name;
  const title =
    details?.title || `Verified ${astrologer.specialty} Astrologer & Guide`;
  const topics = details?.topics || fallbackTopics;
  const reviews = details?.reviews || sampleReviews;
  const similarAstrologers = (
    details?.similar ||
    astrologers
      .filter((person) => person.slug !== astrologer.slug)
      .slice(0, 4)
      .map((person) => person.slug)
  )
    .map((slug) => astrologers.find((person) => person.slug === slug))
    .filter(Boolean);
  const expertise = astrologer.specialty
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  const beginConsultation = (type, consultant = astrologer) => {
    router.push(
      `/astrologers/${consultant.slug}/${type === "chat" ? "chat" : "audio"}`,
    );
  };

  return (
    <main className="w-full border-b border-[#d5c4ad4d] bg-[#fffffff2] text-[#211e23]">
      <div className="mx-auto w-full max-w-[1640px] px-4 pt-6 pb-12 sm:px-6 sm:pt-8 lg:px-10 lg:pt-12 lg:pb-16">
        <nav
          className="page-breadcrumb mb-5 flex flex-wrap items-center gap-2 text-xs text-[#8b7b67] sm:mb-[26px] sm:text-sm"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="transition-colors hover:text-[#906500]">
            Home
          </Link>
          <ChevronRight
            size={14}
            aria-hidden="true"
            className="shrink-0 text-[#a89d8f]"
          />
          <Link
            href="/astrologers"
            className="transition-colors hover:text-[#906500]"
          >
            Talk to Astrologer
          </Link>
          <ChevronRight
            size={14}
            aria-hidden="true"
            className="shrink-0 text-[#a89d8f]"
          />
          <strong className="font-[650] text-[#906500]">
            Astrologer Profile
          </strong>
        </nav>

        <section
          className="flex flex-col items-start justify-between gap-6 rounded-[20px] border border-[#f2eee8] bg-[radial-gradient(ellipse_at_78%_38%,#fffaf1_0,transparent_31%),#fff] p-5 shadow-[0_5px_12px_#211e230d] sm:p-7 lg:min-h-[290px] lg:flex-row lg:items-center lg:gap-9 lg:rounded-[32px] lg:px-9 lg:py-8"
          aria-labelledby="profile-name"
        >
          <div className="flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
            <div className="relative flex-none">
              <Image
                className="block h-28 w-28 rounded-[22px] border-[5px] border-[#fff0d0] object-cover sm:h-[136px] sm:w-[136px] sm:rounded-full lg:h-[152px] lg:w-[152px]"
                src={astrologer.image}
                alt={`Portrait of ${displayName}`}
                width={152}
                height={152}
                priority
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h1
                  id="profile-name"
                  className="page-title m-0 text-[28px] font-medium leading-[1.15] tracking-[-0.03em] sm:text-[32px]"
                >
                  {displayName}
                </h1>
                <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[13px] text-[#7d5800]">
                  <BadgeCheck size={16} />
                </span>
              </div>
              <p className="mt-1.5 mb-3 text-sm font-[550] text-[#504534] sm:text-base">
                {title}
              </p>
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#827561] sm:gap-3 sm:text-sm">
                <span className="inline-flex items-center gap-1.5 text-[#1b1b1e]">
                  <Star size={16} className="text-[#ce8700]" />
                  <b>{astrologer.rating.toFixed(1)}</b>
                  <span className="text-[#827561]">
                    ({astrologer.reviews} reviews)
                  </span>
                </span>
                <i className="hidden h-1 w-1 rounded-full bg-[#b9a98f] sm:inline-block" />
                <span>{astrologer.experience} Years Experience</span>
                <i className="hidden h-1 w-1 rounded-full bg-[#b9a98f] sm:inline-block" />
                <span>
                  {details?.consultations || `${astrologer.reviews}+`}{" "}
                  Consultations
                </span>
                <i className="hidden h-1 w-1 rounded-full bg-[#b9a98f] sm:inline-block" />
                <span>{astrologer.languages}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {expertise.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-[#f6f2f7] px-3 py-1.5 text-xs text-[#504534] sm:text-[13px]"
                  >
                    {item}
                  </span>
                ))}
                {astrologer.specialty.toLowerCase().includes("vedic") && (
                  <span className="rounded-lg bg-[#f6f2f7] px-3 py-1.5 text-xs text-[#504534] sm:text-[13px]">
                    Remedial Puja
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="w-full rounded-[20px] border border-[#eee8e2] bg-[#f7f3f7] p-4 sm:p-6 lg:w-[335px] lg:shrink-0 lg:rounded-[32px] lg:p-[25px]">
            <div className="flex items-center justify-between gap-2.5 border-b border-[#e8e1d9] pb-3.5 text-sm text-[#504534]">
              <span>Consultation Tariff</span>
              <strong className="whitespace-nowrap text-[19px] font-medium text-[#7d5800]">
                ₹{astrologer.rate}/min
              </strong>
            </div>
            <ConsultationButtons
              astrologer={astrologer}
              onAction={beginConsultation}
            />
            <p className="mt-4 mb-0 flex items-center justify-center gap-1.5 text-xs text-[#827561]">
              <LockKeyhole size={14} color="#059669" />
              100% Confidential &amp; Secure Session
            </p>
          </div>
        </section>

        <nav
          className="profile-tabs my-6 flex gap-3 overflow-x-auto border-b border-[#e9e2d8] sm:my-8 sm:gap-6"
          aria-label="Profile sections"
        >
          {tabs.map(([id, label], index) => (
            <a
              className={`flex-none whitespace-nowrap border-b-[3px] px-2 pb-3 text-[13px] no-underline transition-colors hover:border-[#f2ae1e] hover:text-[#906500] sm:px-2.5 sm:text-[15px] ${
                index === 0
                  ? "border-[#f2ae1e] font-[650] text-[#906500]"
                  : "border-transparent text-[#504534]"
              }`}
              href={`#${id}`}
              key={id}
            >
              {id === "reviews" ? `${label} (${astrologer.reviews})` : label}
            </a>
          ))}
        </nav>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
          <div className="grid min-w-0 gap-4 sm:gap-6 lg:col-span-8">
            <section
              className="rounded-[19px] border border-[#f3f0ed] bg-white p-5 shadow-[0_2px_7px_#211e2308] sm:p-7 lg:rounded-3xl lg:px-[34px] lg:py-[30px]"
              id="overview"
            >
              <h2 className="m-0 text-lg font-normal leading-[1.3] tracking-[-0.3px] sm:text-xl">
                About Astrologer {displayName}
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-[#504534] sm:text-base sm:leading-[1.75]">
                {details?.bio ||
                  `${displayName} is an experienced ${astrologer.specialty} consultant with ${astrologer.experience} years of practice. They offer thoughtful, personal guidance for life's important questions, drawing on traditional astrology and a careful understanding of each seeker's birth chart.`}
              </p>
              <p className="mt-4 text-sm leading-[1.7] text-[#504534] sm:text-base sm:leading-[1.75]">
                {details?.approach ||
                  `Consultations are available in ${astrologer.languages}. ${displayName} takes time to understand your concerns, explain the chart in clear language, and suggest practical next steps suited to your situation.`}
              </p>
              <div className="mt-6 grid grid-cols-1 gap-3.5 border-t border-[#e9e2d8] pt-5 sm:grid-cols-2 sm:gap-[18px]">
                {(
                  details?.credentials || [
                    "Verified astrology practitioner",
                    `Specialist in ${astrologer.specialty}`,
                  ]
                ).map((credential, index) => (
                  <div
                    key={credential}
                    className="flex min-w-0 items-center gap-3"
                  >
                    <span className="grid h-[42px] w-[42px] shrink-0 place-items-center rounded-full bg-[#fef9ee] text-[#c98308]">
                      {index === 0 ? (
                        <GraduationCap size={19} />
                      ) : (
                        <ShieldCheck size={19} />
                      )}
                    </span>
                    <p className="m-0 min-w-0">
                      <strong className="block text-sm font-normal">
                        {index === 0 ? "Parampara Lineage" : "Certified Scholar"}
                      </strong>
                      <small className="mt-0.5 block text-xs leading-[1.4] text-[#827561]">
                        {credential}
                      </small>
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section
              className="rounded-[19px] border border-[#f3f0ed] bg-white p-5 shadow-[0_2px_7px_#211e2308] sm:p-7 lg:rounded-3xl lg:px-[34px] lg:py-[30px]"
              id="expertise"
            >
              <h2 className="m-0 text-lg font-normal leading-[1.3] tracking-[-0.3px] sm:text-xl">
                Core Specialisations &amp; Disciplines
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-6 sm:grid-cols-2 sm:gap-4">
                {topics.map((topic, index) => (
                  <article
                    key={topic.title}
                    className="rounded-[17px] border border-[#eae6df] bg-[#f7f3f7] p-4 sm:min-h-[150px] sm:rounded-[22px] sm:p-5"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#ffefd1] text-[#906500] sm:h-[42px] sm:w-[42px]">
                      {index === 0 ? (
                        <Heart size={20} color="#7D5800" />
                      ) : index === 1 ? (
                        <BriefcaseBusiness size={20} color="#7D5800" />
                      ) : index === 2 ? (
                        <Banknote size={20} color="#7D5800" />
                      ) : (
                        <Sparkles size={20} color="#7D5800" />
                      )}
                    </span>
                    <h3 className="mt-3 mb-1 text-sm font-normal sm:text-base">
                      {topic.title}
                    </h3>
                    <p className="m-0 text-xs leading-[1.5] text-[#504534] sm:text-[13px]">
                      {topic.description}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            <section
              className="rounded-[19px] border border-[#f3f0ed] bg-white p-5 shadow-[0_2px_7px_#211e2308] sm:p-7 lg:rounded-3xl lg:px-[34px] lg:py-[30px]"
              id="plans"
            >
              <h2 className="m-0 text-lg font-normal leading-[1.3] tracking-[-0.3px] sm:text-xl">
                Consultation Modes &amp; Packages
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 sm:mt-6 sm:gap-[17px]">
                <article className="relative flex min-w-0 flex-col rounded-[18px] border-2 border-[#efae24] bg-[#fffdfa] p-5 sm:rounded-[22px] sm:p-[23px]">
                  <span className="absolute top-3.5 right-3.5 rounded-full bg-[#efae24] px-2.5 py-1 text-[10px] font-normal uppercase">
                    Most Popular
                  </span>
                  <h3 className="m-0 pr-24 text-base font-normal sm:text-lg">
                    Live Text Consultation
                  </h3>
                  <p className="mt-1 mb-4 text-xs text-[#827561]">
                    Real-time interactive chat with chart analysis
                  </p>
                  <strong className="flex items-baseline whitespace-nowrap text-[23px] font-semibold text-[#906500]">
                    <IndianRupee size={19} className="font-bold" />
                    {astrologer.rate}{" "}
                    <small className="text-[11px] font-normal text-[#827561]">
                      / minute
                    </small>
                  </strong>
                  <ul className="my-4 mb-5 grid list-none gap-2.5 p-0 text-[13px] text-[#504534]">
                    <li className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-[#c98d12]" />{" "}
                      Instant connection when online
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-[#c98d12]" />{" "}
                      Detailed planetary chart breakdown
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-[#c98d12]" />{" "}
                      Written remedy notes provided
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => beginConsultation("chat")}
                    className="mt-auto w-full cursor-pointer rounded-full border border-[#f2ae1e] bg-[#f2ae1e] px-3 py-3 text-sm font-[550]"
                  >
                    Start Chat Session
                  </button>
                </article>

                <article className="relative flex min-w-0 flex-col rounded-[18px] border border-[#d5c4ad] p-5 sm:rounded-[22px] sm:p-[23px]">
                  <h3 className="m-0 text-base font-normal sm:text-lg">
                    Priority Audio Call
                  </h3>
                  <p className="mt-1 mb-4 text-xs text-[#827561]">
                    In-depth voice consultation for complex queries
                  </p>
                  <strong className="flex items-baseline whitespace-nowrap text-[23px] font-semibold text-[#906500]">
                    <IndianRupee size={14} />
                    {astrologer.rate}{" "}
                    <small className="text-[11px] font-normal text-[#827561]">
                      / minute
                    </small>
                  </strong>
                  <ul className="my-4 mb-5 grid list-none gap-2.5 p-0 text-[13px] text-[#504534]">
                    <li className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-[#c98d12]" />{" "}
                      Crystal clear direct audio call
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-[#c98d12]" />{" "}
                      Ask your specific life questions
                    </li>
                    <li className="flex items-center gap-2">
                      <Check size={15} className="shrink-0 text-[#c98d12]" />{" "}
                      Post-call summary included
                    </li>
                  </ul>
                  <button
                    type="button"
                    onClick={() => beginConsultation("call")}
                    className="mt-auto w-full cursor-pointer rounded-full border border-[#e1d2bd] bg-white px-3 py-3 text-sm font-[550]"
                  >
                    Start Audio Call
                  </button>
                </article>
              </div>
            </section>

            <section
              className="rounded-[19px] border border-[#f3f0ed] bg-white p-5 shadow-[0_2px_7px_#211e2308] sm:p-7 lg:rounded-3xl lg:px-[34px] lg:py-[30px]"
              id="reviews"
            >
              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div>
                  <h2 className="m-0 text-lg font-normal leading-[1.3] tracking-[-0.3px] sm:text-xl">
                    Client Reviews &amp; Testimonials
                  </h2>
                  <p className="mt-1 mb-0 text-[13px] text-[#827561]">
                    Verified ratings from real seekers across India
                  </p>
                </div>
                <div className="flex items-center gap-2.5 rounded-full bg-[#f7f3f7] px-3.5 py-2 sm:px-4 sm:py-2.5">
                  <strong className="text-2xl text-[#906500] sm:text-[27px]">
                    {astrologer.rating.toFixed(1)}
                  </strong>
                  <span className="grid">
                    <span
                      className="flex items-center gap-px leading-none text-[#d28b00]"
                      role="img"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} size={12} aria-hidden="true" />
                      ))}
                    </span>
                    <small className="text-[10px] text-[#8b7b67]">
                      Based on {astrologer.reviews} reviews
                    </small>
                  </span>
                </div>
              </div>

              <div className="mt-5 grid gap-3.5 sm:mt-[22px]">
                {reviews.map((review) => (
                  <article
                    key={review.name}
                    className="rounded-[20px] bg-[#f7f3f7] p-4 sm:p-[18px]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        style={{ backgroundColor: review.avatarColor }}
                        className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-[#211e23] text-xs text-white"
                      >
                        {review.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </span>
                      <div className="grid min-w-0">
                        <strong className="truncate text-sm font-normal">
                          {review.name}
                        </strong>
                        <small className="truncate text-xs text-[#827561]">
                          {review.place} · {review.age}
                        </small>
                      </div>
                      <span
                        className="ml-auto inline-flex shrink-0 items-center gap-px text-[#ce8700]"
                        role="img"
                        aria-label="5 out of 5 stars"
                      >
                        {Array.from({ length: 5 }, (_, index) => (
                          <Star key={index} size={13} aria-hidden="true" />
                        ))}
                      </span>
                    </div>
                    <p className="my-3.5 text-sm leading-[1.65] text-[#645846]">
                      “{review.quote}”
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(review.tags || ["Chat Consultation", "Guidance"]).map(
                        (tag) => (
                          <span
                            key={tag}
                            className="rounded-2xl border border-[#d5c4ad] bg-white px-3 py-1.5 text-[11px] text-[#7d5800]"
                          >
                            {tag}
                          </span>
                        ),
                      )}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="order-first grid gap-3.5 sm:gap-4 lg:sticky lg:top-[88px] lg:order-last lg:col-span-4">
            <section className="rounded-[19px] border border-[#f3f0ed] bg-white p-5 shadow-[0_2px_7px_#211e2308] sm:rounded-3xl sm:p-6">
              <div className="flex items-center justify-between gap-2.5 border-b border-[#e9e2d8] pb-4">
                <h2 className="m-0 text-base font-semibold sm:text-lg">
                  Consultation Desk
                </h2>
                <span
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11px] font-[650] ${
                    astrologer.online
                      ? "bg-[#eafaf3] text-[#047857]"
                      : "bg-[#f0ecef] text-[#706450]"
                  }`}
                >
                  <i
                    className={`h-2 w-2 rounded-full ${
                      astrologer.online ? "bg-[#10b981]" : "bg-[#9b9182]"
                    }`}
                  />
                  {astrologer.online ? "Online Now" : "Offline"}
                </span>
              </div>
              <dl className="my-4 grid gap-3">
                <div className="flex items-center justify-between gap-3 text-[13px]">
                  <dt className="text-[#504534]">Response Time</dt>
                  <dd className="m-0 text-right font-semibold">
                    {astrologer.online
                      ? "Instant (< 30s)"
                      : "Usually within 1 hour"}
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 text-[13px]">
                  <dt className="text-[#504534]">Total Consultations</dt>
                  <dd className="m-0 text-right font-semibold">
                    {details?.consultations ||
                      `${astrologer.reviews}+ completed`}{" "}
                    completed
                  </dd>
                </div>
                <div className="flex items-center justify-between gap-3 text-[13px]">
                  <dt className="text-[#504534]">Wallet Balance</dt>
                  <dd className="m-0 inline-flex items-center gap-1 text-right font-semibold text-[#bd8000]">
                    ₹250.00 (+ Add)
                  </dd>
                </div>
              </dl>
              <ConsultationButtons
                astrologer={astrologer}
                onAction={beginConsultation}
                compact
              />
              <div className="mt-4 rounded-[22px] bg-[#f7f3f7] p-4">
                <strong className="flex items-center gap-1.5 text-[13px] font-semibold">
                  <ShieldCheck size={16} className="text-[#b77a00]" />
                  Privacy Guarantee
                </strong>
                <p className="mt-2.5 mb-0 text-[13px] leading-[1.65] text-[#827561]">
                  Your birth details and consultation chats are strictly
                  confidential and encrypted end-to-end.
                </p>
              </div>
            </section>

            <section className="rounded-[19px] border border-[#f3f0ed] bg-white p-5 shadow-[0_2px_7px_#211e2308] sm:rounded-3xl sm:p-6">
              <h2 className="mt-0 mb-3 text-base font-semibold sm:text-[17px]">
                Weekly Availability Schedule
              </h2>
              <div className="flex justify-between gap-2.5 border-b border-[#eee8df] py-2.5 text-xs text-[#504534]">
                <span>Monday – Friday</span>
                <strong className="text-right font-medium text-[#047857]">
                  09:00 AM – 09:00 PM
                </strong>
              </div>
              <div className="flex justify-between gap-2.5 border-b border-[#eee8df] py-2.5 text-xs text-[#504534]">
                <span>Saturday</span>
                <strong className="text-right font-medium text-[#047857]">
                  10:00 AM – 08:00 PM
                </strong>
              </div>
              <div className="flex justify-between gap-2.5 pt-2.5 text-xs text-[#504534]">
                <span>Sunday</span>
                <strong className="text-right font-medium text-[#c98308]">
                  Special Puja &amp; Fasting (Off)
                </strong>
              </div>
            </section>
          </aside>
        </div>

        <section className="mt-8 sm:mt-10" id="similar">
          <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="m-0 text-lg font-normal leading-[1.3] tracking-[-0.3px] sm:text-xl">
                Similar Verified Astrologers
              </h2>
              <p className="mt-1 mb-0 text-[13px] text-[#827561]">
                Explore top-rated specialists available right now
              </p>
            </div>
            <Link
              href="/astrologers"
              className="inline-flex flex-none items-center gap-1.5 whitespace-nowrap text-sm font-normal text-[#7d5800] no-underline"
            >
              View All Astrologers{" "}
              <ArrowRight
                size={16}
                aria-hidden="true"
                className="flex-none"
              />
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4">
            {similarAstrologers.map((person, index) => (
              <article
                className="grid min-w-0 grid-cols-[48px_minmax(0,1fr)] items-center gap-x-2.5 gap-y-2 rounded-[17px] border border-[#eee8df] bg-white p-4 shadow-[0_2px_7px_#211e2308] sm:rounded-[18px]"
                key={person.slug}
              >
                <Link
                  className="contents text-inherit"
                  href={`/astrologers/${person.slug}`}
                >
                  <Image
                    src={`/images/verified-astro-${index + 1}.svg`}
                    width={48}
                    height={48}
                    alt={`Portrait of ${person.name}`}
                    className="rounded-full border-2 border-[#f4dfb0] object-cover"
                  />
                  <div className="grid min-w-0 gap-0.5">
                    <strong className="flex items-center gap-1 overflow-hidden text-[13px] font-normal">
                      <span className="truncate">{person.name}</span>
                      <BadgeCheck
                        size={15}
                        className="shrink-0 text-[#ce8700]"
                      />
                    </strong>
                    <span className="truncate text-[11px] text-[#827561]">
                      {person.similarSpecialty || person.specialty} ·{" "}
                      {person.similarExperience || person.experience}+ Yrs
                    </span>
                    <small className="flex items-center gap-1 text-[11px] text-[#504534]">
                      <Star size={13} className="text-[#ce8700]" />
                      <span className="font-semibold text-[#1B1B1E]">
                        {(person.similarRating || person.rating)
                          .toFixed(2)
                          .replace(/0+$/, "")
                          .replace(/\.$/, "")}
                      </span>
                      <span className="font-normal text-[#827561]">
                        ({person.similarReviews || person.reviews})
                      </span>
                    </small>
                  </div>
                </Link>
                <div className="col-span-full mt-0.5 flex items-center justify-between gap-2 border-t border-[#eee8df] pt-2">
                  <strong className="inline-flex items-center text-xs font-medium text-[#906500]">
                    <IndianRupee
                      size={13}
                      aria-hidden="true"
                      className="flex-none"
                    />
                    {person.similarRate || person.rate}/min
                  </strong>
                  <button
                    type="button"
                    onClick={() => beginConsultation("chat", person)}
                    className="cursor-pointer rounded-full border-0 bg-[#f2ae1e] px-3 py-1.5 text-[11px] font-semibold text-[#211e23]"
                  >
                    Chat Now
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {actionMessage && (
          <div
            className="fixed right-3 bottom-3 z-[110] flex max-w-[min(500px,calc(100vw-24px))] items-center gap-2.5 rounded-[15px] border border-[#ccebdd] bg-white px-4 py-3 text-[13px] text-[#315c49] shadow-[0_8px_30px_#211e2320] sm:right-6 sm:bottom-6"
            role="status"
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#eafaf3] text-[#00845d]">
              <Check size={17} />
            </span>
            {actionMessage}
            <button
              type="button"
              onClick={() => setActionMessage("")}
              aria-label="Dismiss"
              className="ml-auto cursor-pointer border-0 bg-transparent text-xl text-[#71685c]"
            >
              ×
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
