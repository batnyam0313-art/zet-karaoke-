# ZET Karaoke Lounge

Mongolia's premium karaoke lounge — a dark, neon, glassmorphic marketing and
booking site built with Next.js.

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript**
- **Tailwind CSS v4** for styling and design tokens
- **Framer Motion** for animation
- **React Hook Form** + **Zod** for the booking and newsletter forms
- **Radix UI primitives** (dialog, select, accordion, tabs, label) for accessible components
- **Embla Carousel** for the reviews carousel
- **Lucide** for iconography

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

- `npm run dev` – start the local dev server
- `npm run build` – production build
- `npm run start` – serve the production build
- `npm run lint` – run ESLint

## Project Structure

```
src/
  app/                 Routes: home, privacy-policy, terms, sitemap, robots, manifest, API routes
  components/
    sections/          Page sections (Hero, Rooms, Menu, Booking, Gallery, ...)
    layout/            Header, Footer
    shared/            Cross-cutting UI (floating buttons, cookie consent, countdown, ...)
    ui/                Reusable primitives (button, card, dialog, select, ...)
    icons/             Custom social icons
    legal/             Shared layout for legal pages
  context/             BookingContext, ToastContext
  hooks/                useCountdown, useLocalStorage
  lib/
    data/              Static content (rooms, menu, gallery, events, reviews, FAQ)
    validations/        Zod schemas
    constants.ts        Site-wide config (contact info, nav, socials)
  types/                Shared TypeScript types
```

## Notes

- Images are served from `picsum.photos` (deterministic seeded placeholders) and
  `i.pravatar.cc` (review avatars) — swap the URLs in `src/lib/data/*.ts` for
  real photography without touching component code.
- The booking and newsletter forms post to mock API routes
  (`/api/booking`, `/api/newsletter`) that validate with the same Zod schemas
  used on the client and return a generated confirmation code.
