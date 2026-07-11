"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { REVIEWS } from "@/lib/data/reviews";
import { cn } from "@/lib/utils";

export function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="reviews" className="section-padding relative overflow-hidden bg-background">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Our Guests Say"
          description="Real reviews from Google and Facebook, straight from ZET regulars."
          className="mb-14"
        />

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {REVIEWS.map((review) => (
                <div key={review.id} className="min-w-0 flex-[0_0_100%] px-2 sm:flex-[0_0_60%] lg:flex-[0_0_44%]">
                  <div className="glass flex h-full flex-col rounded-3xl p-8">
                    <Quote className="h-8 w-8 text-primary/50" />
                    <div className="mt-4 flex gap-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-4 w-4",
                            i < review.rating
                              ? "fill-accent text-accent"
                              : "text-white/20"
                          )}
                        />
                      ))}
                    </div>
                    <p className="mt-4 flex-1 text-sm leading-relaxed text-white/80">
                      &ldquo;{review.text}&rdquo;
                    </p>
                    <div className="mt-6 flex items-center gap-3">
                      <div className="relative h-11 w-11 overflow-hidden rounded-full border border-white/10">
                        <Image src={review.avatar} alt={review.name} fill sizes="44px" className="object-cover" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{review.name}</p>
                        <p className="text-xs text-muted">
                          {review.date} · via {review.source}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Previous review"
            className="absolute left-0 top-1/2 hidden -translate-x-4 -translate-y-1/2 rounded-full border border-white/15 bg-black/40 p-3 text-white/70 backdrop-blur transition-colors hover:text-accent sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Next review"
            className="absolute right-0 top-1/2 hidden -translate-y-1/2 translate-x-4 rounded-full border border-white/15 bg-black/40 p-3 text-white/70 backdrop-blur transition-colors hover:text-accent sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to review ${i + 1}`}
              className={cn(
                "h-2 rounded-full transition-all",
                i === selectedIndex ? "w-6 bg-accent" : "w-2 bg-white/20"
              )}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
