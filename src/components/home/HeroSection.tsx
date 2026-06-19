"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { HERO_DIFFERENTIATORS } from "@/lib/constants";
import { images, imageUrl } from "@/lib/images";
import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={imageUrl(images.hero, 2500)}
          alt="Distinctive Dental Implants office and smile restoration"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-deep-navy/90 via-deep-navy/70 to-deep-navy/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/60 via-transparent to-transparent" />
      </div>

      <div className="container-premium relative z-10 pt-32 pb-40 md:pt-40 md:pb-48">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-champagne-gold/30 bg-champagne-gold/10 px-4 py-2 text-sm font-medium text-champagne-gold backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-champagne-gold animate-pulse" />
              Wisconsin&apos;s Premier Implant &amp; Restoration Center
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="font-display text-5xl font-semibold leading-[1.1] tracking-tight text-luxury-white md:text-6xl lg:text-7xl"
          >
            Rebuild Your Smile.{" "}
            <span className="gold-gradient-text">Rediscover Your Confidence.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-luxury-white/75 md:text-xl"
          >
            Advanced implant dentistry, IV sedation, and smile restoration — designed around you by Dr. April Tressler, DDS, AFAAID.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-col sm:flex-row gap-4"
          >
            <Button href="#contact" size="lg">
              Book Free Consultation
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="#doctor" variant="outline" size="lg" className="border-luxury-white/30 text-luxury-white hover:bg-luxury-white hover:text-deep-navy">
              Meet Dr. April
            </Button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 flex flex-wrap gap-3"
        >
          {HERO_DIFFERENTIATORS.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full bg-luxury-white/10 px-4 py-2 text-sm font-medium text-luxury-white backdrop-blur-md border border-luxury-white/10"
            >
              <CheckCircle2 className="h-4 w-4 text-champagne-gold" />
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-luxury-white/40">
        <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
        <div className="h-12 w-px bg-gradient-to-b from-champagne-gold to-transparent animate-pulse" />
      </div>
    </section>
  );
}
