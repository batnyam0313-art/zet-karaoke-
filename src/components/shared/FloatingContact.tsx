"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

import { SITE } from "@/lib/constants";

const CONTACTS = [
  {
    label: "WhatsApp",
    href: SITE.social.whatsapp,
    color: "bg-[#25D366]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M17.472 14.382c-.297-.149-1.758-.868-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
        <path d="M12.004 2C6.478 2 2 6.478 2 12.004c0 1.86.505 3.663 1.462 5.238L2.06 22l4.885-1.377a9.96 9.96 0 0 0 5.059 1.377h.004c5.526 0 10.004-4.478 10.004-10.004C22.012 6.478 17.53 2 12.004 2zm0 18.166h-.003a8.148 8.148 0 0 1-4.16-1.14l-.298-.177-2.898.817.82-2.827-.194-.29a8.13 8.13 0 0 1-1.253-4.345c0-4.502 3.664-8.166 8.169-8.166 2.181 0 4.232.85 5.775 2.394a8.114 8.114 0 0 1 2.39 5.777c0 4.502-3.665 8.167-8.348 8.167z" />
      </svg>
    ),
  },
  {
    label: "Messenger",
    href: SITE.social.messenger,
    color: "bg-[#0084FF]",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 2C6.477 2 2 6.145 2 11.243c0 2.904 1.436 5.494 3.68 7.19V22l3.36-1.844c.898.248 1.85.383 2.96.383 5.523 0 10-4.145 10-9.296C22 6.145 17.523 2 12 2zm1.008 12.518-2.56-2.732-4.997 2.732 5.497-5.84 2.622 2.732 4.934-2.732-5.496 5.84z" />
      </svg>
    ),
  },
];

export function FloatingContact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {open &&
          CONTACTS.map((contact, i) => (
            <motion.a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ scale: 1.1 }}
              aria-label={contact.label}
              className={`flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ${contact.color}`}
            >
              {contact.icon}
            </motion.a>
          ))}
      </AnimatePresence>
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        aria-label="Toggle contact options"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary text-white shadow-lg neon-glow-pink"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="h-6 w-6" />
            </motion.span>
          ) : (
            <motion.span key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <MessageCircle className="h-6 w-6" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
