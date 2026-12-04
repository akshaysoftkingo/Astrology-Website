import { LockKeyhole } from "lucide-react";

export function money(value) {
  return `₹${Number(String(value).replace(/[^\d.]/g, "") || 0).toLocaleString("en-IN")}`;
}

export function Trust({ icon: Icon, title, text }) {
  return (
    <div className="flex items-start gap-3 text-sm">
      <Icon size={20} className="mt-0.5 shrink-0 text-[#896100]" />
      <span>
        <strong>{title}</strong>
        {text && <span className="mt-0.5 block text-[#5d5244]">{text}</span>}
      </span>
    </div>
  );
}

export function Summary({ icon: Icon, label, value }) {
  return (
    <div className="mb-2 flex items-start gap-2 text-sm">
      <Icon size={17} className="mt-0.5 shrink-0 text-[#a04d20]" />
      <span className="text-[#5d5244]">{label}:</span>
      <strong className="min-w-0 text-[#1b1b1e]">{value}</strong>
    </div>
  );
}

export function Line({ label, value, gold }) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-[#5d5244]">{label}</span>
      <strong className={gold ? "text-right text-[#896100]" : "text-right"}>
        {value}
      </strong>
    </div>
  );
}

export function VideoIcon(props) {
  return <LockKeyhole {...props} />;
}
