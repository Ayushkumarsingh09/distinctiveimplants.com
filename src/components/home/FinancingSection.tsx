"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CreditCard, Users, FileText, CheckCircle2 } from "lucide-react";
import { images, imageUrl } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";
import FinancingCalculator from "@/components/ui/FinancingCalculator";
import Button from "@/components/ui/Button";

const benefits = [
  { icon: CreditCard, title: "Flexible Payment Plans", description: "Multiple financing options to fit your budget." },
  { icon: Users, title: "In-Office Membership", description: "Affordable care for patients without insurance." },
  { icon: FileText, title: "Insurance Support", description: "Marcus handles pre-authorizations and coverage details." },
  { icon: CheckCircle2, title: "Transparent Pricing", description: "Clear cost discussions before treatment begins." },
];

export default function FinancingSection() {
  return (
    <section className="section-padding bg-luxury-white">
      <div className="container-premium">
        <SectionHeading
          eyebrow="Accessible Excellence"
          title="Membership & Financing"
          subtitle="High-quality implant care shouldn't be out of reach. We make your investment clear, manageable, and stress-free."
        />

        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <div className="grid gap-4 sm:grid-cols-2 mb-10">
              {benefits.map((benefit, i) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl bg-soft-gray p-6"
                >
                  <benefit.icon className="h-5 w-5 text-champagne-gold mb-3" />
                  <h4 className="font-semibold text-deep-navy text-sm">{benefit.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-text-muted">{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="relative aspect-video overflow-hidden rounded-3xl shadow-xl">
              <Image
                src={imageUrl(images.office2, 1200)}
                alt="Distinctive Dental Implants welcoming office"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-deep-navy/30 flex items-center justify-center">
                <div className="text-center text-luxury-white p-8">
                  <p className="font-display text-3xl font-semibold">Starting at $3,995</p>
                  <p className="mt-2 text-luxury-white/70">per implant · Free consultations available</p>
                  <div className="mt-6">
                    <Button href="#contact" variant="primary">Get Your Personalized Quote</Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <FinancingCalculator />
        </div>
      </div>
    </section>
  );
}
