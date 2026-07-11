"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SITE } from "@/lib/constants";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/SocialIcons";

const CONTACT_CARDS = [
  { icon: MapPin, label: "Address", value: SITE.address },
  { icon: Phone, label: "Phone", value: SITE.phone, href: SITE.phoneHref },
];

export function Contact() {
  return (
    <section id="contact" className="section-padding relative bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Contact Us"
          title="Find Us in Ulaanbaatar"
          description="Reach out, follow along, or drop by — we're ready to host your night."
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="overflow-hidden rounded-3xl border border-white/10"
          >
            <iframe
              src={SITE.mapEmbed}
              title="ZET Karaoke Lounge location"
              className="h-80 w-full grayscale invert-[0.92] contrast-[1.1] sm:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="glass flex flex-col gap-6 rounded-3xl p-6 sm:p-8"
          >
            {CONTACT_CARDS.map((card) => (
              <div key={card.label} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent">
                  <card.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/40">
                    {card.label}
                  </p>
                  {card.href ? (
                    <a href={card.href} className="mt-1 block text-white hover:text-accent">
                      {card.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-white">{card.value}</p>
                  )}
                </div>
              </div>
            ))}

            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-accent">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-widest text-white/40">
                  Opening Hours
                </p>
                <ul className="mt-1 space-y-1">
                  {SITE.hours.map((h) => (
                    <li key={h.day} className="flex justify-between gap-4 text-sm text-white">
                      <span className="text-white/60">{h.day}</span>
                      <span>{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-2 flex gap-3 border-t border-white/10 pt-6">
              {[
                { href: SITE.social.facebook, icon: FacebookIcon, label: "Facebook" },
                { href: SITE.social.instagram, icon: InstagramIcon, label: "Instagram" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-accent/60 hover:text-accent"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
              <a
                href={SITE.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-accent/60 hover:text-accent"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
