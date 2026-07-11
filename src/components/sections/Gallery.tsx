"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { GALLERY_CATEGORIES, GALLERY_IMAGES } from "@/lib/data/gallery";
import { cn } from "@/lib/utils";

export function Gallery() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof GALLERY_CATEGORIES)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () =>
      GALLERY_IMAGES.filter(
        (img) => activeCategory === "All" || img.category === activeCategory
      ),
    [activeCategory]
  );
  const totalImages = filtered.length;

  const openLightbox = (id: string) => {
    setLightboxIndex(filtered.findIndex((img) => img.id === id));
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showNext = useCallback(
    () => setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % totalImages)),
    [totalImages]
  );

  const showPrev = useCallback(
    () =>
      setLightboxIndex((prev) =>
        prev === null ? null : (prev - 1 + totalImages) % totalImages
      ),
    [totalImages]
  );

  const activeImage = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  return (
    <section id="gallery" className="section-padding relative bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="A Glimpse Inside ZET"
          description="Explore our rooms, food, events, and VIP moments through the lens."
          className="mb-10"
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-medium transition-all",
                activeCategory === cat
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg"
                  : "border border-white/15 text-white/70 hover:border-accent/50 hover:text-accent"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div
          layout
          className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4"
        >
          <AnimatePresence>
            {filtered.map((img) => (
              <motion.button
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                onClick={() => openLightbox(img.id)}
                className="group relative block w-full overflow-hidden rounded-2xl border border-white/10"
                style={{ breakInside: "avoid" }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="h-auto w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/50 group-hover:opacity-100">
                  <ZoomIn className="h-8 w-8 text-white" />
                </div>
                <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-white/80">
                  {img.category}
                </span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {activeImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              aria-label="Close"
              className="absolute right-6 top-6 text-white/70 transition-colors hover:text-white"
            >
              <X className="h-8 w-8" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                showPrev();
              }}
              aria-label="Previous image"
              className="absolute left-4 text-white/70 transition-colors hover:text-white sm:left-8"
            >
              <ChevronLeft className="h-10 w-10" />
            </button>
            <motion.div
              key={activeImage.id}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl"
            >
              <Image
                src={activeImage.src}
                alt={activeImage.alt}
                width={activeImage.width}
                height={activeImage.height}
                className="max-h-[85vh] w-auto object-contain"
              />
              <p className="absolute bottom-0 w-full bg-black/60 p-4 text-center text-sm text-white">
                {activeImage.alt}
              </p>
            </motion.div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
              className="absolute right-4 text-white/70 transition-colors hover:text-white sm:right-8"
            >
              <ChevronRight className="h-10 w-10" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
