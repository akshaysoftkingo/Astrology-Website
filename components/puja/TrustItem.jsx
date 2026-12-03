import { CircleCheck } from "lucide-react";

export default function TrustItem({ children }) {
  return (
    <li className="flex items-center gap-2">
      <CircleCheck
        size={16}
        fill="#90650a"
        color="white"
        className="shrink-0"
      />
      {children}
    </li>
  );
}
