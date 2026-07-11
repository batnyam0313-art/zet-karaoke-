import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LoadingScreen } from "@/components/shared/LoadingScreen";
import { ScrollProgress } from "@/components/shared/ScrollProgress";
import { CursorGlow } from "@/components/shared/CursorGlow";
import { FloatingReserveButton } from "@/components/shared/FloatingReserveButton";
import { FloatingContact } from "@/components/shared/FloatingContact";
import { CookieConsent } from "@/components/shared/CookieConsent";
import { BookingProvider } from "@/context/BookingContext";
import { ToastProvider } from "@/context/ToastContext";
import { SITE } from "@/lib/constants";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    "karaoke Mongolia",
    "karaoke Ulaanbaatar",
    "private karaoke rooms",
    "VIP karaoke lounge",
    "luxury nightclub Mongolia",
    "birthday party venue Ulaanbaatar",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: [
      {
        url: "https://picsum.photos/seed/zet-og-image/1200/630",
        width: 1200,
        height: 630,
        alt: SITE.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    images: ["https://picsum.photos/seed/zet-og-image/1200/630"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "NightClub",
  name: SITE.name,
  description: SITE.description,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Peace Avenue 17",
    addressLocality: "Ulaanbaatar",
    addressRegion: "Sukhbaatar District",
    postalCode: "14200",
    addressCountry: "MN",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "17:00",
      closes: "02:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "17:00",
      closes: "05:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "17:00",
      closes: "01:00",
    },
  ],
  sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.tiktok],
  priceRange: "$$$",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <ToastProvider>
          <BookingProvider>
            <LoadingScreen />
            <ScrollProgress />
            <CursorGlow />
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <FloatingReserveButton />
            <FloatingContact />
            <CookieConsent />
          </BookingProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
