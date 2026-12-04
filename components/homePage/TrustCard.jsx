import { Clock4, ShieldCheck, ShieldKeyhole, UserRoundCog } from "lucide-react";

const trustIcons = {
  shieldCheck: ShieldCheck,
  shieldKeyhole: ShieldKeyhole,
  clock4: Clock4,
  userRoundCog: UserRoundCog,
};

const toneClasses = {
  gold: "bg-[#fff0d2] text-[#9a6c08] rounded-[14px]",
  blue: "bg-[#edf1ff] text-[#68718b] rounded-full",
  coral: "bg-[#ffe1d5] text-[#a8562f] rounded-[14px]",
};

export default function TrustCard({ item }) {
  const Icon = trustIcons[item.icon];
  const tileClass = toneClasses[item.tone || "gold"] ?? toneClasses.gold;

  return (
    <article className="flex h-full flex-col rounded-[18px] border border-[#f0ebf0] bg-white p-5 sm:p-6">
      <div
        className={`grid h-12 w-12 shrink-0 place-items-center ${tileClass}`}
      >
        <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
      </div>
      <h3 className="mt-4 mb-2 text-lg font-bold leading-snug text-[#211e23] sm:text-[20px]">
        {item.title}
      </h3>
      <p className="m-0 text-sm leading-relaxed text-[#71685c] sm:text-[15px]">
        {item.description}
      </p>
    </article>
  );
}
