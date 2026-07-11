"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function LiveAvailability({ className }: { className?: string }) {
  const [availableRooms, setAvailableRooms] = useState(3);

  useEffect(() => {
    const interval = setInterval(() => {
      setAvailableRooms((prev) => {
        const next = prev + (Math.random() > 0.5 ? -1 : 1);
        return Math.min(4, Math.max(1, next));
      });
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-medium text-accent ${className ?? ""}`}
    >
      <span className="relative flex h-2 w-2">
        <motion.span
          animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inline-flex h-full w-full rounded-full bg-accent"
        />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
      </span>
      Live: {availableRooms} room{availableRooms !== 1 ? "s" : ""} available tonight
    </div>
  );
}
