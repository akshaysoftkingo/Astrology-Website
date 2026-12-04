import { Heart, Scale, Sparkles } from "lucide-react";

export const kootaRows = [
  { name: "Varna", max: 1, score: 1, area: "Spiritual & Ego Development", result: "Uttam" },
  { name: "Vashya", max: 2, score: 2, area: "Mutual Attraction & Control", result: "Good" },
  { name: "Tara", max: 3, score: 3, area: "Health & Well-being", result: "Favorable" },
  { name: "Yoni", max: 4, score: 3, area: "Physical Compatibility", result: "Average" },
  { name: "Graha Maitri", max: 5, score: 5, area: "Mental Compatibility & Friendship", result: "Excellent" },
  { name: "Gana", max: 6, score: 6, area: "Temperament & Behavior", result: "Harmonious" },
  { name: "Bhakoot", max: 7, score: 7, area: "Love, Family & Prosperity", result: "Strong" },
  { name: "Nadi", max: 8, score: 1, area: "Health & Genetic Continuity", result: "Dosha Present" },
];

export const dimensions = [
  {
    icon: Heart,
    title: "Emotional Compatibility",
    description:
      "Strong Graha Maitri score indicates deep psychological alignment and mutual empathy during challenging times.",
    score: "Score: 5/5",
  },
  {
    icon: Scale,
    title: "Relationship Harmony",
    description:
      "Gana and Bhakoot points reflect balanced temperaments that naturally mitigate conflicts before escalation.",
    score: "Score: 13/13",
  },
  {
    icon: Sparkles,
    title: "Overall Marriage Compatibility",
    description:
      "Exceptional cumulative score of 28/36 guarantees enduring companionship, prosperity, and family well-being.",
    score: "Index: High Positive",
  },
];
