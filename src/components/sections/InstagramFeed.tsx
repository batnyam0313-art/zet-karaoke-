"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, MessageCircle } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/constants";
import { InstagramIcon } from "@/components/icons/SocialIcons";

const POSTS = Array.from({ length: 6 }).map((_, i) => ({
  id: `ig-${i}`,
  image: `https://picsum.photos/seed/zet-instagram-${i}/500/500`,
  likes: 120 + i * 37,
  comments: 8 + i * 3,
}));

export function InstagramFeed() {
  return (
    <section className="section-padding relative bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Follow Along"
          title="@zetkaraoke on Instagram"
          className="mb-10"
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {POSTS.map((post, i) => (
            <motion.a
              key={post.id}
              href={SITE.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative aspect-square overflow-hidden rounded-2xl"
            >
              <Image
                src={post.image}
                alt="ZET Karaoke Instagram post"
                fill
                sizes="(max-width: 768px) 33vw, 16vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center gap-4 bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/60 group-hover:opacity-100">
                <span className="flex items-center gap-1 text-sm font-semibold text-white">
                  <Heart className="h-4 w-4 fill-white" /> {post.likes}
                </span>
                <span className="flex items-center gap-1 text-sm font-semibold text-white">
                  <MessageCircle className="h-4 w-4 fill-white" /> {post.comments}
                </span>
              </div>
            </motion.a>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <Button variant="outline" asChild>
            <a href={SITE.social.instagram} target="_blank" rel="noopener noreferrer">
              <InstagramIcon className="h-4 w-4" />
              View More on Instagram
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
