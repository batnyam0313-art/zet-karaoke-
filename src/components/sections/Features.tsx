"use client";

import { motion } from "framer-motion";
import {
  DoorOpen,
  Speaker,
  Tv,
  Mic,
  Crown,
  UtensilsCrossed,
  Cake,
  Briefcase,
  type LucideIcon,
} from "lucide-react";

const FEATURES: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: DoorOpen,
    title: "Luxury Private Rooms",
    description: "Soundproof suites designed with premium finishes and neon ambience.",
  },
  {
    icon: Speaker,
    title: "Premium Sound System",
    description: "Studio-grade acoustics tuned for crystal-clear vocals every time.",
  },
  {
    icon: Tv,
    title: "4K Displays",
    description: "Massive ultra-HD screens with synced lyrics and visualizer effects.",
  },
  {
    icon: Mic,
    title: "Wireless Microphones",
    description: "Professional wireless mics with echo and reverb control.",
  },
  {
    icon: Crown,
    title: "VIP Service",
    description: "Dedicated hosts, priority booking, and personalized experiences.",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Drinks",
    description: "Chef-curated menu and signature neon cocktails delivered to your room.",
  },
  {
    icon: Cake,
    title: "Birthday Packages",
    description: "Decorations, cakes, and champagne to make celebrations unforgettable.",
  },
  {
    icon: Briefcase,
    title: "Corporate Events",
    description: "Full-venue buyouts and team packages for company celebrations.",
  },
];

export function Features() {
  return (
    <section id="features" className="section-padding relative bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 flex flex-col items-center gap-4 text-center">
          <span className="rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-accent">
            Why ZET
          </span>
          <h2 className="max-w-2xl font-heading text-3xl font-bold text-white sm:text-4xl md:text-5xl">
            Everything You Need for a{" "}
            <span className="text-gradient">Perfect Night</span>
          </h2>
          <p className="max-w-xl text-lg text-muted">
            Every detail is engineered for an unforgettable, high-end karaoke experience.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition-colors hover:border-primary/40"
            >
              <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br from-primary/30 to-secondary/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 text-accent transition-transform duration-500 group-hover:scale-110 group-hover:text-white">
                <feature.icon className="h-7 w-7" />
              </div>
              <h3 className="relative mt-5 font-heading text-lg font-semibold text-white">
                {feature.title}
              </h3>
              <p className="relative mt-2 text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
