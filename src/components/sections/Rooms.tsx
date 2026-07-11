"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Users, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { ROOMS } from "@/lib/data/rooms";
import { formatCurrency } from "@/lib/utils";
import { useBooking } from "@/context/BookingContext";

export function Rooms() {
  const { requestBooking } = useBooking();

  return (
    <section id="rooms" className="section-padding relative bg-[#080808]">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Our Rooms"
          title="Choose Your Perfect Space"
          description="From intimate hideaways to our flagship penthouse suite, every room is built for unforgettable nights."
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 xl:grid-cols-4">
          {ROOMS.map((room, i) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-card"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                {room.popular && (
                  <Badge variant="secondary" className="absolute right-4 top-4">
                    Most Popular
                  </Badge>
                )}
              </div>

              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-heading text-xl font-bold text-white">{room.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{room.description}</p>

                <div className="mt-4 flex items-center gap-2 text-sm text-white/70">
                  <Users className="h-4 w-4 text-accent" />
                  {room.capacity}
                </div>

                <ul className="mt-4 space-y-2">
                  {room.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-xs text-muted">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-1 items-end justify-between gap-4">
                  <div>
                    <span className="font-heading text-2xl font-bold text-white">
                      {formatCurrency(room.pricePerHour)}
                    </span>
                    <span className="text-xs text-muted">/hour</span>
                  </div>
                </div>

                <Button className="mt-5 w-full" onClick={() => requestBooking(room.name)}>
                  Reserve
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
