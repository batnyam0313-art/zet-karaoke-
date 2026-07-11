export interface Room {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
  capacity: string;
  minGuests: number;
  maxGuests: number;
  pricePerHour: number;
  features: string[];
  popular?: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: MenuCategory;
  tag?: "New" | "Popular" | "Chef's Pick";
}

export type MenuCategory =
  | "Food"
  | "Snacks"
  | "Cocktails"
  | "Beer"
  | "Whiskey"
  | "Soft Drinks";

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  icon: string;
  gradient: string;
}

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: "Rooms" | "Food" | "Events" | "VIP";
  width: number;
  height: number;
}

export interface EventItem {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  type: "DJ Night" | "Live Music" | "Holiday Event";
  image: string;
}

export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  text: string;
  source: "Google" | "Facebook";
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  roomType: string;
  guests: number;
  specialRequest?: string;
}
