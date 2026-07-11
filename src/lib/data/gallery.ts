import type { GalleryImage } from "@/types";

export const GALLERY_IMAGES: GalleryImage[] = [
  { id: "g1", src: "https://picsum.photos/seed/zet-room-small/700/900", alt: "Small karaoke room with neon lighting", category: "Rooms", width: 700, height: 900 },
  { id: "g2", src: "https://picsum.photos/seed/zet-room-medium/900/700", alt: "Medium karaoke room", category: "Rooms", width: 900, height: 700 },
  { id: "g3", src: "https://picsum.photos/seed/zet-room-vip/900/900", alt: "VIP karaoke room", category: "Rooms", width: 900, height: 900 },
  { id: "g4", src: "https://picsum.photos/seed/zet-room-suite/700/1000", alt: "Luxury karaoke suite", category: "Rooms", width: 700, height: 1000 },
  { id: "g5", src: "https://picsum.photos/seed/zet-food-1/800/600", alt: "Signature dish plating", category: "Food", width: 800, height: 600 },
  { id: "g6", src: "https://picsum.photos/seed/zet-cocktail-1/700/900", alt: "Neon glow cocktail", category: "Food", width: 700, height: 900 },
  { id: "g7", src: "https://picsum.photos/seed/zet-food-3/900/700", alt: "Shared snack platter", category: "Food", width: 900, height: 700 },
  { id: "g8", src: "https://picsum.photos/seed/zet-event-dj/900/700", alt: "DJ performing at ZET", category: "Events", width: 900, height: 700 },
  { id: "g9", src: "https://picsum.photos/seed/zet-event-band/700/900", alt: "Live band performance", category: "Events", width: 700, height: 900 },
  { id: "g10", src: "https://picsum.photos/seed/zet-event-bday/800/800", alt: "Birthday celebration", category: "Events", width: 800, height: 800 },
  { id: "g11", src: "https://picsum.photos/seed/zet-vip-1/900/700", alt: "VIP guests celebrating", category: "VIP", width: 900, height: 700 },
  { id: "g12", src: "https://picsum.photos/seed/zet-vip-2/700/1000", alt: "Champagne service in VIP room", category: "VIP", width: 700, height: 1000 },
];

export const GALLERY_CATEGORIES = ["All", "Rooms", "Food", "Events", "VIP"] as const;
