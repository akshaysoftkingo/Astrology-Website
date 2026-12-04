import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import {
  BadgeCheck,
  CalendarDays,
  ChevronRight,
  Church,
  Clock3,
  GraduationCap,
  Info,
  Leaf,
  MapPin,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Truck,
  UserRound,
  Users,
  Video,
} from "lucide-react";

import { featuredPujas } from "@/data/puja";

const includedServices = [
  {
    icon: GraduationCap,
    title: "Experienced Vedic Pandits",
    description:
      "The puja is led by experienced priests who follow the prescribed Vedic rituals.",
  },
  {
    icon: Leaf,
    title: "Pure Puja Samagri",
    description:
      "Traditional flowers, herbs, and other offerings are arranged for the ceremony.",
  },
  {
    icon: UserRound,
    title: "Individual Sankalp",
    description:
      "Your name, Gotra, and prayer intentions are included in the Sankalp.",
  },
  {
    icon: Video,
    title: "Ritual Confirmation",
    description:
      "Receive photos and short video highlights from the completed ritual.",
  },
  {
    icon: Truck,
    title: "Sacred Prasad Delivery",
    description:
      "Blessed Prasad is carefully packed and delivered to your home.",
  },
];

const pujaProcessSteps = [
  {
    title: "Select Puja",
    description:
      "Choose your preferred ritual and share the devotee details for the booking.",
  },
  {
    title: "Share Sankalp Details",
    description:
      "Provide your name, Gotra if known, and the prayer you wish to offer.",
  },
  {
    title: "Pandits Perform Puja",
    description:
      "Vedic priests perform the complete Vidhi at the selected sacred temple.",
  },
  {
    title: "Prasad Delivery",
    description:
      "Receive the blessed offerings and ritual highlights at your address.",
  },
];

export function generateStaticParams() {
  return featuredPujas.map(({ slug }) => ({ slug }));
}

export default function PujaDetailsPage({ params }) {
  return (
    <Suspense
      fallback={
        <main
          aria-busy="true"
          className="mx-auto w-full max-w-[1640px] px-10 max-[1100px]:px-6 max-[760px]:px-[18px] pb-12 pt-12 max-[1100px]:pt-8 max-[760px]:pt-6"
        >
          <div className="h-[540px] animate-pulse rounded-[28px] bg-[#f6f2f7]" />
        </main>
      }
    >
      <PujaDetailsContent params={params} />
    </Suspense>
  );
}

async function PujaDetailsContent({ params }) {
  const { slug } = await params;
  const puja = featuredPujas.find((item) => item.slug === slug);

  if (!puja) {
    notFound();
  }

  const facts = [
    { icon: Clock3, label: "Ritual Duration", value: puja.duration },
    {
      icon: Users,
      label: "Pandits Performing",
      value: `${puja.pandits} Vedic Pandits`,
    },
    { icon: MapPin, label: "Sacred Kshetra", value: puja.temple },
    {
      icon: PackageCheck,
      label: "Prasad & Video",
      value: "Included with Puja",
    },
  ];

  const highlights = [
    {
      icon: CalendarDays,
      title: "When to Perform",
      description: puja.performWhen,
    },
    {
      icon: Sparkles,
      title: "Purpose & Divine Benefits",
      description: puja.purpose,
    },
    {
      icon: Church,
      title: "Ritual Significance & Vidhi",
      description: puja.significance,
    },
  ];

  return (
    <main className="mx-auto w-full max-w-[1640px] px-10 max-[1100px]:px-6 max-[760px]:px-[18px] pb-12 pt-12 max-[1100px]:pt-8 max-[760px]:pt-6 text-[var(--ink)]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <nav
          className="page-breadcrumb flex flex-wrap items-center gap-1.5 text-[12px] text-[#81786e]"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="text-[#504534] no-underline hover:text-[var(--gold-dark)]"
          >
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-[#a89d8f]" />
          <Link
            href="/puja"
            className="text-[#504534] no-underline hover:text-[var(--gold-dark)]"
          >
            Puja
          </Link>
          <ChevronRight size={14} aria-hidden="true" className="shrink-0 text-[#a89d8f]" />
          <span className="font-semibold text-[var(--ink)]">{puja.title}</span>
        </nav>
        <span className="inline-flex items-center gap-1 rounded-full border border-[#f1dfb8] bg-[#EFAE2433] px-3 py-1 text-[10px] font-semibold text-[#624400]">
          <BadgeCheck size={12} />
          Verified Vedic Ritual
        </span>
      </div>

      <section className="grid gap-7 lg:grid-cols-[1.18fr_0.82fr]">
        <div>
          <div className="relative aspect-[1.65] overflow-hidden rounded-[24px] bg-[#eee8df] shadow-sm lg:aspect-auto lg:h-[340px]">
            <Image
              src={puja.image}
              alt={`${puja.title} at ${puja.temple}`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-[#211e23]/80 px-3 py-1.5 text-[10px] font-semibold tracking-wide text-white">
              <span className="h-2 w-2 rounded-full bg-[#f3ae1c]" />
              TEMPLE PUJA SERVICE
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-[10px] font-semibold text-[#504534]">
              Ritual video included
            </span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              {
                icon: Church,
                label: "Sacred Shrine",
                value: puja.temple,
                detail: puja.region,
              },
              {
                icon: Users,
                label: "Ritual Experts",
                value: `${puja.pandits} Vedic Pandits`,
                detail: "Experienced priests",
              },
              {
                icon: Clock3,
                label: "Total Duration",
                value: puja.duration,
                detail: "Complete ritual",
              },
            ].map(({ icon: Icon, label, value, detail }) => (
              <div
                key={label}
                className="min-w-0 rounded-[20px] border border-[#f0ebf0] bg-[#F6F2F7] p-3.5"
              >
                <span className="mb-2 grid h-7 w-7 place-items-center rounded-full bg-[#EFAE24] text-[#90650a]">
                  <Icon size={14} />
                </span>
                <p className="mb-1 text-[9px] font-bold uppercase tracking-[0.08em] text-[#887b68]">
                  {label}
                </p>
                <p className="m-0 truncate text-[20px] font-bold text-[#1B1B1E]">
                  {value}
                </p>
                <p className="m-0 truncate text-[14px] text-[#504534]">
                  {detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap gap-2">
            <span className="rounded-full bg-[#EFAE24] px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#624400]">
              {puja.category}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EAE7EB] px-3 py-1 text-[10px] font-medium text-[#504534]">
              {puja.temple}, {puja.region}
            </span>
          </div>

          <h1 className="page-title mb-2 mt-0 text-[clamp(28px,3vw,40px)] font-bold leading-[1.08] tracking-[-1.4px] text-[#211e23]">
            {puja.title}
          </h1>
          <p className="page-description mb-5 mt-0">
            {puja.description} Performed by experienced Vedic pandits with a
            dedicated Sankalp for your prayer.
          </p>

          <div className="rounded-[22px] border border-[#f0ebf0] bg-[#F6F2F7] p-5 shadow-[0_8px_24px_rgba(47,35,18,0.04)]">
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="m-0 text-[9px] font-bold uppercase tracking-[0.1em] text-[#887b68]">
                  Starting contribution
                </p>
                <p className="mb-0 mt-1 text-[30px] font-bold leading-none tracking-[-1px] text-[#211e23]">
                  {puja.price.replace(/\s/g, "")}
                  <span className="ml-1 text-[11px] font-medium tracking-normal text-[#81786e]">
                    / individual Sankalp
                  </span>
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e6f7f0] px-2.5 py-1 text-[9px] font-semibold text-[#07835f]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0ba77a]" />
                Daily puja slots
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 border-t border-[#f0ebf0] py-4">
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex min-w-0 items-start gap-2">
                  <Icon
                    size={14}
                    className="mt-0.5 shrink-0 text-[#9a6c08]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="m-0 text-[11px] text-[#504534] font-semibold">
                      {label}
                    </p>
                    <p className="m-0 truncate text-[14px] font-semibold text-[#302b31]">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            href={`/puja/${slug}/booking`}
            className="flex w-full items-center justify-center gap-2 rounded-full border-0 bg-[var(--gold)] px-5 mt-4 py-3 text-[12px] font-bold text-[#604500]"
          >
            <Sparkles size={14} />
            Book This Puja Now
          </Link>
          <p className="mb-0 mt-2 text-center text-[11px] text-[#504534]">
            Includes Sankalp video recording, photographs & courier prasad box.
          </p>
        </div>
      </section>

      <section className="mt-7 rounded-[34px] border border-[#f0ebf0] bg-[#f6f2f7] p-6 sm:p-10">
        <div className="mb-7 max-w-[900px]">
          <p className="mb-1 mt-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9a6c08]">
            Scriptural authenticity
          </p>
          <h2 className="mb-2 mt-0 text-[clamp(28px,3vw,40px)] font-bold leading-tight tracking-[-0.8px] text-[#211e23]">
            About This Puja &amp; Sacred Vidhi
          </h2>
          <p className="m-0 text-[15px] leading-[1.65] text-[#665b49] sm:text-[17px]">
            {puja.title} is a traditional Vedic observance at {puja.temple} in{" "}
            {puja.region}. {puja.description} The ritual is performed with a
            personal Sankalp for your prayer.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="rounded-[28px] border border-white/80 bg-[#fbf8fc] p-5 sm:p-7"
            >
              <span className="mb-3 grid h-[50px] w-[50px] place-items-center rounded-full bg-[var(--gold)] text-[#604500]">
                <Icon size={22} />
              </span>
              <h3 className="mb-2 mt-0 text-[18px] font-bold text-[#302b31] sm:text-[20px]">
                {title}
              </h3>
              <p className="m-0 text-[14px] leading-[1.65] text-[#665b49] sm:text-[15px]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <div className="mb-5">
          <p className="mb-1 mt-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9a6c08]">
            Complete Seva Package
          </p>
          <h2 className="mb-0 mt-0 text-[clamp(28px,3vw,40px)] font-bold leading-tight tracking-[-0.8px] text-[#211e23]">
            What Is Included in Puja Seva
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {includedServices.map(({ icon: Icon, title, description }) => (
            <article
              key={title}
              className="min-h-[230px] rounded-[28px] border border-[#f0ebf0] bg-[#f6f2f7] p-5 sm:p-6"
            >
              <span className="mb-4 grid h-[52px] w-[52px] place-items-center rounded-full bg-[var(--gold)] text-[#604500]">
                <Icon size={24} />
              </span>
              <h3 className="mb-2 mt-0 text-[18px] font-bold leading-[1.3] text-[#211e23]">
                {title}
              </h3>
              <p className="m-0 text-[14px] leading-[1.6] text-[#665b49]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-[36px] border border-[#f0ebf0] bg-[#f6f2f7] px-5 py-9 sm:px-9 sm:py-12">
        <header className="mx-auto mb-8 max-w-[900px] text-center">
          <p className="mb-1 mt-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#9a6c08]">
            Seamless experience
          </p>
          <h2 className="mb-2 mt-0 text-[clamp(30px,3.5vw,46px)] font-bold leading-tight tracking-[-1px] text-[#211e23]">
            Puja Process &amp; How It Works
          </h2>
          <p className="m-0 text-[15px] leading-[1.6] text-[#665b49] sm:text-[18px]">
            Four simple steps from booking your puja to receiving Prasad at your
            doorstep.
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {pujaProcessSteps.map(({ title, description }, index) => (
            <article
              key={title}
              className="min-h-[250px] rounded-[28px] border border-white/80 bg-[#fbf8fc] p-5 sm:p-7"
            >
              <span className="mb-5 grid h-[58px] w-[58px] place-items-center rounded-full bg-[var(--gold)] text-[20px] font-bold text-[#604500]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2 mt-0 text-[19px] font-bold leading-[1.3] text-[#211e23]">
                {title}
              </h3>
              <p className="m-0 text-[14px] leading-[1.65] text-[#665b49]">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10 grid gap-5 lg:grid-cols-2">
        <article className="rounded-[32px] border border-[#f0ebf0] bg-[#f6f2f7] p-6 sm:p-9">
          <h2 className="mb-5 mt-0 flex items-center gap-3 text-[24px] font-bold leading-tight tracking-[-0.5px] text-[#211e23] sm:text-[30px]">
            <Info className="shrink-0 text-[#90650a]" size={28} />
            Required Devotee Details
          </h2>
          <p className="m-0 text-[15px] leading-[1.7] text-[#665b49] sm:text-[17px]">
            Please share the devotee&apos;s full name, birth star (Nakshatra) if
            known, and Gotra. Include a reachable phone or WhatsApp number so we
            can send updates about the ritual.
          </p>
        </article>

        <article className="rounded-[32px] border border-[#f0ebf0] bg-[#f6f2f7] p-6 sm:p-9">
          <h2 className="mb-5 mt-0 flex items-center gap-3 text-[24px] font-bold leading-tight tracking-[-0.5px] text-[#211e23] sm:text-[30px]">
            <ShieldCheck className="shrink-0 text-[#90650a]" size={28} />
            Booking &amp; Scheduling Guidelines
          </h2>
          <p className="m-0 text-[15px] leading-[1.7] text-[#665b49] sm:text-[17px]">
            Please book at least 12 hours before your selected ritual slot.
            Rescheduling requests are accepted up to 24 hours before the
            ceremony. Prasad is dispatched by insured courier within 3–5 working
            days after the puja.
          </p>
        </article>
      </section>

      <section className="mt-10 overflow-hidden rounded-[38px] bg-[linear-gradient(90deg,_rgba(125,88,0,0.05)_0%,_rgba(125,88,0,0)_50%,_rgba(125,88,0,0.05)_100%)] px-5 py-10 text-center sm:px-10 sm:py-14">
        <span className="mx-auto mb-4 grid h-[68px] w-[68px] place-items-center rounded-full border border-white/80 text-[#90650a] shadow-sm">
          {/* <Sparkles size={30} /> */}
          <Image
            src="/images/logo.svg"
            alt="Puja Ritual"
            width={70}
            height={70}
            className="bg-transparent object-contain"
          />
        </span>
        <p className="mb-2 mt-0 text-[11px] font-bold uppercase tracking-[0.14em] text-[#805900] sm:text-[13px]">
          Secure your divine blessings
        </p>
        <h2 className="mx-auto mb-3 mt-0 max-w-[900px] text-[clamp(32px,4.2vw,56px)] font-bold leading-[1.08] tracking-[-1.4px] text-[#211e23]">
          Begin Your {puja.title} Seva Today
        </h2>
        <p className="mx-auto mb-6 mt-0 max-w-[820px] text-[15px] leading-[1.6] text-[#665b49] sm:text-[18px]">
          Join thousands of devotees who have experienced profound mental peace
          and physical protection through authorized Vedic Rituals.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <button
            type="button"
            className="rounded-full border-0 bg-[var(--gold)] px-7 py-3.5 text-[14px] font-bold text-[#604500] "
          >
            Book Puja Now ({puja.price.replace(/\s/g, "")})
          </button>
          <Link
            href="/astrologers"
            className="rounded-full border border-[#e6d9c2] bg-white px-7 py-3.5 text-[14px] font-semibold text-[#302b31]"
          >
            Consult Astrologer First
          </Link>
        </div>
      </section>
    </main>
  );
}
