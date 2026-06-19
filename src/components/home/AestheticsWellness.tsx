"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, Flower2, Sun, Heart } from "lucide-react";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const services = [
  { icon: Sparkles, name: "Botox & Injectables", description: "Smooth fine lines and restore youthful contours." },
  { icon: Flower2, name: "Facial Rejuvenation", description: "Enhance your natural beauty alongside your smile." },
  { icon: Sun, name: "Wellness Treatments", description: "Holistic aesthetics for total confidence." },
  { icon: Heart, name: "Natural Beauty", description: "Subtle enhancements that let your best self shine." },
];

export default function AestheticsWellness() {
  return (
    <section className="section-padding bg-deep-navy relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-champagne-gold blur-3xl" />
      </div>

      <div className="container-premium relative z-10">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-2 lg:order-1"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                <Image
                  src={imageUrl(images.aesthetics, 800)}
                  alt="Facial aesthetics treatments"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl mt-8">
                <Image
                  src={imageUrl(images.drAprilAlt, 800)}
                  alt="Distinctive Esthetics and Wellness"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-card rounded-full px-6 py-3 shadow-xl">
              <p className="text-sm font-semibold text-champagne-gold whitespace-nowrap">Distinctive Esthetics &amp; Wellness</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-1 lg:order-2"
          >
            <SectionHeading
              eyebrow="Beyond the Smile"
              title="Facial Aesthetics & Wellness"
              subtitle="Why stop at the smile? Dr. April's esthetics expertise brings a luxury MedSpa experience to your dental home."
              align="left"
              light
            />

            <div className="space-y-4 -mt-4">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="flex items-start gap-4 rounded-xl border border-luxury-white/10 p-5 hover:border-champagne-gold/30 transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-champagne-gold/10">
                    <service.icon className="h-5 w-5 text-champagne-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-luxury-white">{service.name}</h4>
                    <p className="mt-1 text-sm text-luxury-white/50">{service.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="#contact">Explore Aesthetics</Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
