"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SOLUTIONS } from "@/lib/constants";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";

const imageMap: Record<string, string> = {
  implant: images.implant,
  office1: images.office1,
  hero: images.hero,
  office2: images.office2,
  drAprilAlt: images.drAprilAlt,
  office3: images.office3,
};

export default function SolutionsGrid() {
  return (
    <section id="solutions" className="section-padding bg-soft-gray">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Implant Solutions"
          title="Restore What Matters Most"
          subtitle="We present outcomes, not procedures. Every solution is designed around your life, your confidence, and your goals."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SOLUTIONS.map((solution, i) => (
            <motion.a
              key={solution.title}
              href="#contact"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl bg-deep-navy shadow-xl"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={imageUrl(imageMap[solution.imageKey], 800)}
                  alt={solution.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deep-navy via-deep-navy/40 to-transparent" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-display text-2xl font-semibold text-luxury-white group-hover:text-champagne-gold transition-colors">
                  {solution.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-luxury-white/60">
                  {solution.outcome}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-champagne-gold opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
