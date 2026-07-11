"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { SITE } from "@/lib/constants";

const CLIPS = [
  { id: "tt-1", title: "Neon Fridays Highlight Reel", views: "128K" },
  { id: "tt-2", title: "VIP Room Tour", views: "84K" },
  { id: "tt-3", title: "Birthday Surprise Reaction", views: "212K" },
  { id: "tt-4", title: "Behind the Bar: Neon Cocktails", views: "56K" },
];

export function TikTokFeed() {
  return (
    <section className="section-padding relative bg-[#080808]">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Trending"
          title="ZET on TikTok"
          description="Catch our latest clips, room tours, and guest reactions."
          className="mb-10"
        />

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
          {CLIPS.map((clip, i) => (
            <motion.a
              key={clip.id}
              href={SITE.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative aspect-[9/16] overflow-hidden rounded-2xl border border-white/10"
            >
              <Image
                src={`https://picsum.photos/seed/zet-tiktok-${i}/450/800`}
                alt={clip.title}
                fill
                sizes="(max-width: 768px) 45vw, 22vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/15 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                  <Play className="h-6 w-6 fill-white text-white" />
                </div>
              </div>
              <div className="absolute bottom-0 w-full p-3">
                <p className="text-xs font-semibold leading-snug text-white">{clip.title}</p>
                <p className="mt-1 text-[10px] text-white/60">{clip.views} views</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
