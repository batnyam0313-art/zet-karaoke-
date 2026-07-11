import type { Room } from "@/types";

export const ROOMS: Room[] = [
  {
    id: "room-small",
    name: "Small Room",
    slug: "small-room",
    description:
      "An intimate neon-lit hideaway, perfect for duets and close friends.",
    image: "https://picsum.photos/seed/zet-room-small/900/700",
    capacity: "2 – 4 guests",
    minGuests: 2,
    maxGuests: 4,
    pricePerHour: 45000,
    features: [
      "Premium sound system",
      "55\" 4K display",
      "2 wireless microphones",
      "Ambient neon lighting",
    ],
  },
  {
    id: "room-medium",
    name: "Medium Room",
    slug: "medium-room",
    description:
      "Spacious and social, built for birthdays and after-work celebrations.",
    image: "https://picsum.photos/seed/zet-room-medium/900/700",
    capacity: "6 – 8 guests",
    minGuests: 6,
    maxGuests: 8,
    pricePerHour: 75000,
    features: [
      "Surround sound system",
      "75\" 4K display",
      "4 wireless microphones",
      "Dance floor lighting",
      "Dedicated host call button",
    ],
    popular: true,
  },
  {
    id: "room-vip",
    name: "VIP Room",
    slug: "vip-room",
    description:
      "Premium comfort with gold accents and a dedicated VIP host.",
    image: "https://picsum.photos/seed/zet-room-vip/900/700",
    capacity: "10 – 12 guests",
    minGuests: 10,
    maxGuests: 12,
    pricePerHour: 120000,
    features: [
      "Studio-grade sound system",
      "85\" 4K display + projector",
      "6 wireless microphones",
      "VIP dedicated host",
      "Complimentary welcome drinks",
      "Private restroom",
    ],
  },
  {
    id: "room-suite",
    name: "Luxury Suite",
    slug: "luxury-suite",
    description:
      "Our flagship penthouse suite — panoramic views and unmatched opulence.",
    image: "https://picsum.photos/seed/zet-room-suite/900/700",
    capacity: "14 – 20 guests",
    minGuests: 14,
    maxGuests: 20,
    pricePerHour: 220000,
    features: [
      "Dolby Atmos sound system",
      "100\" 4K display + laser projector",
      "10 wireless microphones",
      "Private bar & bartender",
      "Panoramic city view",
      "VIP dedicated host & security",
    ],
  },
];
