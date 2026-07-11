"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck } from "lucide-react";

import { useBooking } from "@/context/BookingContext";

export function FloatingReserveButton() {
  const [visible, setVisible] = useState(false);
  const { requestBooking } = useBooking();

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 700);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => requestBooking("")}
          className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-secondary px-5 py-3.5 text-sm font-semibold text-white shadow-lg neon-glow-purple sm:bottom-8 sm:left-8"
        >
          <CalendarCheck className="h-4 w-4" />
          Reserve Now
        </motion.button>
      )}
    </AnimatePresence>
  );
}
