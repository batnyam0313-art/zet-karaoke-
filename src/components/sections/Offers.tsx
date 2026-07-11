"use client";

import { motion } from "framer-motion";
import {
  PartyPopper,
  GraduationCap,
  Sparkles,
  CalendarHeart,
  type LucideIcon,
} from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { CountdownTimer } from "@/components/shared/CountdownTimer";
import { Button } from "@/components/ui/button";
import { OFFERS } from "@/lib/data/offers";
import { useBooking } from "@/context/BookingContext";

const ICONS: Record<string, LucideIcon> = {
  PartyPopper,
  GraduationCap,
  Sparkles,
  CalendarHeart,
};

const WEEKEND_PROMO_TARGET = new Date();
WEEKEND_PROMO_TARGET.setDate(
  WEEKEND_PROMO_TARGET.getDate() + ((7 - WEEKEND_PROMO_TARGET.getDay() + 5) % 7 || 7)
);
WEEKEND_PROMO_TARGET.setHours(23, 59, 59, 0);

export function Offers() {
  const { requestBooking } = useBooking();

  return (
    <section id="offers" className="section-padding relative overflow-hidden bg-[#080808]">
      <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Special Offers"
          title="Limited-Time Promotions"
          description="Exclusive packages designed to make every celebration more rewarding."
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {OFFERS.map((offer, i) => {
            const Icon = ICONS[offer.icon] ?? Sparkles;
            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className={`relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br ${offer.gradient} p-[1px]`}
              >
                <div className="relative flex h-full flex-col justify-between gap-6 rounded-[calc(1.5rem-1px)] bg-[#0c0c0c]/95 p-8">
                  <div
                    className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${offer.gradient} opacity-20 blur-3xl animate-float`}
                  />
                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5">
                      <Icon className="h-7 w-7 text-accent" />
                    </div>
                    <span className="rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold text-white">
                      {offer.discount}
                    </span>
                  </div>

                  <div className="relative">
                    <h3 className="font-heading text-2xl font-bold text-white">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {offer.description}
                    </p>
                  </div>

                  {offer.id === "offer-weekend" && (
                    <CountdownTimer target={WEEKEND_PROMO_TARGET} className="relative" />
                  )}

                  <Button
                    variant="outline"
                    className="relative w-fit"
                    onClick={() => requestBooking("")}
                  >
                    Claim Offer
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
