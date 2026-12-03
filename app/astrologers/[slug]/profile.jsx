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
  GraduationCap,
  Heart,
  IndianRupee,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";
import ConsultationButtons from "../../../components/astrologers/ConsultationButtons";
import "./profile.css";

const tabs = [
  ["overview", "Overview & Bio"],
  ["expertise", "Expertise & Remedies"],
  ["plans", "Consultation Plans"],
  ["reviews", "Reviews & Ratings"],
  ["similar", "Similar Astrologers"],
];

const fallbackTopics = [
  {
    title: "Love & Relationships",
    description:
      "Compatibility, marriage timing, and clear guidance for important relationship decisions.",
  },
  {
    title: "Career & Business",
    description:
      "Practical insight on career changes, business decisions, and auspicious timing.",
  },
  {
    title: "Wealth & Finance",
    description:
      "Understand financial periods and plan important decisions with greater confidence.",
  },
  {
    title: "Vedic Remedies",
    description:
      "Traditional mantras, gemstone guidance, and simple remedies tailored to your chart.",
  },
];

const sampleReviews = [
  {
    name: "Ananya S.",
    place: "Mumbai",
    age: "3 days ago",
    quote:
      "The consultation was thoughtful and easy to understand. I received practical guidance for the questions I brought.",
  },
  {
    name: "Rahul M.",
    place: "Pune",
    age: "1 week ago",
    quote:
      "A patient and detailed reading. The astrologer explained the chart clearly and answered all my follow-up questions.",
  },
];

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
    <main className="profile-page w-full m-0 px-[max(40px,calc((100vw-1440px)/2))] pt-[42px] pb-16 bg-[#fffffff2] text-[#211e23] border-b border-[#d5c4ad4d]">
      <nav
        className="profile-breadcrumb flex flex-wrap items-center gap-2 m-0 mb-[26px] text-[#8b7b67] text-sm"
        aria-label="Breadcrumb"
      >
        <Link href="/" className="hover:text-[#906500] transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link
          href="/astrologers"
          className="hover:text-[#906500] transition-colors"
        >
          Talk to Astrologer
        </Link>
        <span>/</span>
        <strong className="text-[#906500] font-[650]">
          Astrologer Profile
        </strong>
      </nav>

      <section
        className="profile-hero flex items-center justify-between gap-9 min-h-[290px] px-9 py-8 border border-[#f2eee8] rounded-[32px] bg-[radial-gradient(ellipse_at_78%_38%,#fffaf1_0,transparent_31%),#fff] shadow-[0_5px_12px_#211e230d]"
        aria-labelledby="profile-name"
      >
        <div className="profile-identity flex items-center gap-6 min-w-0">
          <div className="profile-photo-wrap relative flex-none">
            <Image
              className="profile-photo block w-[152px] h-[152px] border-[5px] border-[#fff0d0] rounded-full object-cover"
              src={astrologer.image}
              alt={`Portrait of ${displayName}`}
              width={152}
              height={152}
              priority
            />
          </div>
          <div className="profile-intro min-w-0">
            <div className="profile-name-line flex flex-wrap items-center gap-[3px]">
              <h1
                id="profile-name"
                className="m-0 text-[32px] leading-[1.15] tracking-[-1.5px] font-medium"
              >
                {displayName}
              </h1>
              <span className="verified-master inline-flex items-center gap-[6px] rounded-full px-3 py-[7px] text-[#7d5800] text-[13px] whitespace-nowrap">
                <BadgeCheck size={16} />
              </span>
            </div>
            <p className="profile-title mt-[5px] mb-3 text-[#504534] font-[550]">
              {title}
            </p>
            <div className="profile-stats flex flex-wrap items-center gap-3 text-sm text-[#827561]">
              <span className="profile-rating inline-flex items-center gap-[5px] text-[#1b1b1e]">
                <Star size={16} className="text-[#ce8700]" />
                <b>{astrologer.rating.toFixed(1)}</b>
                <p className="text-[#827561]">({astrologer.reviews} reviews)</p>
              </span>
              <i className="w-1 h-1 rounded-full bg-[#b9a98f]" />
              <span>{astrologer.experience} Years Experience</span>
              <i className="w-1 h-1 rounded-full bg-[#b9a98f]" />
              <span>
                {details?.consultations || `${astrologer.reviews}+`}{" "}
                Consultations
              </span>
              <i className="w-1 h-1 rounded-full bg-[#b9a98f]" />
              <span>{astrologer.languages}</span>
            </div>
            <div className="profile-tags flex flex-wrap gap-2 mt-[15px]">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-[8px] bg-[#f6f2f7] px-[11px] py-[6px] text-[#504534] text-[13px]"
                >
                  {item}
                </span>
              ))}
              {astrologer.specialty.toLowerCase().includes("vedic") && (
                <span className="rounded-[8px] bg-[#f6f2f7] px-[11px] py-[6px] text-[#504534] text-[13px]">
                  Remedial Puja
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="profile-tariff flex-[0_0_335px] w-[335px] p-[25px] border border-[#eee8e2] rounded-[32px] bg-[#f7f3f7]">
          <div className="profile-tariff-line flex items-center justify-between gap-[10px] pb-[14px] border-b border-[#e8e1d9] text-sm text-[#504534]">
            <span>Consultation Tariff</span>
            <strong className="text-[#7d5800] text-[19px] font-medium whitespace-nowrap">
              ₹{astrologer.rate}/min
            </strong>
          </div>
          <ConsultationButtons
            astrologer={astrologer}
            onAction={beginConsultation}
          />
          <p className="flex items-center justify-center gap-[6px] mt-[19px] text-[#827561] text-xs">
            <LockKeyhole size={14} color="#059669" />
            100% Confidential &amp; Secure Session
          </p>
        </div>
      </section>

      <nav
        className="profile-tabs flex gap-[25px] overflow-x-auto my-[31px] mb-[30px] border-b border-[#e9e2d8]"
        aria-label="Profile sections"
      >
        {tabs.map(([id, label], index) => (
          <a
            className={`flex-none border-b-[3px] border-transparent px-[10px] pb-[13px] text-[#504534] text-[15px] whitespace-nowrap hover:border-[#f2ae1e] hover:text-[#906500] ${index === 0 ? "is-current border-[#f2ae1e] text-[#906500] font-[650]" : ""}`}
            href={`#${id}`}
            key={id}
          >
            {id === "reviews" ? `${label} (${astrologer.reviews})` : label}
          </a>
        ))}
      </nav>

      <div className="profile-content-grid grid grid-cols-[minmax(0,1.85fr)_minmax(285px,0.9fr)] items-start gap-7">
        <div className="profile-content-main grid gap-[26px] min-w-0">
          <section
            className="profile-panel profile-bio border border-[#f3f0ed] rounded-3xl bg-white shadow-[0_2px_7px_#211e2308] px-[34px] py-[30px]"
            id="overview"
          >
            <h2 className="m-0 text-xl leading-[1.3] font-normal tracking-[-0.3px]">
              About Astrologer {displayName}
            </h2>
            <p className="mt-[17px] text-[#504534] text-base leading-[1.75]">
              {details?.bio ||
                `${displayName} is an experienced ${astrologer.specialty} consultant with ${astrologer.experience} years of practice. They offer thoughtful, personal guidance for life's important questions, drawing on traditional astrology and a careful understanding of each seeker's birth chart.`}
            </p>
            <p className="mt-[17px] text-[#504534] text-base leading-[1.75]">
              {details?.approach ||
                `Consultations are available in ${astrologer.languages}. ${displayName} takes time to understand your concerns, explain the chart in clear language, and suggest practical next steps suited to your situation.`}
            </p>
            <div className="profile-credentials grid grid-cols-2 gap-[18px] mt-[23px] pt-5 border-t border-[#e9e2d8]">
              {(
                details?.credentials || [
                  "Verified astrology practitioner",
                  `Specialist in ${astrologer.specialty}`,
                ]
              ).map((credential, index) => (
                <div
                  key={credential}
                  className="flex items-center gap-[11px] min-w-0"
                >
                  <span className="grid flex-[0_0_42px] w-[42px] h-[42px] place-items-center rounded-full bg-[#fef9ee] text-[#c98308]">
                    {index === 0 ? (
                      <GraduationCap size={19} />
                    ) : (
                      <ShieldCheck size={19} />
                    )}
                  </span>
                  <p className="m-0">
                    <strong className="block text-sm font-normal">
                      {index === 0 ? "Parampara Lineage" : "Certified Scholar"}
                    </strong>
                    <small className="block mt-[3px] text-[#827561] text-xs leading-[1.4]">
                      {credential}
                    </small>
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section
            className="profile-panel profile-expertise border border-[#f3f0ed] rounded-3xl bg-white shadow-[0_2px_7px_#211e2308] px-[34px] py-[30px]"
            id="expertise"
          >
            <h2 className="m-0 text-xl leading-[1.3] font-normal tracking-[-0.3px]">
              Core Specialisations &amp; Disciplines
            </h2>
            <div className="profile-topic-grid grid grid-cols-2 gap-4 mt-6">
              {topics.map((topic, index) => (
                <article
                  key={topic.title}
                  className="min-h-[150px] p-5 border border-[#eae6df] rounded-[22px] bg-[#f7f3f7]"
                >
                  <span className="grid w-[42px] h-[42px] place-items-center rounded-full bg-[#ffefd1] text-[#906500]">
                    {index === 0 ? (
                      <Heart size={21} color="#7D5800" />
                    ) : index === 1 ? (
                      <BriefcaseBusiness size={20} color="#7D5800" />
                    ) : index === 2 ? (
                      <Banknote size={20} color="#7D5800" />
                    ) : (
                      <Sparkles size={20} color="#7D5800" />
                    )}
                  </span>
                  <h3 className="mt-3 mb-[5px] text-base font-normal">
                    {topic.title}
                  </h3>
                  <p className="m-0 text-[#504534] text-[13px] leading-[1.5]">
                    {topic.description}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section
            className="profile-panel profile-plans border border-[#f3f0ed] rounded-3xl bg-white shadow-[0_2px_7px_#211e2308] px-[34px] py-[30px]"
            id="plans"
          >
            <h2 className="m-0 text-xl leading-[1.3] font-normal tracking-[-0.3px]">
              Consultation Modes &amp; Packages
            </h2>
            <div className="profile-plan-grid grid grid-cols-2 gap-[17px] mt-[23px]">
              <article className="profile-plan is-popular relative flex flex-col min-w-0 p-[23px] border-2 border-[#efae24] rounded-[22px] bg-[#fffdfa]">
                <span className="plan-popular-label absolute top-[13px] right-[13px] rounded-full bg-[#efae24] px-[10px] py-[5px] text-[10px] font-normal uppercase">
                  Most Popular
                </span>
                <h3 className="m-0 pr-[45px] text-lg font-normal">
                  Live Text Consultation
                </h3>
                <p className="mt-[5px] mb-[17px] text-[#827561] text-xs">
                  Real-time interactive chat with chart analysis
                </p>
                <strong className="flex items-baseline text-[#906500] text-[23px] font-semibold whitespace-nowrap">
                  <IndianRupee size={19} className="font-bold" />
                  {astrologer.rate}{" "}
                  <small className="text-[#827561] text-[11px] font-normal">
                    / minute
                  </small>
                </strong>
                <ul className="grid gap-[10px] my-[17px] mb-5 p-0 list-none text-[#504534] text-[13px]">
                  <li className="flex items-center gap-[7px]">
                    <Check size={15} className="text-[#c98d12]" /> Instant
                    connection when online
                  </li>
                  <li className="flex items-center gap-[7px]">
                    <Check size={15} className="text-[#c98d12]" /> Detailed
                    planetary chart breakdown
                  </li>
                  <li className="flex items-center gap-[7px]">
                    <Check size={15} className="text-[#c98d12]" /> Written
                    remedy notes provided
                  </li>
                </ul>
                <button
                  onClick={() => beginConsultation("chat")}
                  className="w-full mt-auto border border-[#f2ae1e] rounded-full bg-[#f2ae1e] px-3 py-3 text-sm font-[550] cursor-pointer"
                >
                  Start Chat Session
                </button>
              </article>
              <article className="profile-plan relative flex flex-col min-w-0 p-[23px] border border-[#d5c4ad] rounded-[22px]">
                <h3 className="m-0 pr-[45px] text-lg font-normal">
                  Priority Audio Call
                </h3>
                <p className="mt-[5px] mb-[17px] text-[#827561] text-xs">
                  In-depth voice consultation for complex queries
                </p>
                <strong className="flex items-baseline text-[#906500] text-[23px] font-semibold whitespace-nowrap">
                  <IndianRupee size={14} className="plan-currency" />
                  {astrologer.rate}{" "}
                  <small className="text-[#827561] text-[11px] font-normal">
                    / minute
                  </small>
                </strong>
                <ul className="grid gap-[10px] my-[17px] mb-5 p-0 list-none text-[#504534] text-[13px]">
                  <li className="flex items-center gap-[7px]">
                    <Check size={15} className="text-[#c98d12]" /> Crystal clear
                    direct audio call
                  </li>
                  <li className="flex items-center gap-[7px]">
                    <Check size={15} className="text-[#c98d12]" /> Ask your
                    specific life questions
                  </li>
                  <li className="flex items-center gap-[7px]">
                    <Check size={15} className="text-[#c98d12]" /> Post-call
                    summary included
                  </li>
                </ul>
                <button
                  onClick={() => beginConsultation("call")}
                  className="w-full mt-auto border border-[#e1d2bd] rounded-full bg-white px-3 py-3 text-sm font-[550] cursor-pointer"
                >
                  Start Audio Call
                </button>
              </article>
            </div>
          </section>

          <section
            className="profile-panel profile-reviews border border-[#f3f0ed] rounded-3xl bg-white shadow-[0_2px_7px_#211e2308] px-[34px] py-[30px]"
            id="reviews"
          >
            <div className="profile-reviews-heading flex items-center justify-between gap-4">
              <div>
                <h2 className="m-0 text-xl leading-[1.3] font-normal tracking-[-0.3px]">
                  Client Reviews &amp; Testimonials
                </h2>
                <p className="mt-[3px] text-[#827561] text-[13px]">
                  Verified ratings from real seekers across India
                </p>
              </div>
              <div className="profile-review-score flex items-center gap-[10px] rounded-full bg-[#f7f3f7] px-[15px] py-2.5">
                <strong className="text-[#906500] text-[27px]">
                  {astrologer.rating.toFixed(1)}
                </strong>
                <span className="grid">
                  <span
                    className="review-score-stars flex items-center gap-px text-[#d28b00] leading-none"
                    role="img"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} size={12} aria-hidden="true" />
                    ))}
                  </span>
                  <small className="text-[#8b7b67] text-[10px]">
                    Based on {astrologer.reviews} reviews
                  </small>
                </span>
              </div>
            </div>
            <div className="profile-review-list grid gap-[13px] mt-[22px]">
              {reviews.map((review) => (
                <article
                  key={review.name}
                  className="p-[18px] rounded-[20px] bg-[#f7f3f7]"
                >
                  <div className="review-author flex items-center gap-[10px]">
                    <span
                      style={{ backgroundColor: review.avatarColor }}
                      className="grid w-[38px] h-[38px] flex-[0_0_auto] place-items-center rounded-full bg-[#211e23] text-white text-xs"
                    >
                      {review.name
                        .split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)}
                    </span>
                    <div className="grid">
                      <strong className="text-sm font-normal">
                        {review.name}
                      </strong>
                      <small className="text-[#827561] text-xs">
                        {review.place} · {review.age}
                      </small>
                    </div>
                    <span
                      className="review-stars inline-flex items-center gap-px ml-auto text-[#ce8700]"
                      role="img"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }, (_, index) => (
                        <Star key={index} size={13} aria-hidden="true" />
                      ))}
                    </span>
                  </div>
                  <p className="my-[14px] text-[#645846] text-sm leading-[1.65]">
                    “{review.quote}”
                  </p>
                  <div className="review-tags flex gap-[7px]">
                    {(review.tags || ["Chat Consultation", "Guidance"]).map(
                      (tag) => (
                        <span
                          key={tag}
                          className="border border-[#d5c4ad] bg-white px-[11px] py-[6px] rounded-[16px] text-[11px] text-[#7d5800]"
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

        <aside className="profile-sidebar sticky top-[88px] grid gap-4">
          <section className="profile-panel consultation-desk border border-[#f3f0ed] rounded-3xl bg-white shadow-[0_2px_7px_#211e2308] p-6">
            <div className="desk-heading flex items-center justify-between gap-[10px] pb-4 border-b border-[#e9e2d8]">
              <h2 className="text-lg">Consultation Desk</h2>
              <span
                className={`desk-status inline-flex items-center gap-[6px] rounded-full px-[11px] py-[7px] text-[11px] font-[650] whitespace-nowrap ${astrologer.online ? "bg-[#eafaf3] text-[#047857]" : "is-offline bg-[#f0ecef] text-[#706450]"}`}
              >
                <i
                  className={`w-2 h-2 rounded-full ${astrologer.online ? "bg-[#10b981]" : "bg-[#9b9182]"}`}
                />
                {astrologer.online ? "Online Now" : "Offline"}
              </span>
            </div>
            <dl className="grid gap-3 my-[17px]">
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <dt className="text-[#504534]">Response Time</dt>
                <dd className="m-0 font-semibold text-right">
                  {astrologer.online
                    ? "Instant (< 30s)"
                    : "Usually within 1 hour"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <dt className="text-[#504534]">Total Consultations</dt>
                <dd className="m-0 font-semibold text-right">
                  {details?.consultations || `${astrologer.reviews}+ completed`}{" "}
                  completed
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 text-[13px]">
                <dt className="text-[#504534]">Wallet Balance</dt>
                <dd className="wallet-balance m-0 font-semibold text-right inline-flex items-center gap-1 text-[#bd8000]">
                  ₹250.00 (+ Add)
                </dd>
              </div>
            </dl>
            <ConsultationButtons
              astrologer={astrologer}
              onAction={beginConsultation}
              compact
            />
            <div className="profile-privacy mt-[18px] rounded-[22px] bg-[#f7f3f7] p-[17px]">
              <strong className="flex items-center gap-[6px] text-[13px] font-semibold">
                <ShieldCheck size={16} className="text-[#b77a00]" />
                Privacy Guarantee
              </strong>
              <p className="mt-[10px] text-[#827561] text-[13px] leading-[1.65]">
                Your birth details and consultation chats are strictly
                confidential and encrypted end-to-end.
              </p>
            </div>
          </section>
          <section className="profile-panel profile-schedule border border-[#f3f0ed] rounded-3xl bg-white shadow-[0_2px_7px_#211e2308] p-[23px]">
            <h2 className="mb-[13px] text-[17px]">
              Weekly Availability Schedule
            </h2>
            <div className="flex justify-between gap-[10px] py-[11px] border-b border-[#eee8df] text-[#504534] text-xs">
              <span>Monday – Friday</span>
              <strong className="text-[#047857] font-medium text-right">
                09:00 AM – 09:00 PM
              </strong>
            </div>
            <div className="flex justify-between gap-[10px] py-[11px] border-b border-[#eee8df] text-[#504534] text-xs">
              <span>Saturday</span>
              <strong className="text-[#047857] font-medium text-right">
                10:00 AM – 08:00 PM
              </strong>
            </div>
            <div className="flex justify-between gap-[10px] py-[11px] border-b-0 pb-0 text-[#504534] text-xs">
              <span>Sunday</span>
              <strong className="schedule-off text-[#c98308] font-medium text-right">
                Special Puja &amp; Fasting (Off)
              </strong>
            </div>
          </section>
        </aside>
      </div>

      <section className="similar-astrologers mt-[34px]" id="similar">
        <div className="similar-heading flex items-center justify-between gap-4 mb-4">
          <div>
            <h2 className="m-0 text-xl leading-[1.3] font-normal tracking-[-0.3px]">
              Similar Verified Astrologers
            </h2>
            <p className="mt-[3px] text-[#827561] text-[13px]">
              Explore top-rated specialists available right now
            </p>
          </div>
          <Link
            href="/astrologers"
            className="inline-flex flex-none items-center gap-[5px] text-[#7d5800] text-sm font-normal whitespace-nowrap"
          >
            View All Astrologers{" "}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="flex-[0_0_auto]"
            />
          </Link>
        </div>
        <div className="similar-grid grid grid-cols-4 gap-[14px]">
          {similarAstrologers.map((person, index) => (
            <article
              className="similar-card grid grid-cols-[48px_minmax(0,1fr)] items-center gap-x-[10px] gap-y-2 min-w-0 p-[15px] border border-[#eee8df] rounded-[18px] bg-white shadow-[0_2px_7px_#211e2308]"
              key={person.slug}
            >
              <Link
                className="similar-card-profile contents text-inherit"
                href={`/astrologers/${person.slug}`}
              >
                <Image
                  src={`/images/verified-astro-${index + 1}.svg`}
                  width={48}
                  height={48}
                  alt={`Portrait of ${person.name}`}
                  className="border-2 border-[#f4dfb0] rounded-full object-cover"
                />
                <div className="similar-card-info grid min-w-0 gap-[3px]">
                  <strong className="flex items-center gap-[3px] overflow-hidden text-[13px] text-ellipsis whitespace-nowrap font-normal">
                    {person.name}{" "}
                    <BadgeCheck size={15} className="text-[#ce8700]" />
                  </strong>
                  <span className="overflow-hidden text-[#827561] text-[11px] text-ellipsis whitespace-nowrap">
                    {person.similarSpecialty || person.specialty} ·{" "}
                    {person.similarExperience || person.experience}+ Yrs
                  </span>
                  <small className="flex items-center gap-[3px] text-[#504534] text-[11px]">
                    <Star size={13} className="text-[#ce8700]" />
                    <p className="text-[#1B1B1E] font-semibold">
                      <span>
                        {(person.similarRating || person.rating)
                          .toFixed(2)
                          .replace(/0+$/, "")
                          .replace(/\.$/, "")}{" "}
                      </span>
                      <span className="text-[#827561] font-normal">
                        {" "}
                        ({person.similarReviews || person.reviews})
                      </span>
                    </p>
                  </small>
                </div>
              </Link>
              <div className="similar-card-bottom col-span-full flex items-center justify-between gap-2 mt-[2px] pt-2 border-t border-[#eee8df]">
                <strong className="inline-flex items-center text-[#906500] text-xs font-medium">
                  <IndianRupee
                    size={13}
                    aria-hidden="true"
                    className="flex-[0_0_auto]"
                  />
                  {person.similarRate || person.rate}/min
                </strong>
                <button
                  onClick={() => beginConsultation("chat", person)}
                  className="border-0 rounded-full bg-[#f2ae1e] px-[10px] py-2 text-[10px] font-normal cursor-pointer"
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
          className="profile-action-message fixed right-6 bottom-6 z-[110] flex items-center gap-[10px] max-w-[min(500px,calc(100vw-32px))] border border-[#ccebdd] rounded-[15px] bg-white px-[15px] py-[13px] shadow-[0_8px_30px_#211e2320] text-[#315c49] text-[13px]"
          role="status"
        >
          <span className="grid flex-[0_0_28px] w-7 h-7 place-items-center rounded-full bg-[#eafaf3] text-[#00845d]">
            <Check size={17} />
          </span>
          {actionMessage}
          <button
            onClick={() => setActionMessage("")}
            aria-label="Dismiss"
            className="ml-auto border-0 bg-transparent text-[#71685c] text-xl cursor-pointer"
          >
            ×
          </button>
        </div>
      )}
    </main>
  );
}
