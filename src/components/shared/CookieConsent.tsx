"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { Cookie } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";

export function CookieConsent() {
  const [consent, setConsent, isHydrated] = useLocalStorage<
    "accepted" | "declined" | null
  >("zet-cookie-consent", null);

  const showBanner = isHydrated && consent === null;

  return (
    <AnimatePresence>
      {showBanner && (
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="fixed inset-x-4 bottom-4 z-[95] mx-auto max-w-md sm:inset-x-0 sm:bottom-8 sm:left-1/2 sm:right-auto sm:-translate-x-1/2"
        >
          <div className="glass-strong flex flex-col gap-4 rounded-3xl border border-white/10 p-5 shadow-2xl">
            <div className="flex items-start gap-3">
              <Cookie className="mt-0.5 h-6 w-6 shrink-0 text-accent" />
              <p className="text-sm text-white/80">
                We use cookies to enhance your experience and remember your
                preferences. Read our{" "}
                <Link href="/privacy-policy" className="text-accent underline underline-offset-2">
                  Privacy Policy
                </Link>{" "}
                to learn more.
              </p>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" size="sm" onClick={() => setConsent("declined")}>
                Decline
              </Button>
              <Button size="sm" onClick={() => setConsent("accepted")}>
                Accept All
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
