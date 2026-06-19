"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";

const galleryImages = [
  { src: images.office1, caption: "Sun-drenched waiting room" },
  { src: images.office2, caption: "State-of-the-art treatment suites" },
  { src: images.office3, caption: "Calming, modern environment" },
  { src: images.hero, caption: "Premium patient experience" },
];

export default function OfficeGallery() {
  const [activeImage, setActiveImage] = useState(0);

  return (
    <section className="section-padding bg-soft-gray">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Your Experience"
          title="The Office Experience"
          subtitle="A calming, state-of-the-art environment where you'll enjoy good conversation and premium care from the moment you walk in."
        />

        <div className="grid gap-6 lg:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="lg:col-span-2 relative aspect-[16/10] overflow-hidden rounded-3xl shadow-2xl"
          >
            <Image
              src={imageUrl(galleryImages[activeImage].src, 2000)}
              alt={galleryImages[activeImage].caption}
              fill
              className="object-cover transition-all duration-700"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-luxury-white font-display text-xl font-semibold">
                {galleryImages[activeImage].caption}
              </p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {galleryImages.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-[16/10] lg:aspect-[16/9] overflow-hidden rounded-2xl transition-all duration-300 ${
                  activeImage === i
                    ? "ring-3 ring-champagne-gold shadow-lg"
                    : "opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={imageUrl(img.src, 600)}
                  alt={img.caption}
                  fill
                  className="object-cover"
                  sizes="200px"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
