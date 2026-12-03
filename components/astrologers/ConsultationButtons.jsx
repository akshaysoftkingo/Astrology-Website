import { MessageSquareText, Phone } from "lucide-react";

export default function ConsultationButtons({
  astrologer,
  onAction,
  compact = false,
}) {
  const btnHeight = compact ? "min-h-[47px]" : "min-h-[49px]";
  const btnClasses = `inline-flex items-center justify-center gap-[9px] ${btnHeight} rounded-full px-[14px] py-2.5 text-sm text-[#1b1b1e] font-normal cursor-pointer transition-[transform,box-shadow] duration-[160ms] hover:shadow-md`;

  return (
    <div
      className={`profile-consult-buttons grid gap-[10px] ${compact ? "is-compact mt-3" : "mt-[14px]"}`}
    >
      <button
        className={`profile-chat-button profile-consult-buttons-btn ${btnClasses} border border-[#f2ae1e] bg-[#efae24]`}
        onClick={() => onAction("chat")}
      >
        <MessageSquareText size={17} />
        Start Text Chat — ₹{astrologer.rate}/min
      </button>
      <button
        className={`profile-call-button profile-consult-buttons-btn ${btnClasses} border border-[#d5c4ad] bg-white`}
        onClick={() => onAction("call")}
      >
        <Phone size={17} />
        Start Audio Call — ₹{astrologer.rate}/min
      </button>
    </div>
  );
}
