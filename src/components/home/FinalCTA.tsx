"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { images, imageUrl } from "@/lib/images";
import { SITE } from "@/lib/constants";
import Button from "@/components/ui/Button";

export default function FinalCTA() {
  return (
    <section className="relative min-h-[70vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={imageUrl(images.office1, 2500)}
          alt="Restore your smile at Distinctive Dental Implants"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-deep-navy/80" />
      </div>

      <div className="container-premium relative z-10 section-padding text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-champagne-gold">
            Experience The Distinctive Difference
          </p>
          <h2 className="font-display text-5xl font-semibold leading-tight text-luxury-white md:text-6xl lg:text-7xl max-w-4xl mx-auto">
            Restore More Than Your Smile
          </h2>
          <p className="mt-6 text-xl text-luxury-white/70 max-w-2xl mx-auto leading-relaxed">
            Reclaim your confidence. Your new smile starts today with a free consultation at Wisconsin&apos;s premier implant center.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="#contact" size="lg">
              Book Free Consultation
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button href={SITE.phoneHref} variant="outline" size="lg" className="border-luxury-white/30 text-luxury-white hover:bg-luxury-white hover:text-deep-navy">
              Call {SITE.phone}
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
