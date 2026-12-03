export default function SummaryRow({ label, value, gold = false }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <span className="text-[#504534]">{label}</span>
      <span
        className={`text-right ${gold ? "font-medium text-[#90650a]" : "text-[var(--ink)]"}`}
      >
        {value}
      </span>
    </div>
  );
}
