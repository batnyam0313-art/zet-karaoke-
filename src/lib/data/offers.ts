import type { Offer } from "@/types";

export const OFFERS: Offer[] = [
  {
    id: "offer-birthday",
    title: "Birthday Package",
    description:
      "Free room upgrade, custom decoration, a cake, and a bottle of house champagne.",
    discount: "Up to 25% off",
    validUntil: "2026-12-31",
    icon: "PartyPopper",
    gradient: "from-primary to-secondary",
  },
  {
    id: "offer-student",
    title: "Student Discount",
    description:
      "Show your student ID and enjoy discounted hourly rates, Sunday to Thursday.",
    discount: "20% off",
    validUntil: "2026-12-31",
    icon: "GraduationCap",
    gradient: "from-accent to-primary",
  },
  {
    id: "offer-ladies",
    title: "Ladies Night",
    description:
      "Complimentary welcome cocktail and 30% off cocktails every Wednesday.",
    discount: "30% off cocktails",
    validUntil: "2026-12-31",
    icon: "Sparkles",
    gradient: "from-secondary to-accent",
  },
  {
    id: "offer-weekend",
    title: "Weekend Promotion",
    description:
      "Book any VIP room or Luxury Suite on weekends and get an extra hour free.",
    discount: "+1 hour free",
    validUntil: "2026-12-31",
    icon: "CalendarHeart",
    gradient: "from-primary via-secondary to-accent",
  },
];
