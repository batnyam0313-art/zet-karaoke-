"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ChevronDown, PlayCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { MagneticButton } from "@/components/shared/MagneticButton";
import { LiveAvailability } from "@/components/shared/LiveAvailability";
import { useBooking } from "@/context/BookingContext";

const HEADLINE_WORDS = "Experience Mongolia's Premium Karaoke Lounge".split(" ");

export function Hero() {
  const { requestBooking } = useBooking();

  const scrollToRooms = () => {
    document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-background"
    >
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 20, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src="https://picsum.photos/seed/zet-hero-main/1920/1080"
            alt="Luxury karaoke lounge with neon lighting"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-50"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/40" />
      </div>

      <div className="pointer-events-none absolute -left-32 top-20 z-0 h-[28rem] w-[28rem] rounded-full bg-primary/40 blur-[100px] animate-glow-pulse" />
      <div className="pointer-events-none absolute -right-32 bottom-10 z-0 h-[28rem] w-[28rem] rounded-full bg-secondary/40 blur-[100px] animate-glow-pulse [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute left-1/2 top-1/3 z-0 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/30 blur-[100px] animate-glow-pulse [animation-delay:0.8s]" />

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <LiveAvailability />
        </motion.div>

        <h1 className="mt-8 flex flex-wrap justify-center gap-x-4 font-heading text-4xl font-bold leading-tight sm:text-6xl md:text-7xl">
          {HEADLINE_WORDS.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.4 + i * 0.1, duration: 0.7, ease: "easeOut" }}
              className={
                i === 2 || i === 3 ? "text-gradient neon-text" : "text-white"
              }
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.7 }}
          className="mt-6 max-w-xl text-balance text-lg text-white/70 sm:text-xl"
        >
          Book your private karaoke room today — premium sound, 4K screens,
          and neon-lit luxury await in the heart of Ulaanbaatar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.7 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <MagneticButton>
            <Button size="lg" onClick={() => requestBooking("")}>
              Reserve Now
            </Button>
          </MagneticButton>
          <MagneticButton>
            <Button size="lg" variant="outline" onClick={scrollToRooms}>
              <PlayCircle className="h-5 w-5" />
              View Rooms
            </Button>
          </MagneticButton>
        </motion.div>
      </div>

      <motion.button
        onClick={scrollToRooms}
        aria-label="Scroll to explore"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-white/60 transition-colors hover:text-accent"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center gap-1"
        >
          <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.button>
    </section>
  );
}
