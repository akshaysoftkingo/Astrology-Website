import {
  Heart,
  HeartPulse,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { horoscopeLuckyDetails } from "@/data/horoscope";
import { formatDate } from "@/utils/date";

export function buildForecast(sign, index, period, date) {
  const timeframe = period.toLowerCase();
  const elementCopy = {
    Fire: "Your natural initiative is strong, and a measured first step can turn today's momentum into lasting progress.",
    Earth:
      "Practical planning brings the clearest results. Focus on steady progress and give important decisions room to settle.",
    Air: "Fresh conversations and flexible thinking open useful doors. Listen closely before committing to a new direction.",
    Water:
      "Trust your intuition while keeping your plans grounded. A little quiet reflection helps you find the right balance.",
  };

  return {
    dateLabel: formatDate(date, {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    overview:
      sign.name === "Aries"
        ? "Today brings an intense wave of transformative energy for Aries natives. As Mars forms a powerful trine with Jupiter, your natural leadership and dynamic drive are amplified. You may encounter crucial decision points in professional spheres that require bold yet calculated moves. Trust your intuitive impulses, but remain grounded against impulsive overreactions in personal conversations. Evening hours favor peaceful retrospection and meditative alignment."
        : `${timeframe === "daily" ? "Today" : `This ${timeframe}`} brings ${elementCopy[sign.element].toLowerCase()} ${sign.name} natives. ${sign.message} Keep your priorities clear and make space for thoughtful conversations, small, consistent choices can shape a more satisfying outcome.`,
    categories: [
      {
        title: "Love & Relationships",
        status: index % 3 === 0 ? "Favourable" : "Warm connections",
        rating: index % 4 === 2 ? "4.0/5" : "4.5/5",
        icon: Heart,
        color: "rose",
        text: "Romance takes an uplifting turn today. If committed, shared ambitions bring you closer to your partner. Single Aries could experience an unexpected spark through professional networking or spiritual circles.",
      },
      {
        title: "Career & Business",
        status: index % 3 === 1 ? "High momentum" : "Steady progress",
        rating: index % 5 === 0 ? "4.5/5" : "4.0/5",
        icon: TrendingUp,
        color: "blue",
        text: "Your workplace performance captures senior attention. High momentum allows you to clear pending projects smoothly. Entrepreneurs will find favorable terrain in closing partnership deals during afternoon hours.",
      },
      {
        title: "Money & Finance",
        status: index % 2 === 0 ? "Moderate" : "Promising",
        rating: index % 3 === 0 ? "3.5/5" : "4.0/5",
        icon: Wallet,
        color: "green",
        text: "Financial streams remain steady, but avoid speculative ventures or sudden high-ticket acquisitions today. Focus on long-term portfolio balancing and clearing outstanding utility liabilities.",
      },
      {
        title: "Health & Wellness",
        status: index % 2 === 0 ? "Balanced" : "Restore your energy",
        rating: index % 4 === 0 ? "4.0/5" : "4.5/5",
        icon: HeartPulse,
        color: "purple",
        text: "Vitality is strong, though minor muscular tension in the upper neck may occur due to hectic pacing. Incorporate light stretching and hydration to maintain equilibrium throughout the day.",
      },
    ],
    lucky: horoscopeLuckyDetails[sign.name],
  };
}
