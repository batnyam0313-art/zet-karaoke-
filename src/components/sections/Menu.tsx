"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { MENU_CATEGORIES, MENU_ITEMS } from "@/lib/data/menu";
import { formatCurrency } from "@/lib/utils";
import type { MenuCategory } from "@/types";

export function Menu() {
  const [active, setActive] = useState<MenuCategory>("Food");

  return (
    <section id="menu" className="section-padding relative bg-background">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow="Menu"
          title="Food, Cocktails & More"
          description="A curated menu crafted to complement your night of music and celebration."
          className="mb-12"
        />

        <Tabs
          value={active}
          onValueChange={(v) => setActive(v as MenuCategory)}
          className="flex flex-col items-center"
        >
          <TabsList>
            {MENU_CATEGORIES.map((cat) => (
              <TabsTrigger key={cat} value={cat}>
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>

          {MENU_CATEGORIES.map((cat) => (
            <TabsContent key={cat} value={cat} className="w-full">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {MENU_ITEMS.filter((item) => item.category === cat).map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
                    className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-accent/30"
                  >
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="font-heading text-base font-semibold text-white">
                          {item.name}
                        </h3>
                        {item.tag && (
                          <Badge variant="accent" className="px-2 py-0.5 text-[10px]">
                            {item.tag}
                          </Badge>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-muted">
                        {item.description}
                      </p>
                      <p className="mt-2 font-heading text-sm font-bold text-accent">
                        {formatCurrency(item.price)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
