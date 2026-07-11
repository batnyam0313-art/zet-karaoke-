"use client";

import Link from "next/link";
import { Mic2, MapPin, Phone, Mail } from "lucide-react";

import { FOOTER_LINKS, NAV_LINKS, SITE } from "@/lib/constants";
import { NewsletterForm } from "@/components/sections/NewsletterForm";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "@/components/icons/SocialIcons";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-[#050505] pt-20">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-12 pb-12 sm:grid-cols-2 lg:grid-cols-5">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link href="#home" className="flex items-center gap-2 font-heading text-2xl font-bold text-white">
              <Mic2 className="h-6 w-6 text-secondary" />
              ZET<span className="text-gradient">.</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {SITE.description}
            </p>
            <div className="mt-6 flex gap-3">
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
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_rgba(0,229,255,0.3)]"
                >
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
              <a
                href={SITE.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all hover:border-accent/60 hover:text-accent hover:shadow-[0_0_16px_rgba(0,229,255,0.3)]"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.explore.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-3 space-y-3 border-t border-white/10 pt-3">
              {FOOTER_LINKS.legal.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted transition-colors hover:text-accent">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-widest text-white">
              Newsletter
            </h4>
            <p className="mt-4 text-sm text-muted">
              Get exclusive offers and event invites straight to your inbox.
            </p>
            <NewsletterForm className="mt-4" />
            <ul className="mt-6 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                {SITE.address}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-accent" />
                <a href={SITE.phoneHref} className="hover:text-accent">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <a href={`mailto:${SITE.email}`} className="hover:text-accent">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-white/10 py-6 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="text-xs text-muted hover:text-accent">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row">
          <p>&copy; {year} ZET Karaoke Lounge. All rights reserved.</p>
          <p>Made with neon lights in Ulaanbaatar, Mongolia.</p>
        </div>
      </div>
    </footer>
  );
}
