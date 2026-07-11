"use client";

import { motion } from "framer-motion";

const BAR_COUNT = 40;

export function MusicVisualizer() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#080808] py-16">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="font-heading text-sm uppercase tracking-[0.4em] text-accent">
          Feel the Beat
        </p>
        <h3 className="mt-3 font-heading text-2xl font-bold text-white sm:text-3xl">
          Studio-Grade Sound in Every Room
        </h3>
      </div>

      <div className="mx-auto mt-10 flex h-24 max-w-4xl items-end justify-center gap-1 px-6 sm:h-32 sm:gap-1.5">
        {Array.from({ length: BAR_COUNT }).map((_, i) => (
          <motion.span
            key={i}
            className="w-1.5 flex-1 rounded-full bg-gradient-to-t from-primary via-secondary to-accent sm:w-2"
            animate={{ height: ["20%", `${30 + ((i * 37) % 70)}%`, "20%"] }}
            transition={{
              duration: 1 + ((i % 5) * 0.15),
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 8) * 0.08,
            }}
          />
        ))}
      </div>
    </section>
  );
}
