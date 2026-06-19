"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Moon, Shield, Heart, Sparkles } from "lucide-react";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";

const comfortFeatures = [
  { icon: Moon, title: "IV Moderate Sedation", description: "Sleep through your procedure with safe, monitored sedation." },
  { icon: Sparkles, title: "Nitrous Oxide", description: "Gentle laughing gas for a relaxed, anxiety-free experience." },
  { icon: Heart, title: "Anxiety Support", description: "A calming environment with a team that truly understands your fears." },
  { icon: Shield, title: "Comfort-First Care", description: "Every detail designed so you feel safe, heard, and cared for." },
];

export default function SedationComfort() {
  return (
    <section className="section-padding bg-luxury-white overflow-hidden">
      <div className="container-premium">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <SectionHeading
              eyebrow="Fear-Free Dentistry"
              title="Sedation & Comfort Center"
              subtitle="Don't let fear delay your transformation. We offer comprehensive sedation options so you can receive the care you deserve — comfortably."
              align="left"
            />

            <div className="grid gap-4 sm:grid-cols-2 -mt-4">
              {comfortFeatures.map((feature) => (
                <div key={feature.title} className="rounded-2xl bg-soft-gray p-5">
                  <feature.icon className="h-5 w-5 text-champagne-gold mb-3" />
                  <h4 className="font-semibold text-deep-navy text-sm">{feature.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">{feature.description}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Button href="#contact">Discuss Sedation Options</Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl">
              <Image
                src={imageUrl(images.sedation, 1500)}
                alt="Comfortable sedation dentistry at Distinctive Dental Implants"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-8 -left-8 glass-card rounded-2xl p-6 shadow-xl max-w-xs hidden md:block">
              <p className="font-display text-lg font-semibold text-deep-navy">
                &ldquo;Many patients delay treatment because of fear. We solve that.&rdquo;
              </p>
              <p className="mt-2 text-sm text-text-muted">— Dr. April Tressler</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
