import { ShieldCheck, Truck, UserRound, Wallet } from "lucide-react";
import { benefits } from "@/data/store/benefits";

const benefitIcons = { ShieldCheck, Truck, UserRound, Wallet };

export default function StoreBenefits({ className = "" }) {
  return (
    <section
      className={`grid gap-4 rounded-2xl bg-[#f5f1f4] p-5 sm:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      {benefits.map(([iconName, title, description]) => {
        const Icon = benefitIcons[iconName];
        return (
          <div key={title} className="flex gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#f3e5c9] text-[#987522]">
              <Icon size={16} />
            </span>
            <div>
              <b className="text-sm">{title}</b>
              <p className="mb-0 mt-1 text-xs leading-4 text-[#71685c]">
                {description}
              </p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
