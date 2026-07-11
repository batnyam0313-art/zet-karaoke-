"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { format, parseISO } from "date-fns";
import { Clock, Disc3, Guitar, PartyPopper, type LucideIcon } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { EVENTS } from "@/lib/data/events";
import type { EventItem } from "@/types";

const TYPE_ICONS: Record<EventItem["type"], LucideIcon> = {
  "DJ Night": Disc3,
  "Live Music": Guitar,
  "Holiday Event": PartyPopper,
};

export function Events() {
  return (
    <section id="events" className="section-padding relative bg-[#080808]">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Events"
          title="Upcoming at ZET"
          description="DJ nights, live performances, and holiday celebrations — join the lineup."
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EVENTS.map((event, i) => {
            const Icon = TYPE_ICONS[event.type];
            const date = parseISO(event.date);
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex gap-5 overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex w-20 shrink-0 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-primary/20 to-secondary/20 py-3">
                  <span className="font-heading text-3xl font-bold text-white">
                    {format(date, "d")}
                  </span>
                  <span className="text-xs uppercase tracking-wider text-white/60">
                    {format(date, "MMM")}
                  </span>
                </div>

                <div className="relative h-28 w-32 shrink-0 overflow-hidden rounded-2xl sm:h-32 sm:w-40">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="160px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-center">
                  <Badge variant="accent" className="mb-2 w-fit gap-1">
                    <Icon className="h-3 w-3" />
                    {event.type}
                  </Badge>
                  <h3 className="font-heading text-lg font-bold text-white">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {event.description}
                  </p>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-white/50">
                    <Clock className="h-3.5 w-3.5" />
                    {event.time}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
