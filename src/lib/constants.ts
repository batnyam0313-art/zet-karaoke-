export const SITE = {
  name: "ZET Karaoke Lounge",
  shortName: "ZET",
  tagline: "Mongolia's Premium Karaoke Lounge",
  description:
    "ZET Karaoke Lounge is Mongolia's most luxurious private karaoke experience — premium sound, 4K displays, VIP service, and neon-lit rooms in the heart of Ulaanbaatar.",
  url: "https://zetkaraoke.mn",
  phone: "+976 7700 1234",
  phoneHref: "tel:+97677001234",
  email: "reservations@zetkaraoke.mn",
  address: "Peace Avenue 17, Sukhbaatar District, Ulaanbaatar 14200, Mongolia",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2673.2!2d106.9057!3d47.9184!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDfCsDU1JzA2LjIiTiAxMDbCsDU0JzIwLjUiRQ!5e0!3m2!1sen!2smn!4v1700000000000",
  hours: [
    { day: "Monday – Thursday", time: "5:00 PM – 2:00 AM" },
    { day: "Friday – Saturday", time: "5:00 PM – 5:00 AM" },
    { day: "Sunday", time: "5:00 PM – 1:00 AM" },
  ],
  social: {
    facebook: "https://facebook.com/zetkaraoke",
    instagram: "https://instagram.com/zetkaraoke",
    tiktok: "https://tiktok.com/@zetkaraoke",
    whatsapp: "https://wa.me/97677001234",
    messenger: "https://m.me/zetkaraoke",
  },
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "Features", href: "/#features" },
  { label: "Rooms", href: "/#rooms" },
  { label: "Menu", href: "/#menu" },
  { label: "Offers", href: "/#offers" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Events", href: "/#events" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
] as const;

export const FOOTER_LINKS = {
  explore: [
    { label: "Rooms", href: "/#rooms" },
    { label: "Menu", href: "/#menu" },
    { label: "Special Offers", href: "/#offers" },
    { label: "Events", href: "/#events" },
    { label: "Gallery", href: "/#gallery" },
  ],
  company: [
    { label: "About Us", href: "/#features" },
    { label: "Reviews", href: "/#reviews" },
    { label: "Contact", href: "/#contact" },
    { label: "Booking", href: "/#booking" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};
